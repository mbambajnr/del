'use client'

import { useState } from 'react'

export default function FeaturesInput({
    onChange,
    initialFeatures = ['']
}: {
    onChange: (features: string[]) => void,
    initialFeatures?: string[]
}) {
    const [features, setFeatures] = useState<string[]>(initialFeatures)

    const addFeature = () => {
        const newFeatures = [...features, '']
        setFeatures(newFeatures)
        onChange(newFeatures)
    }

    const updateFeature = (index: number, value: string) => {
        const newFeatures = [...features]
        newFeatures[index] = value
        setFeatures(newFeatures)
        onChange(newFeatures)
    }

    const removeFeature = (index: number) => {
        if (features.length === 1) return
        const newFeatures = features.filter((_, i) => i !== index)
        setFeatures(newFeatures)
        onChange(newFeatures)
    }

    return (
        <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Key Features</h3>
            <div className="space-y-3">
                {features.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                        <input
                            value={feature}
                            onChange={(e) => updateFeature(index, e.target.value)}
                            placeholder="e.g. 100% Copper Condenser"
                            className="flex-1 h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary text-sm"
                        />
                        <button
                            type="button"
                            onClick={() => removeFeature(index)}
                            className="w-12 h-12 flex items-center justify-center bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>
            <button
                type="button"
                onClick={addFeature}
                className="w-full h-12 border-2 border-dashed border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-brand-primary hover:text-brand-primary transition-all"
            >
                + Add Dynamic Feature
            </button>
        </div>
    )
}
