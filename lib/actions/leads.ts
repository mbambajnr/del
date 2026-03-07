'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createLead(formData: FormData) {
    const supabase = await createClient()

    const productId = formData.get('product_id') as string
    const fullName = formData.get('full_name') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const message = formData.get('message') as string

    const { error } = await supabase
        .from('leads')
        .insert([
            {
                full_name: fullName,
                email: email,
                phone: phone,
                interested_product_id: productId ? parseInt(productId) : null,
                message: message,
            }
        ])

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/leads')
}
