import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'

export default async function DashboardPage() {
    const supabase = await createClient()

    // Fetch stats (placeholder for now but could be real count)
    const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true })
    const { count: leadCount } = await supabase.from('leads').select('*', { count: 'exact', head: true })

    // Fetch actual recent inquiries
    const { data: recentLeads } = await supabase
        .from('leads')
        .select('*, products(name)')
        .order('created_at', { ascending: false })
        .limit(3)

    const stats = [
        {
            label: 'Total Products',
            value: productCount || '0',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
            trend: 'Live',
            color: 'bg-blue-500'
        },
        {
            label: 'Total Leads',
            value: leadCount || '0',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
            trend: '+12%',
            color: 'bg-emerald-500'
        },
        {
            label: 'Dealers',
            value: '342',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            trend: 'Global',
            color: 'bg-indigo-500'
        },
        {
            label: 'Active Requests',
            value: '12',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            trend: '-2',
            color: 'bg-amber-500'
        },
    ];

    return (
        <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-xl hover:border-brand-primary/20 transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 ${stat.color} bg-opacity-10 rounded-2xl flex items-center justify-center text-2xl`}>
                                {stat.icon}
                            </div>
                            <span className="text-xs font-black px-2 py-1 bg-slate-100 text-slate-500 rounded-lg tracking-wider">
                                {stat.trend}
                            </span>
                        </div>
                        <div>
                            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                            <div className="text-4xl font-black text-brand-secondary tracking-tighter">{stat.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-2xl font-black text-brand-secondary tracking-tight uppercase italic text-gradient leading-none">Recent Inquiries</h3>
                        <Link href="/dashboard/leads" className="text-brand-primary font-bold text-sm uppercase tracking-widest hover:underline">View All Leads →</Link>
                    </div>

                    <div className="space-y-6">
                        {!recentLeads || recentLeads.length === 0 ? (
                            <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-3xl text-slate-400 font-bold uppercase tracking-widest text-xs">
                                No recent activity
                            </div>
                        ) : (
                            recentLeads.map((lead) => (
                                <Link
                                    key={lead.id}
                                    href={`/dashboard/leads/${lead.id}`}
                                    className="flex items-center justify-between p-6 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-lg transition-all"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-brand-secondary shadow-sm uppercase">
                                            {lead.full_name.substring(0, 2)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-brand-secondary group-hover:text-brand-primary transition-colors">
                                                {lead.full_name}
                                            </div>
                                            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
                                                Interested in: <span className="text-brand-primary">{lead.products?.name || 'Inquiry'}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <div className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1">{lead.status || 'NEW'}</div>
                                        <div className="text-[10px] text-slate-400 font-bold uppercase">
                                            {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                <div className="bg-brand-secondary rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

                    <h3 className="text-xl font-black mb-8 italic uppercase tracking-tighter">System Health</h3>

                    <div className="space-y-8 relative">
                        <div>
                            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-brand-primary mb-3">
                                <span>Database Load</span>
                                <span>12%</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-brand-primary w-[12%]" />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-brand-primary mb-3">
                                <span>API Response</span>
                                <span>45ms</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-400 w-[5%]" />
                            </div>
                        </div>

                        <div className="pt-10 border-t border-white/5">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                                    Everything is running smoothly in the Beijing and Singapore data centers. All systems nominal.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
