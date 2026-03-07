'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function DocumentUpload({
    onUploadComplete,
    initialUrl = null
}: {
    onUploadComplete: (url: string) => void,
    initialUrl?: string | null
}) {
    const [uploading, setUploading] = useState(false)
    const [fileName, setFileName] = useState<string | null>(initialUrl ? 'Existing Document' : null)
    const supabase = createClient()

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true)
            const file = e.target.files?.[0]
            if (!file) return

            setFileName(file.name)

            const fileExt = file.name.split('.').pop()
            const name = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
            const filePath = `brochures/${name}`

            const { error: uploadError } = await supabase.storage
                .from('product-documents')
                .upload(filePath, file, {
                    cacheControl: '3600',
                    upsert: false
                })

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('product-documents')
                .getPublicUrl(filePath)

            onUploadComplete(publicUrl)
        } catch (error) {
            alert('Error uploading document! Please check your Supabase Storage policies.')
            console.error(error)
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="space-y-4">
            <label className={`w-full p-6 rounded-2xl border-2 border-dashed flex items-center justify-between cursor-pointer transition-all ${uploading ? 'bg-slate-50 border-slate-200' : 'bg-white border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/5'}`}>
                <div className="flex items-center gap-4">
                    <div className="text-2xl">{uploading ? '⏳' : '📄'}</div>
                    <div className="text-left">
                        <div className="text-xs font-black uppercase tracking-widest text-brand-secondary">
                            {uploading ? 'Uploading Document...' : (fileName || 'Upload Brochure / Specs (PDF)')}
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                            Max size 10MB · PDF only
                        </p>
                    </div>
                </div>
                {!uploading && (
                    <div className="bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">
                        Select File
                    </div>
                )}
                <input type="file" accept=".pdf" onChange={handleUpload} disabled={uploading} className="hidden" />
            </label>
            {fileName && !uploading && (
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest px-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    Document Linked Successfully
                </p>
            )}
        </div>
    )
}
