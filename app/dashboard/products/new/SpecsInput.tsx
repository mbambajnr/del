'use client'

import { useState } from 'react'

export default function SpecsInput({
    onChange,
    initialSpecs = {}
}: {
    onChange: (specs: Record<string, string>) => void,
    initialSpecs?: Record<string, string>
}) {
    const formattedInitial = Object.entries(initialSpecs).map(([name, value], index) => ({
        id: index,
        name,
        value
    }))

    const [specs, setSpecs] = useState<{ id: number, name: string, value: string }[]>(
        formattedInitial.length > 0 ? formattedInitial : [{ id: 0, name: '', value: '' }]
    )

    const updateSpecs = (newSpecs: { id: number, name: string, value: string }[]) => {
        setSpecs(newSpecs)
        const specMap = newSpecs.reduce((acc, curr) => {
            if (curr.name && curr.value) acc[curr.name] = curr.value
            return acc
        }, {} as Record<string, string>)
        onChange(specMap)
    }

    const addSpec = () => {
        const nextId = specs.length > 0 ? Math.max(...specs.map(s => s.id)) + 1 : 0
        updateSpecs([...specs, { id: nextId, name: '', value: '' }])
    }

    const updateSpec = (id: number, field: 'name' | 'value', val: string) => {
        const newSpecs = specs.map(s => s.id === id ? { ...s, [field]: val } : s)
        updateSpecs(newSpecs)
    }

    const removeSpec = (id: number) => {
        if (specs.length === 1) return
        updateSpecs(specs.filter(s => s.id !== id))
    }

    return (
        <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Technical Data Grid</h3>
            <div className="space-y-4">
                {specs.map((spec) => (
                    <div key={spec.id} className="grid grid-cols-12 gap-3 items-center">
                        <div className="col-span-12 md:col-span-5">
                            <input
                                value={spec.name}
                                onChange={(e) => updateSpec(spec.id, 'name', e.target.value)}
                                placeholder="Spec Key (e.g. Refrigerant)"
                                className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary text-sm"
                            />
                        </div>
                        <div className="col-span-12 md:col-span-5">
                            <input
                                value={spec.value}
                                onChange={(e) => updateSpec(spec.id, 'value', e.target.value)}
                                placeholder="Spec Value (e.g. R32)"
                                className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium text-brand-secondary text-sm"
                            />
                        </div>
                        <div className="col-span-12 md:col-span-2">
                            <button
                                type="button"
                                onClick={() => removeSpec(spec.id)}
                                className="w-full h-12 flex items-center justify-center bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <button
                type="button"
                onClick={addSpec}
                className="w-full h-12 border-2 border-dashed border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-brand-primary hover:text-brand-primary transition-all"
            >
                + Add Dynamic Technical Data
            </button>
        </div>
    )
}
