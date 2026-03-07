import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { createLead } from '@/lib/actions/leads'
import Link from 'next/link'
import InquiryForm from './InquiryForm'
import Navbar from "@/app/components/Navbar";
import { Metadata } from 'next'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const supabase = await createClient()
    const { slug } = await params

    const { data: product } = await supabase
        .from('products')
        .select('name, description, categories!inner(name)')
        .eq('slug', slug)
        .single() as { data: { name: string, description: string, categories: { name: string } } | null }

    if (!product) return { title: "Product Not Found" }

    return {
        title: `${product.name} | ${product.categories?.name} Air Conditioner`,
        description: product.description || `Discover the high-efficiency ${product.name} air conditioner by DEL. Premium cooling technology for the modern office and home.`,
        openGraph: {
            title: product.name,
            description: product.description,
            type: 'article',
        }
    }
}

export default async function ProductDetailsPage({ params }: { params: { slug: string } }) {
    const supabase = await createClient()
    const { slug } = await params

    const { data: product } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('slug', slug)
        .single()

    const { data: categories } = await supabase.from('categories').select('id, name, slug');

    if (!product) notFound()

    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar categories={categories} />

            <div className="container mx-auto px-6 pt-32 pb-24">
                {/* Product Hero & Gallery */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Visual Gallery */}
                    <div className="space-y-6">
                        <div className="aspect-square bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-2xl relative group">
                            {product.image_urls?.[0] ? (
                                <img
                                    src={product.image_urls[0]}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-9xl grayscale opacity-10">🌬️</div>
                            )}
                            <div className="absolute top-8 left-8">
                                <span className="px-4 py-2 bg-brand-primary text-white text-xs font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
                                    PRC Premium
                                </span>
                            </div>
                        </div>

                        {/* Multi-image thumbnails */}
                        {product.image_urls && product.image_urls.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {product.image_urls.map((url: string, i: number) => (
                                    <div key={i} className="aspect-square bg-white rounded-2xl overflow-hidden border border-slate-100 cursor-pointer hover:border-brand-primary transition-all">
                                        <img src={url} alt={`${product.name} view ${i}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Data & Inquiry */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-xs font-black text-brand-primary uppercase tracking-[0.3em]">
                                {product.categories?.name} · {product.model_number}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-brand-secondary tracking-tighter italic uppercase leading-[0.9] text-balance">
                                {product.name}
                            </h1>
                            <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-xl">
                                {product.description || "The pinnacle of Chinese climate engineering. Precision cooling meets sustainable power."}
                            </p>
                        </div>

                        {/* Top Highlights */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-3xl mb-2">⚡</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</span>
                                <span className="font-bold text-brand-secondary italic">{product.is_inverter ? 'Inverter' : 'Non-Inverter'}</span>
                            </div>
                            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-3xl mb-2">🧊</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Capacity</span>
                                <span className="font-bold text-brand-secondary italic">{product.capacity_tons} Ton</span>
                            </div>
                            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-3xl mb-2">⭐</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rating</span>
                                <span className="font-bold text-brand-secondary italic">{product.energy_rating} Star</span>
                            </div>
                            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                <span className="text-3xl mb-2">🛫</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Origins</span>
                                <span className="font-bold text-brand-secondary italic">China</span>
                            </div>
                        </div>

                        {/* Order / Inquiry Form */}
                        <div className="bg-brand-secondary rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 text-white shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter mb-8 flex items-center gap-4">
                                Pricing Request
                                <span className="w-8 h-[2px] bg-brand-primary" />
                            </h3>

                            <InquiryForm productId={product.id} />
                        </div>
                    </div>
                </div>

                {/* Technical Deep Dive */}
                <div className="mt-20 md:mt-32 space-y-10">
                    <div className="flex items-center gap-6 md:gap-10">
                        <h2 className="text-3xl md:text-4xl font-black text-brand-secondary uppercase italic tracking-tighter shrink-0">Specifications</h2>
                        <div className="h-[1px] bg-slate-200 flex-1" />
                    </div>

                    <div className="grid lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-2 space-y-10">
                            {/* Features list */}
                            {product.features && product.features.length > 0 && (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {product.features.map((feature: string, idx: number) => (
                                        <div key={idx} className="flex gap-4 p-6 bg-white rounded-3xl border border-slate-100 group hover:border-brand-primary/20 transition-all">
                                            <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary font-bold">✓</div>
                                            <div>
                                                <h4 className="font-bold text-brand-secondary text-lg">{feature}</h4>
                                                <p className="text-slate-400 text-sm font-medium">Engineered for endurance and extreme climate stability.</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Detailed Spec JSON */}
                            {product.specifications && Object.keys(product.specifications).length > 0 && (
                                <div className="bg-brand-secondary text-white rounded-[2.5rem] p-10 overflow-hidden relative">
                                    <div className="absolute top-0 left-0 w-full h-[5px] bg-brand-primary/50" />
                                    <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
                                        {Object.entries(product.specifications as Record<string, string>).map(([key, value]) => (
                                            <div key={key} className="flex justify-between items-center py-4 border-b border-white/5">
                                                <span className="text-xs font-black uppercase tracking-widest text-brand-primary">{key}</span>
                                                <span className="font-bold italic">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar assets */}
                        <div className="space-y-6">
                            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                                <h4 className="text-xs font-black text-brand-secondary uppercase tracking-[0.3em] flex items-center gap-2">
                                    <span className="w-1 h-5 bg-brand-primary" /> Downloads
                                </h4>
                                <div className="space-y-4">
                                    {product.brochure_pdf_url ? (
                                        <a
                                            href={product.brochure_pdf_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-brand-primary hover:text-white transition-all shadow-sm"
                                        >
                                            <div className="flex items-center gap-4">
                                                <span className="text-2xl">📄</span>
                                                <div className="text-left">
                                                    <div className="font-black uppercase text-[10px] tracking-widest text-brand-primary group-hover:text-white mb-1">Live Asset</div>
                                                    <div className="font-bold uppercase text-xs tracking-widest">Product Catalog</div>
                                                </div>
                                            </div>
                                            <span className="text-brand-primary group-hover:text-white transition-transform group-hover:translate-y-1">↓</span>
                                        </a>
                                    ) : (
                                        <div className="w-full p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 flex items-center gap-4 grayscale opacity-40">
                                            <span className="text-2xl">📄</span>
                                            <div className="text-left font-bold uppercase text-xs tracking-widest">Catalog Coming Soon</div>
                                        </div>
                                    )}

                                    <button className="w-full p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-brand-primary hover:text-white transition-all">
                                        <div className="flex items-center gap-4">
                                            <span className="text-2xl">⚙️</span>
                                            <div className="text-left font-bold uppercase text-xs tracking-widest">Install Manual</div>
                                        </div>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">↓</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
