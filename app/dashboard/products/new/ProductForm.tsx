'use client'

import { useState } from 'react'
import { createProduct, updateProduct } from '@/lib/actions/products'
import ImageUpload from './ImageUpload'
import DocumentUpload from './DocumentUpload'
import FeaturesInput from './FeaturesInput'
import SpecsInput from './SpecsInput'

interface Category {
    id: string;
    name: string;
}

interface InitialData {
    id?: string;
    name?: string;
    model_number?: string;
    category_id?: string;
    image_urls?: string[];
    brochure_pdf_url?: string;
    features?: string[];
    specifications?: Record<string, string>;
    capacity_tons?: number;
    energy_rating?: number;
    is_inverter?: boolean;
    description?: string;
}

export default function ProductForm({
    categories,
    initialData = null
}: {
    categories: Category[],
    initialData?: InitialData | null
}) {
    const isEdit = !!initialData
    const [imageUrls, setImageUrls] = useState<string[]>(initialData?.image_urls || [])
    const [brochurePdfUrl, setBrochurePdfUrl] = useState<string>(initialData?.brochure_pdf_url || '')
    const [features, setFeatures] = useState<string[]>(initialData?.features || [])
    const [specifications, setSpecifications] = useState<Record<string, string>>(initialData?.specifications || {})

    return (
        <form action={isEdit ? updateProduct : createProduct} className="grid md:grid-cols-2 gap-8">
            {/* Hidden inputs to store URLs for the server action */}
            {isEdit && <input type="hidden" name="id" value={initialData.id} />}
            <input type="hidden" name="image_urls" value={JSON.stringify(imageUrls)} />
            <input type="hidden" name="brochure_pdf_url" value={brochurePdfUrl} />
            <input type="hidden" name="features" value={JSON.stringify(features)} />
            <input type="hidden" name="specifications" value={JSON.stringify(specifications)} />

            {/* Core Info */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 md:col-span-2">
                <h2 className="text-xl font-bold text-brand-secondary border-b border-slate-50 pb-4">
                    {isEdit ? 'Asset Identification' : 'Core Identification'}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Product Name</label>
                        <input name="name" required defaultValue={initialData?.name} placeholder="e.g. DEL Premium Inverter" className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Model Number</label>
                        <input name="model_number" required defaultValue={initialData?.model_number} placeholder="e.g. D-INV-2026-X" className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Assigned Category</label>
                        <select name="category_id" required defaultValue={initialData?.category_id} className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary">
                            <option value="">Select a category...</option>
                            {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                        {(!categories || categories.length === 0) && (
                            <p className="text-[10px] text-red-500 font-bold px-1">Please create a category first!</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Media Upload */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 md:col-span-2">
                <h2 className="text-xl font-bold text-brand-secondary border-b border-slate-50 pb-4">Product Photography</h2>
                <ImageUpload
                    initialImages={imageUrls}
                    onUploadComplete={(urls) => {
                        // If it's a fresh upload from the UI (array of strings), replace or append?
                        // The component now sends back the full list if we removed one.
                        setImageUrls(urls)
                    }}
                />
            </div>

            {/* Technical Specs */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-brand-secondary border-b border-slate-50 pb-4">Performance Data</h2>
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Capacity (Tons)</label>
                        <input type="number" step="0.1" name="capacity_tons" defaultValue={initialData?.capacity_tons} required placeholder="e.g. 1.5" className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Energy Star Rating (1-5)</label>
                        <input type="number" min="1" max="5" name="energy_rating" defaultValue={initialData?.energy_rating} required placeholder="5" className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary" />
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-brand-primary/10">
                        <input type="checkbox" name="is_inverter" defaultChecked={initialData ? initialData.is_inverter : true} className="w-5 h-5 accent-brand-primary" />
                        <label className="text-sm font-bold text-brand-secondary">Inverter Technology Enabled</label>
                    </div>
                </div>
            </div>

            {/* Dynamic Features & Specs */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-10 md:col-span-2">
                <h2 className="text-xl font-bold text-brand-secondary border-b border-slate-50 pb-4 italic uppercase tracking-tighter">Advanced Product Detailing</h2>
                <div className="grid md:grid-cols-2 gap-10">
                    <FeaturesInput initialFeatures={features} onChange={(f) => setFeatures(f)} />
                    <SpecsInput initialSpecs={specifications} onChange={(s) => setSpecifications(s)} />
                </div>
            </div>

            {/* Marketing Details */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-brand-secondary border-b border-slate-50 pb-4">Content</h2>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Marketing Description</label>
                    <textarea name="description" defaultValue={initialData?.description} rows={6} placeholder="Describe the unit's selling points..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium resize-none text-brand-secondary" />
                </div>
            </div>

            {/* Technical Assets */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 md:col-span-2">
                <h2 className="text-xl font-bold text-brand-secondary border-b border-slate-50 pb-4">Technical Documentation</h2>
                <DocumentUpload initialUrl={brochurePdfUrl} onUploadComplete={(url) => setBrochurePdfUrl(url)} />
            </div>

            <div className="md:col-span-2 pt-4">
                <button className="w-full h-16 bg-brand-primary text-white rounded-2xl font-black text-xl hover:bg-brand-secondary transition-all shadow-2xl shadow-brand-primary/30 flex items-center justify-center gap-4 active:scale-95">
                    {isEdit ? 'Authorize & Update Unit' : 'Authorize & Publish Unit'}
                    <span className="text-2xl">✓</span>
                </button>
            </div>
        </form>
    )
}
