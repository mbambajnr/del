import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout } from '@/lib/actions/auth'
import Link from 'next/link'
import Image from 'next/image'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
        return redirect('/login')
    }

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-72 bg-brand-secondary text-white flex flex-col fixed inset-y-0 shadow-2xl z-50">
                <div className="p-8 flex flex-col gap-4">
                    <Image src="/dellogo.png" alt="DEL Logo" width={150} height={56} className="h-14 w-auto object-contain self-start" />
                    <span className="text-brand-primary/50 text-xs font-black uppercase tracking-widest">Authorized Administration</span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2 font-medium">
                    {[
                        { label: 'Overview', icon: '📊', href: '/dashboard' },
                        { label: 'Products', icon: '📦', href: '/dashboard/products' },
                        { label: 'Categories', icon: '📁', href: '/dashboard/categories' },
                        { label: 'Dealers', icon: '📍', href: '/dashboard/dealers' },
                        { label: 'Leads', icon: '📈', href: '/dashboard/leads' },
                        { label: 'Requests', icon: '🛠️', href: '/dashboard/requests' },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors"
                        >
                            <span className="text-xl">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <form action={logout}>
                        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all font-bold text-sm uppercase tracking-widest">
                            <span>🚪</span> Sign Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 pl-72">
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-40">
                    <h2 className="text-xl font-bold text-brand-secondary">Dashboard</h2>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="text-sm font-bold text-brand-secondary leading-none">{user.email}</div>
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Authorized Hub</div>
                        </div>
                        <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary font-bold">
                            {user.email?.[0].toUpperCase()}
                        </div>
                    </div>
                </header>

                <div className="p-10">
                    {children}
                </div>
            </main>
        </div>
    )
}
