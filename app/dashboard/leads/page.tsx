import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import Link from 'next/link'

export default async function LeadsPage() {
    const supabase = await createClient()

    const { data: leads, error } = await supabase
        .from('leads')
        .select('*, products(name, model_number)')
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-brand-secondary tracking-tight uppercase italic text-gradient">Leads Management</h1>
                    <p className="text-slate-500 font-medium tracking-tight">Track and respond to high-priority acquisition requests.</p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Live Feed Active</span>
                </div>
            </div>

            {!leads || leads.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-[3rem] p-32 text-center shadow-sm">
                    <div className="text-6xl mb-6 opacity-20">📈</div>
                    <h2 className="text-xl font-bold uppercase tracking-widest text-brand-secondary mb-2">No Leads Yet</h2>
                    <p className="text-slate-400 font-medium max-w-xs mx-auto text-sm">Once users submit the acquisition form, their details will appear here.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {leads.map((lead) => (
                        <div
                            key={lead.id}
                            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-brand-primary/20 transition-all group relative overflow-hidden"
                        >
                            {/* Status Indicator Bar */}
                            <div className="absolute top-0 left-0 w-[6px] h-full bg-brand-primary opacity-20 group-hover:opacity-100 transition-opacity" />

                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                                <div className="space-y-4 flex-1">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-xl shadow-inner group-hover:bg-brand-primary/5 transition-colors">
                                            👤
                                        </div>
                                        <div>
                                            <h3 className="font-black text-brand-secondary text-2xl tracking-tighter uppercase italic line-height-none capitalize">{lead.full_name}</h3>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                                <span>{format(new Date(lead.created_at), 'PPP p')}</span>
                                                <span className="w-1 h-1 bg-slate-200 rounded-full" />
                                                <span className="text-brand-primary">New Inquiry</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-50">
                                        <div className="space-y-1">
                                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Contact Details</div>
                                            <div className="font-bold text-brand-secondary flex flex-col gap-1">
                                                <a href={`mailto:${lead.email}`} className="hover:text-brand-primary transition-colors flex items-center gap-2">
                                                    <span className="text-sm">✉️</span> {lead.email}
                                                </a>
                                                {lead.phone && (
                                                    <a href={`tel:${lead.phone}`} className="hover:text-brand-primary transition-colors flex items-center gap-2">
                                                        <span className="text-sm">📞</span> {lead.phone}
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Interested In</div>
                                            <div className="font-bold text-brand-secondary italic uppercase tracking-tight flex items-center gap-2">
                                                <span className="text-sm">🧊</span>
                                                {lead.products?.name}
                                                <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-black text-slate-400">
                                                    {lead.products?.model_number}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {lead.message && (
                                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex gap-4">
                                            <span className="text-2xl grayscale opacity-30 italic shrink-0">"</span>
                                            <p className="text-sm text-slate-500 font-medium italic leading-relaxed">
                                                {lead.message}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-3 lg:min-w-[200px]">
                                    <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                                        <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Lead Status</div>
                                        <div className="text-sm font-bold text-brand-secondary uppercase">{lead.status || 'NEW'}</div>
                                    </div>
                                    <a
                                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${lead.email}&su=${encodeURIComponent(`DEL Acquisition Request: ${lead.products?.name || 'Inquiry'}`)}&body=${encodeURIComponent(`Dear ${lead.full_name},\n\nThank you for your interest in DEL. We have received your Pricing & Acquisition Request for the ${lead.products?.name || 'requested unit'} (${lead.products?.model_number || 'Model TBD'}).\n\n[Provide Pricing & Technical Specs Here]\n\nBest regards,\nDEL Executive Team\nSystems International`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full py-4 bg-brand-secondary text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-primary transition-all shadow-xl shadow-brand-secondary/20 active:scale-95 text-center"
                                    >
                                        Initialize Contact
                                    </a>
                                    <Link
                                        href={`/dashboard/leads/${lead.id}`}
                                        className="w-full py-4 bg-slate-100 text-brand-secondary rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all text-center"
                                    >
                                        View Intelligence
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
