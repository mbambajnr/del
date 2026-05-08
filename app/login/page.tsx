import { login } from '@/lib/actions/auth'
import Image from 'next/image'

export default function LoginPage({
    searchParams,
}: {
    searchParams: { error?: string }
}) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
            <div className="w-full max-w-md">
                {/* Brand Header */}
                <div className="flex flex-col items-center gap-6 mb-10 text-center">
                    <Image src="/dellogo.png" alt="DEL Logo" width={200} height={96} className="h-24 w-auto object-contain" />
                    <span className="bg-brand-primary text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-brand-primary/20">
                        Authority Portal
                    </span>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-[2rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />

                    <h1 className="text-2xl font-bold text-brand-secondary mb-2 relative">Welcome Back</h1>
                    <p className="text-slate-500 mb-8 font-medium">Please enter your admin credentials.</p>

                    <form action={login} className="space-y-6 relative">
                        {searchParams.error && (
                            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100 flex items-center gap-2">
                                <span>⚠️</span> {searchParams.error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="admin@deleco.com"
                                className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10 transition-all outline-none text-brand-secondary font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">
                                Password
                            </label>
                            <input
                                name="password"
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10 transition-all outline-none text-brand-secondary font-medium"
                            />
                        </div>

                        <button className="w-full h-14 bg-brand-primary text-white rounded-2xl font-black text-lg hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/30 active:scale-95 mt-4">
                            Authorize Access
                        </button>
                    </form>
                </div>

                <p className="text-center mt-10 text-slate-400 text-sm font-medium">
                    © {new Date().getFullYear()} DEL Systems International. Made in China.
                </p>
            </div>
        </div>
    )
}
