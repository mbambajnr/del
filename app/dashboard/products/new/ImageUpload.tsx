'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'

export default function ImageUpload({
    onUploadComplete,
    initialImages = []
}: {
    onUploadComplete: (urls: string[]) => void,
    initialImages?: string[]
}) {
    const [uploading, setUploading] = useState(false)
    const [previews, setPreviews] = useState<string[]>(initialImages)
    const supabase = createClient()

    const removeImage = (index: number) => {
        const newPreviews = previews.filter((_, i) => i !== index)
        setPreviews(newPreviews)
        onUploadComplete(newPreviews)
    }

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true)
            const files = e.target.files
            if (!files || files.length === 0) return

            const uploadedUrls: string[] = []

            // Create local blob URLs for instant feedback
            const localPreviews = Array.from(files).map(file => URL.createObjectURL(file))
            setPreviews(prev => [...prev, ...localPreviews])

            for (let i = 0; i < files.length; i++) {
                const file = files[i]
                const fileExt = file.name.split('.').pop()
                const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
                const filePath = `product_photos/${fileName}`

                const { error: uploadError } = await supabase.storage
                    .from('product-images')
                    .upload(filePath, file, {
                        cacheControl: '3600',
                        upsert: false
                    })

                if (uploadError) throw uploadError

                const { data: { publicUrl } } = supabase.storage
                    .from('product-images')
                    .getPublicUrl(filePath)

                uploadedUrls.push(publicUrl)
            }

            onUploadComplete(uploadedUrls)
        } catch (error) {
            alert('Error uploading image! Please check your Supabase Storage policies.')
            console.error(error)
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {previews.map((url, i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-100 group shadow-sm bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={url}
                            alt="Preview"
                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-brand-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white font-bold text-xs uppercase tracking-widest">Active Asset</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => removeImage(i)}
                            className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                        >
                            ✕
                        </button>
                    </div>
                ))}

                <label className={`aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${uploading ? 'bg-slate-50 border-slate-200' : 'bg-white border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/5'}`}>
                    <div className="text-2xl mb-2">{uploading ? '⏳' : '📸'}</div>
                    <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400">
                        {uploading ? 'Uploading...' : 'Add Photo'}
                    </span>
                    <input type="file" multiple accept="image/*" onChange={handleUpload} disabled={uploading} className="hidden" />
                </label>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest px-1">
                Supports JPG, PNG (Max 5MB per image)
            </p>
        </div>
    )
}
