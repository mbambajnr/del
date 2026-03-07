import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ProductForm from '../new/ProductForm'

export default async function EditProductPage({ params }: { params: { id: string } }) {
    const supabase = await createClient()
    const { id } = await params

    const { data: product } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (!product) notFound()

    const { data: categories } = await supabase.from('categories').select('*')

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-black text-brand-secondary tracking-tight uppercase italic text-gradient leading-none mb-1">
                    Refine Specifications
                </h1>
                <p className="text-slate-500 font-medium tracking-tight">Updating: <span className="text-brand-primary font-bold">{product.name}</span></p>
            </div>

            <ProductForm categories={categories || []} initialData={product} />
        </div>
    )
}
