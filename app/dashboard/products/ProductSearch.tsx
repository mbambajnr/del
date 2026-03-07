'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'

export default function ProductSearch() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()
    const [query, setQuery] = useState(searchParams.get('q') || '')

    function handleSearch(e: React.FormEvent) {
        e.preventDefault()
        startTransition(() => {
            const params = new URLSearchParams(searchParams)
            if (query) {
                params.set('q', query)
            } else {
                params.delete('q')
            }
            router.push(`/dashboard/products?${params.toString()}`)
        })
    }

    return (
        <form onSubmit={handleSearch} className="relative w-full max-w-md group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-primary transition-colors">
                {isPending ? (
                    <span className="w-4 h-4 border-2 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                ) : (
                    <span className="text-lg">🔍</span>
                )}
            </div>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or model..."
                className="w-full h-14 pl-12 pr-4 bg-white border border-slate-100 rounded-2xl focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10 outline-none font-medium text-brand-secondary transition-all shadow-sm group-hover:shadow-md"
            />
            {query && (
                <button
                    type="button"
                    onClick={() => {
                        setQuery('')
                        router.push('/dashboard/products')
                    }}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-300 hover:text-slate-500 transition-colors"
                >
                    ✕
                </button>
            )}
        </form>
    )
}
