import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Navbar from "@/app/components/Navbar";
import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
    title: "Global Portfolio | High-Performance Air Conditioners",
    description: "Explore the full DEL lineup of Chinese-engineered, sustainable cooling solutions. From smart split units to industrial-scale VRF systems.",
}

export default async function CatalogPage() {
    const supabase = await createClient()

    // Fetch all products
    const { data: products } = await supabase
        .from('products')
        .select('*, categories(name)')
        .order('created_at', { ascending: false })

    // Fetch all categories for filtering (optional enhancement)
    const { data: categories } = await supabase
        .from('categories')
        .select('*')

    return (
        <main className="min-h-screen bg-white">
            <Navbar categories={categories} />

            <div className="container mx-auto px-6 pt-32 pb-24">
                {/* Header */}
                <div className="max-w-4xl mb-16 space-y-6">
                    <div className="flex items-center gap-4 text-[10px] font-black text-brand-primary uppercase tracking-[0.3em]">
                        <Link href="/" className="hover:text-brand-secondary transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-slate-400">Global Portfolio</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-brand-secondary tracking-tighter italic uppercase leading-tight text-balance">
                        The Global <br />
                        <span className="text-gradient leading-none">DEL Lineup.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl">
                        Explore our complete range of high-performance cooling systems, engineered for precision and durability in any environment.
                    </p>
                </div>

                {/* Categories Filter (Visual Only for now) */}
                <div className="flex flex-wrap gap-4 mb-16">
                    <Link
                        href="/catalog"
                        className="px-8 py-3 bg-brand-secondary text-white rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-secondary hover:bg-white hover:text-brand-secondary transition-all shadow-xl"
                    >
                        All Units
                    </Link>
                    {categories?.map(cat => (
                        <Link
                            key={cat.id}
                            href={`/catalog/${cat.slug}`}
                            className="px-8 py-3 bg-white text-slate-400 border border-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest hover:border-brand-primary hover:text-brand-primary transition-all"
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>

                {/* Product Grid */}
                {!products || products.length === 0 ? (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] p-32 text-center text-slate-400">
                        <p className="font-bold uppercase tracking-widest italic">Warehouse Inventory Updating...</p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                        {products.map((product) => (
                            <Link
                                href={`/products/${product.slug}`}
                                key={product.id}
                                className="group cursor-pointer"
                            >
                                <div className="aspect-[4/5] bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 mb-8 relative shadow-sm group-hover:shadow-2xl group-hover:border-brand-primary/20 transition-all duration-700">
                                    {product.image_urls?.[0] ? (
                                        <Image
                                            src={product.image_urls[0]}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-6xl opacity-10 grayscale">🌬️</div>
                                    )}

                                    <div className="absolute top-6 right-6 px-4 py-2 glass-panel rounded-full text-[10px] font-black uppercase text-brand-secondary tracking-widest border-brand-primary/20">
                                        {product.is_inverter ? 'Inverter Smart' : 'Fixed Speed'}
                                    </div>
                                </div>

                                <div className="space-y-4 px-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">{product.categories?.name}</h4>
                                            <h4 className="text-2xl font-black text-brand-secondary tracking-tight group-hover:text-brand-primary transition-colors italic uppercase">{product.name}</h4>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl font-black text-brand-secondary tracking-tighter">{product.capacity_tons}T</div>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capacity</div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
