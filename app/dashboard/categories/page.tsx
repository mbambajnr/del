import { createClient } from '@/lib/supabase/server'
import { createCategory, deleteCategory } from '@/lib/actions/categories'

export default async function CategoriesPage() {
    const supabase = await createClient()
    const { data: categories } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-brand-secondary tracking-tight uppercase italic">Product Categories</h1>
                    <p className="text-slate-500 font-medium">Organize DEL&apos;s lineup into logical groups.</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* Create Form */}
                <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm h-fit sticky top-30">
                    <h2 className="text-xl font-bold text-brand-secondary mb-6">Add New Category</h2>
                    <form action={createCategory} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category Name</label>
                            <input
                                name="name"
                                required
                                placeholder="e.g. Split Systems"
                                className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Description</label>
                            <textarea
                                name="description"
                                rows={4}
                                placeholder="Overview of this category..."
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:border-brand-primary outline-none font-medium resize-none"
                            />
                        </div>
                        <button className="w-full h-12 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20">
                            Save Category
                        </button>
                    </form>
                </div>

                {/* Categories List */}
                <div className="lg:col-span-2 space-y-4">
                    {!categories || categories.length === 0 ? (
                        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] p-20 text-center">
                            <div className="text-4xl mb-4">📁</div>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No categories found. Create your first one.</p>
                        </div>
                    ) : (
                        categories.map((category) => (
                            <div key={category.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-xl transition-all">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-brand-primary group-hover:text-white transition-all">
                                        📦
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-brand-secondary text-lg">{category.name}</h3>
                                        <p className="text-sm text-slate-400 font-medium truncate max-w-md">{category.description}</p>
                                        <div className="mt-1 text-[10px] font-bold text-brand-primary tracking-widest uppercase">
                                            Slug: {category.slug}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 pr-4">
                                    <form action={async () => {
                                        'use server'
                                        await deleteCategory(category.id)
                                    }}>
                                        <button className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                                            🗑️
                                        </button>
                                    </form>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
