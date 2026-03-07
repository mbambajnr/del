'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createDealer(formData: FormData) {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const city = formData.get('city') as string
    const state = formData.get('state') as string
    const territory = formData.get('territory') as string
    const email = formData.get('email') as string
    const contact_number = formData.get('contact_number') as string
    const address = formData.get('address') as string

    const { error } = await supabase
        .from('dealers')
        .insert([{ name, city, state, territory, email, contact_number, address }])

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/dealers')
}

export async function deleteDealer(id: number) {
    const supabase = await createClient()
    const { error } = await supabase.from('dealers').delete().eq('id', id)

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/dealers')
}
