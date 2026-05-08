import { createClient } from '@/lib/supabase/server'
import { deleteProduct } from '@/lib/actions/products'
import ProductSearch from './ProductSearch'
import { Suspense } from 'react'
import Link from 'next/link'

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: { q?: string }
}) {
    const supabase = await createClient()
    const query = (await searchParams).q

    let supabaseQuery = supabase
        .from('products')
        .select('*, categories(name)')
        .order('created_at', { ascending: false })

    if (query) {
        supabaseQuery = supabaseQuery.or(`name.ilike.%${query}%,model_number.ilike.%${query}%`)
    }

    const { data: products } = await supabaseQuery

    return (
        <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                    <h1 className="text-3xl font-black text-brand-secondary tracking-tight uppercase italic text-gradient leading-none mb-1">Inventory Control</h1>
                    <p className="text-slate-500 font-medium">Manage DEL&apos;s global air conditioning lineup.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 flex-1 max-w-2xl lg:justify-end">
                    <Suspense fallback={<div className="h-14 bg-white rounded-2xl animate-pulse w-full max-w-md" />}>
                        <ProductSearch />
                    </Suspense>
                    <Link
                        href="/dashboard/products/new"
                        className="bg-brand-primary text-white px-8 h-14 rounded-2xl font-black shadow-xl shadow-brand-primary/20 hover:bg-brand-secondary transition-all flex items-center justify-center gap-3 shrink-0"
                    >
                        <span>+</span> New Product
                    </Link>
                </div>
            </div>

            {!products || products.length === 0 ? (
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] p-32 text-center text-slate-400">
                    <div className="text-6xl mb-6">📦</div>
                    <h2 className="text-xl font-bold uppercase tracking-widest mb-2">Warehouse Empty</h2>
                    <p className="font-medium max-w-xs mx-auto">You haven&apos;t added any cooling units to the database yet.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-10 group hover:shadow-2xl hover:border-brand-primary/20 transition-all"
                        >
                            {/* Visual Asset Section */}
                            <div className="w-48 h-48 bg-slate-50 rounded-[2rem] overflow-hidden flex items-center justify-center border border-slate-100 text-4xl shadow-inner relative group/img shrink-0">
                                {product.image_urls?.[0] ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img
                                        src={product.image_urls[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-125"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center gap-2 opacity-20 italic">
                                        <span className="text-4xl text-slate-300">🌬️</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest">No Asset</span>
                                    </div>
                                )}
                            </div>

                            {/* Meta Data Section */}
                            <div className="flex-1 space-y-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-4">
                                        <h3 className="font-black text-brand-secondary text-2xl tracking-tighter uppercase italic">{product.name}</h3>
                                        <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase rounded-full tracking-wider border border-brand-primary/20">
                                            {product.model_number}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                                        <span className="flex items-center gap-2 hover:text-brand-primary transition-colors cursor-default">
                                            <span className="text-lg">📁</span> {product.categories?.name || 'Uncategorized'}
                                        </span>
                                        <span className="flex items-center gap-2 cursor-default">
                                            <span className="text-lg">⚡</span> {product.is_inverter ? 'Inverter' : 'Fixed Speed'}
                                        </span>
                                        <span className="flex items-center gap-2 cursor-default">
                                            <span className="text-lg">⭐</span> {product.energy_rating} Star
                                        </span>
                                        <span className="flex items-center gap-2 cursor-default">
                                            <span className="text-lg">🧊</span> {product.capacity_tons} Ton
                                        </span>
                                    </div>
                                </div>

                                <p className="text-sm text-slate-500 font-medium line-clamp-2 max-w-2xl leading-relaxed">
                                    {product.description || "No description provided for this high-performance DEL cooling unit."}
                                </p>
                            </div>

                            {/* Control Section */}
                            <div className="flex flex-col items-end gap-6 px-10 border-l border-slate-50 min-w-[200px]">
                                <div className="text-right">
                                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2">Inventory Status</div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 font-black text-[10px] uppercase rounded-lg border border-emerald-100">
                                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                        In Stock & Live
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Link
                                        href={`/dashboard/products/${product.id}`}
                                        className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 hover:bg-brand-primary hover:text-white transition-all shadow-sm"
                                    >
                                        ✏️
                                    </Link>
                                    <form action={async () => {
                                        'use server'
                                        await deleteProduct(product.id)
                                    }}>
                                        <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-sm">
                                            🗑️
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
