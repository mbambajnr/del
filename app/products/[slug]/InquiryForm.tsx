'use client'

import { createLead } from '@/lib/actions/leads'
import { useState, useTransition } from 'react'

export default function InquiryForm({ productId }: { productId: number }) {
    const [isPending, startTransition] = useTransition()
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(formData: FormData) {
        setError(null)
        startTransition(async () => {
            try {
                await createLead(formData)
                setSubmitted(true)
            } catch (err: unknown) {
                const errorMessage = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
                setError(errorMessage)
            }
        })
    }

    if (submitted) {
        return (
            <div className="bg-white/10 border border-white/20 rounded-[2.5rem] p-10 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-brand-primary rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-2xl shadow-brand-primary/30">
                    ✓
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-4">Request Authorized</h3>
                <p className="text-white/60 font-medium leading-relaxed">
                    Thank you for your interest in DEL. Our executive technical team has been notified and will contact you shortly with pricing and acquisition details.
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary border-b border-brand-primary/20 hover:border-brand-primary transition-all"
                >
                    Submit Another Request
                </button>
            </div>
        )
    }

    return (
        <form action={handleSubmit} className="space-y-4 relative z-10 transition-all duration-300">
            <input type="hidden" name="product_id" value={productId} />

            {error && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 text-xs font-bold animate-in slide-in-from-top-2">
                    ⚠️ {error}
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest px-2">Full Name</label>
                    <input
                        name="full_name"
                        placeholder="e.g. Robert King"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:bg-white/10 focus:border-brand-primary transition-all outline-none placeholder:text-white/20 font-medium"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest px-2">Email Address</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="robert@company.com"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:bg-white/10 focus:border-brand-primary transition-all outline-none placeholder:text-white/20 font-medium"
                    />
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-widest px-2">Phone Number</label>
                <input
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:bg-white/10 focus:border-brand-primary transition-all outline-none placeholder:text-white/20 font-medium"
                />
            </div>

            <div className="space-y-1">
                <label className="text-[10px] font-black text-white/40 uppercase tracking-widest px-2">Additional Specifications / Requirements</label>
                <textarea
                    name="message"
                    rows={3}
                    placeholder="Tell us about your project requirements..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:bg-white/10 focus:border-brand-primary transition-all outline-none placeholder:text-white/20 font-medium resize-none"
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full py-5 bg-brand-primary text-white rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:text-brand-secondary transition-all shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-3"
            >
                {isPending ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    <>
                        Authorize Inquiry
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </>
                )}
            </button>

            <div className="flex items-center justify-center gap-6 pt-4 border-t border-white/5">
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em]">Response Time</span>
                    <span className="text-[10px] text-brand-primary font-bold uppercase tracking-widest">&lt; 4 Hours</span>
                </div>
                <div className="w-[1px] h-4 bg-white/10" />
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em]">Data Security</span>
                    <span className="text-[10px] text-brand-primary font-bold uppercase tracking-widest">End-to-End</span>
                </div>
            </div>
        </form>
    )
}
