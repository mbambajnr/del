'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createCategory(formData: FormData) {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const slug = name.toLowerCase().replace(/ /g, '-')
    const description = formData.get('description') as string

    const { error } = await supabase
        .from('categories')
        .insert([{ name, slug, description }])

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/categories')
}

export async function deleteCategory(id: number) {
    const supabase = await createClient()
    const { error } = await supabase.from('categories').delete().eq('id', id)

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/categories')
}
