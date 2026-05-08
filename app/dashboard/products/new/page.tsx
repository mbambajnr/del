import { createClient } from '@/lib/supabase/server'
import ProductForm from './ProductForm'
import Link from 'next/link'

export default async function NewProductPage() {
    const supabase = await createClient()
    const { data: categories } = await supabase.from('categories').select('id, name')

    return (
        <div className="max-w-4xl mx-auto space-y-10">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/products" className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-primary transition-all shadow-sm">
                    ←
                </Link>
                <div>
                    <h1 className="text-3xl font-black text-brand-secondary tracking-tight uppercase italic">Register New Unit</h1>
                    <p className="text-slate-500 font-medium">Add a new DEL air conditioner to the global database.</p>
                </div>
            </div>

            <ProductForm categories={categories || []} />
        </div>
    )
}
