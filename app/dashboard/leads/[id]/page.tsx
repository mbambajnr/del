import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { format } from 'date-fns'
import Image from 'next/image'

export default async function LeadDetailsPage({ params }: { params: { id: string } }) {
    const supabase = await createClient()
    const { id } = await params

    const { data: lead } = await supabase
        .from('leads')
        .select('*, products(*, categories(name))')
        .eq('id', id)
        .single()

    if (!lead) notFound()

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${lead.email}&su=${encodeURIComponent(`DEL Acquisition Request: ${lead.products?.name || 'Inquiry'}`)}&body=${encodeURIComponent(`Dear ${lead.full_name},\n\nThank you for your interest in DEL. We have received your Pricing & Acquisition Request for the ${lead.products?.name || 'requested unit'} (${lead.products?.model_number || 'Model TBD'}).\n\n[Provide Pricing & Technical Specs Here]\n\nBest regards,\nDEL Executive Team\nSystems International`)}`

    return (
        <div className="space-y-10">
            {/* Header / Breadcrumbs */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-4 text-[10px] font-black text-brand-primary uppercase tracking-[0.3em]">
                        <Link href="/dashboard" className="hover:text-brand-secondary transition-colors">Dashboard</Link>
                        <span>/</span>
                        <Link href="/dashboard/leads" className="hover:text-brand-secondary transition-colors">Leads</Link>
                        <span>/</span>
                        <span className="text-slate-400">Request #{lead.id}</span>
                    </div>
                    <h1 className="text-4xl font-black text-brand-secondary tracking-tighter uppercase italic text-gradient leading-tight">
                        Lead Intelligence
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Status: {lead.status || 'NEW'}</span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* Main Intel Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Customer Profile Card */}
                    <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-110" />

                        <div className="flex items-start gap-8 relative">
                            <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-3xl shadow-inner uppercase font-black text-brand-secondary">
                                {lead.full_name.substring(0, 2)}
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <h2 className="text-3xl font-black text-brand-secondary tracking-tight uppercase italic">{lead.full_name}</h2>
                                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-1">Inquiry submitted on {format(new Date(lead.created_at), 'PPP p')}</p>
                                </div>
                                <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-50">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Primary Email</p>
                                        <a href={`mailto:${lead.email}`} className="text-brand-secondary font-bold hover:text-brand-primary transition-colors flex items-center gap-2">
                                            ✉️ {lead.email}
                                        </a>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Direct Phone</p>
                                        <a href={`tel:${lead.phone}`} className="text-brand-secondary font-bold hover:text-brand-primary transition-colors flex items-center gap-2">
                                            📞 {lead.phone || 'Not Provided'}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Technical Requirement / Message Card */}
                    <div className="bg-brand-secondary rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-brand-primary/30" />
                        <h3 className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-8 italic">Customer Request Message</h3>
                        <div className="relative">
                            <span className="absolute -top-6 -left-4 text-6xl text-brand-primary/20 font-serif italic">“</span>
                            <p className="text-lg font-medium italic leading-relaxed text-slate-300 relative z-10">
                                {lead.message || "No additional comments were provided with this request. Customer is awaiting official pricing and technical briefing."}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Product context Sidebar */}
                <div className="space-y-8">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-8">
                        <h3 className="text-xs font-black text-brand-secondary uppercase tracking-[0.3em] flex items-center gap-3">
                            <span className="w-1 h-4 bg-brand-primary" /> Target Asset
                        </h3>

                        {lead.products ? (
                            <div className="space-y-6">
                                <div className="aspect-[4/3] bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 p-4 relative">
                                    {lead.products.image_urls?.[0] ? (
                                        <Image src={lead.products.image_urls[0]} alt={lead.products.name} fill className="object-contain p-4" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-4xl opacity-10 grayscale">🌬️</div>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest leading-none">{lead.products.categories?.name}</p>
                                    <h4 className="text-xl font-black text-brand-secondary uppercase italic tracking-tight">{lead.products.name}</h4>
                                    <div className="flex gap-2 pt-1">
                                        <span className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-black text-slate-400 uppercase tracking-widest">{lead.products.model_number}</span>
                                        <span className="px-2 py-0.5 bg-brand-primary/10 rounded text-[9px] font-black text-brand-primary uppercase tracking-widest">{lead.products.capacity_tons} Ton</span>
                                    </div>
                                </div>
                                <Link
                                    href={`/products/${lead.products.slug}`}
                                    className="w-full py-4 border-2 border-slate-100 text-brand-secondary rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
                                >
                                    View Live Page 🌐
                                </Link>
                            </div>
                        ) : (
                            <div className="p-10 text-center border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                                General Inquiry
                            </div>
                        )}
                    </div>

                    {/* Action Hub */}
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
                        <h3 className="text-xs font-black text-brand-secondary uppercase tracking-[0.3em] flex items-center gap-3">
                            <span className="w-1 h-4 bg-brand-primary" /> Acquisition Ops
                        </h3>
                        <div className="space-y-4">
                            <a
                                href={gmailUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-5 bg-brand-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-3 active:scale-95"
                            >
                                Respond via Gmail ✉️
                            </a>
                            <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-secondary transition-all shadow-xl active:scale-95">
                                Update Status
                            </button>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center px-4 leading-relaxed">
                            Updating status will log this action in the audit trail.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
