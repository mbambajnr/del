'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createProduct(formData: FormData) {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const model_number = formData.get('model_number') as string
    const category_id = parseInt(formData.get('category_id') as string)
    const capacity_tons = parseFloat(formData.get('capacity_tons') as string)
    const energy_rating = parseInt(formData.get('energy_rating') as string)
    const is_inverter = formData.get('is_inverter') === 'on'
    const description = formData.get('description') as string
    const image_urls_raw = formData.get('image_urls') as string
    const image_urls = image_urls_raw ? JSON.parse(image_urls_raw) : []
    const brochure_pdf_url = formData.get('brochure_pdf_url') as string
    const features_raw = formData.get('features') as string
    const features = features_raw ? JSON.parse(features_raw).filter((f: string) => f.trim() !== '') : []
    const specs_raw = formData.get('specifications') as string
    const specifications = specs_raw ? JSON.parse(specs_raw) : {}

    const slug = name.toLowerCase().replace(/ /g, '-') + '-' + model_number.toLowerCase()

    const { error } = await supabase
        .from('products')
        .insert([{
            name,
            slug,
            model_number,
            category_id,
            capacity_tons,
            energy_rating,
            is_inverter,
            description,
            image_urls,
            brochure_pdf_url,
            features,
            specifications,
            stock_status: 'in_stock'
        }])

    if (error) {
        console.error(error)
        throw new Error(error.message)
    }

    revalidatePath('/dashboard/products')
    redirect('/dashboard/products')
}

export async function updateProduct(formData: FormData) {
    const supabase = await createClient()

    const id = parseInt(formData.get('id') as string)
    const name = formData.get('name') as string
    const model_number = formData.get('model_number') as string
    const category_id = parseInt(formData.get('category_id') as string)
    const capacity_tons = parseFloat(formData.get('capacity_tons') as string)
    const energy_rating = parseInt(formData.get('energy_rating') as string)
    const is_inverter = formData.get('is_inverter') === 'on'
    const description = formData.get('description') as string
    const image_urls_raw = formData.get('image_urls') as string
    const image_urls = image_urls_raw ? JSON.parse(image_urls_raw) : []
    const brochure_pdf_url = formData.get('brochure_pdf_url') as string
    const features_raw = formData.get('features') as string
    const features = features_raw ? JSON.parse(features_raw).filter((f: string) => f.trim() !== '') : []
    const specs_raw = formData.get('specifications') as string
    const specifications = specs_raw ? JSON.parse(specs_raw) : {}

    const slug = name.toLowerCase().replace(/ /g, '-') + '-' + model_number.toLowerCase()

    const { error } = await supabase
        .from('products')
        .update({
            name,
            slug,
            model_number,
            category_id,
            capacity_tons,
            energy_rating,
            is_inverter,
            description,
            image_urls,
            brochure_pdf_url,
            features,
            specifications
        })
        .eq('id', id)

    if (error) {
        console.error(error)
        throw new Error(error.message)
    }

    revalidatePath('/dashboard/products')
    redirect('/dashboard/products')
}

export async function deleteProduct(id: number) {
    const supabase = await createClient()
    const { error } = await supabase.from('products').delete().eq('id', id)

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/products')
}
