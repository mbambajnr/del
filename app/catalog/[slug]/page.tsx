import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

export default async function CategoryPage({ params }: { params: { slug: string } }) {
    const supabase = await createClient()
    const { slug } = await params

    // Fetch the category
    const { data: category } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', slug)
        .single()

    if (!category) notFound()

    // Fetch products in this category
    const { data: products } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('category_id', category.id)
        .order('created_at', { ascending: false })

    return (
        <main className="min-h-screen bg-white pt-32 pb-24">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="max-w-4xl mb-20 space-y-6">
                    <div className="flex items-center gap-4 text-xs font-black text-brand-primary uppercase tracking-[0.3em]">
                        <Link href="/" className="hover:text-brand-secondary transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-slate-400">Catalog</span>
                    </div>
                    <h1 className="text-6xl font-black text-brand-secondary tracking-tighter italic uppercase leading-tight">
                        {category.name} <br />
                        <span className="text-gradient leading-none">Cooling Series.</span>
                    </h1>
                    <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl">
                        {category.description || `Experience the ultimate in precision climate control with our specialized ${category.name} range.`}
                    </p>
                </div>

                {/* Product Grid */}
                {!products || products.length === 0 ? (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] p-32 text-center text-slate-400">
                        <div className="text-6xl mb-6 opacity-20">❄️</div>
                        <h2 className="text-xl font-bold uppercase tracking-widest mb-2">Series Coming Soon</h2>
                        <p className="font-medium max-w-xs mx-auto">We are currently updating our {category.name} inventory for this region.</p>
                        <Link href="/" className="inline-block mt-8 text-brand-primary font-bold uppercase text-xs tracking-[0.2em] border-b-2 border-brand-primary/20 pb-1 hover:border-brand-primary transition-all">
                            Back to Home
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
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

                                    <div className="absolute inset-x-8 bottom-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <div className="bg-white p-6 rounded-2xl shadow-xl flex items-center justify-between border border-slate-100">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Explore Specs</div>
                                            <div className="text-brand-primary text-xl">→</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 px-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="text-2xl font-black text-brand-secondary tracking-tight group-hover:text-brand-primary transition-colors italic uppercase">{product.name}</h4>
                                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{product.model_number}</h4>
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
