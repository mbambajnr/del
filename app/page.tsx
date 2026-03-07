import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import EnergyCalculator from "@/app/components/EnergyCalculator";

export default async function Home() {
  const supabase = await createClient();

  // Fetch live categories and products
  const { data: categories } = await supabase
    .from('categories')
    .select('id, name, slug');

  const { data: products } = await supabase
    .from('products')
    .select('*, categories(name)')
    .limit(6);

  return (
    <main className="min-h-screen bg-white">
      <Navbar categories={categories} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden min-h-screen flex items-center">
        {/* Organic Background Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-brand-primary/[0.03] rounded-bl-[100px] -z-10" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-[100px] -z-10 animate-pulse" />

        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-brand-primary font-bold text-sm tracking-wide">
                <span className="flex h-2.5 w-2.5 rounded-full bg-brand-primary animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                PREMIUM CHINESE ENGINEERING
              </div>

              <h1 className="text-5xl md:text-8xl font-bold font-display text-brand-secondary leading-[1.05] tracking-tight">
                DEL. <br />
                <span className="text-gradient">Pure Comfort.</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed font-medium">
                Engineered in China's leading tech hubs, DEL provides world-class sustainable cooling. Our intelligent systems deliver surgical precision in climate control for modern homes.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 pt-4">
                <Link
                  href="/catalog"
                  className="px-10 py-5 bg-brand-primary text-white rounded-2xl font-black text-lg hover:bg-brand-secondary transition-all shadow-2xl shadow-brand-primary/30 flex items-center justify-center gap-3 active:scale-95 w-full sm:w-auto"
                >
                  View Range
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="#sustainability"
                  className="px-10 py-5 border-2 border-brand-primary/20 text-brand-secondary rounded-2xl font-bold text-lg hover:bg-brand-primary/5 transition-all flex items-center justify-center gap-3 w-full sm:w-auto"
                >
                  Product Guide
                </Link>
              </div>

              <div className="flex items-center gap-6 md:gap-12 pt-10 border-t border-slate-100 overflow-x-auto no-scrollbar">
                <div className="flex flex-col shrink-0">
                  <span className="text-3xl md:text-4xl font-black text-brand-secondary tracking-tighter">0.0</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Carbon Footprint</span>
                </div>
                <div className="flex flex-col shrink-0">
                  <span className="text-3xl md:text-4xl font-black text-brand-secondary tracking-tighter">100%</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Precision Made</span>
                </div>
                <div className="flex flex-col shrink-0">
                  <span className="text-3xl md:text-4xl font-black text-brand-primary tracking-tighter">A+++</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Efficiency Grade</span>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-10 bg-brand-primary/10 rounded-full blur-[120px] opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(6,78,59,0.15)] border-4 border-white bg-white">
                <Image
                  src="/eco-hero.png"
                  alt="DEL Premium Air Conditioner"
                  width={900}
                  height={1000}
                  className="w-full h-auto object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
                  priority
                />
                {/* Float Overlays */}
                <div className="absolute bottom-8 left-8 right-8 glass-panel rounded-2xl p-6 flex items-center justify-between border-brand-primary/20">
                  <div>
                    <h4 className="font-bold text-brand-secondary uppercase">DEL Inverter V5</h4>
                    <p className="text-xs text-brand-primary font-bold">China's Leading Cooling Tech</p>
                  </div>
                  <div className="w-12 h-12 bg-eco-gradient rounded-full flex items-center justify-center text-white font-bold text-sm">
                    PRC
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Product Section - The DEL Lineup */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em]">The DEL Lineup</h2>
              <h3 className="text-4xl md:text-5xl font-black text-brand-secondary leading-[0.9] tracking-tighter italic uppercase text-balance">
                World-Class <br className="hidden md:block" />
                <span className="text-gradient">Cooling Assets.</span>
              </h3>
            </div>
            <a href="/catalog" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-primary transition-all shadow-xl w-fit">
              Explore Full Catalog →
            </a>
          </div>

          {!products || products.length === 0 ? (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] md:rounded-[3rem] p-16 md:p-32 text-center text-slate-400">
              <p className="font-bold uppercase tracking-widest italic text-xs">Inventory Arriving Soon...</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              {products.map((product) => (
                <div key={product.id} className="group cursor-pointer">
                  <div className="aspect-[4/5] bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 mb-8 relative shadow-sm group-hover:shadow-2xl group-hover:border-brand-primary/20 transition-all duration-700">
                    {product.image_urls?.[0] ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={product.image_urls[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center opacity-10 grayscale p-20">
                        <svg className="w-full h-full text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}

                    {/* Floating Tech Badge */}
                    <div className="absolute top-6 right-6 px-4 py-2 glass-panel rounded-full text-[10px] font-black uppercase text-brand-secondary tracking-widest border-brand-primary/20">
                      {product.is_inverter ? 'Inverter Smart' : 'Fixed Speed'}
                    </div>

                    {/* Quick View Button */}
                    <div className="absolute inset-0 bg-brand-secondary/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center translate-y-10 group-hover:translate-y-0">
                      <Link
                        href={`/products/${product.slug}`}
                        className="px-8 py-4 bg-white text-brand-secondary rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl active:scale-90 hover:bg-brand-primary hover:text-white transition-all"
                      >
                        View Specifications
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-4 px-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">{product.categories?.name}</h4>
                        <h4 className="text-2xl font-black text-brand-secondary tracking-tight group-hover:text-brand-primary transition-colors italic uppercase">{product.name}</h4>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-brand-secondary tracking-tighter">{product.capacity_tons}T</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capacity</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {[...Array(product.energy_rating)].map((_, i) => (
                        <span key={i} className="text-brand-primary text-xs">⭐</span>
                      ))}
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">Energy Grade</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sustainability & Manufacturing Section */}
      <section id="sustainability" className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/2 -translate-y-1/2 grayscale">
          <svg width="600" height="600" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#10B981" d="M44.7,-76.4C58.3,-69.2,70.1,-58.5,78.2,-45.5C86.3,-32.5,90.7,-17.3,89.5,-2.5C88.2,12.2,81.4,26.5,72.4,39.1C63.5,51.7,52.3,62.6,39.5,70.1C26.6,77.7,12,81.9,-2.1,85.5C-16.1,89.1,-30.2,92.1,-43.3,87.6C-56.3,83,-68.4,70.9,-76.3,57.1C-84.3,43.3,-88.1,27.8,-88.7,12.5C-89.2,-2.7,-86.6,-17.7,-80.7,-31.4C-74.8,-45.1,-65.7,-57.4,-53.4,-65.4C-41.1,-73.4,-25.6,-77.1,-11.1,-81.4C3.4,-85.7,17.9,-84.3,31.1,-83.4C44.3,-82.5,56.1,-82.1,65.6,-75.4C75.2,-68.6,82.4,-55.4,85.7,-41.2C89.1,-27.1,88.5,-12,85.6,2C82.8,16,77.7,28.8,69.5,39.8C61.3,50.8,50,60,37.3,66.3C24.5,72.5,10.3,75.9,-3,81.1C-16.3,86.4,-32.5,93.5,-45.6,90.7C-58.7,87.9,-68.7,75.2,-75.9,61.5C-83.1,47.8,-87.4,33.1,-89.2,18C-91,3,-90.1,-12.3,-85.5,-26.1C-80.9,-39.9,-72.5,-52.1,-61.3,-60.7C-50.1,-69.3,-36,-74.3,-22.4,-78.5C-8.8,-82.6,4.3,-85.8,17.2,-84.5C30.2,-83.1,43.1,-77.1,54,-68.7C64.9,-60.2,73.8,-49.3,79.5,-36.8C85.2,-24.4,87.7,-10.4,87.2,3.3C86.7,17.1,83.1,30.6,75.2,42.5C67.3,54.4,55,64.7,40.9,71.5C26.8,78.2,11,81.3,-3.1,86.7C-17.2,92.1,-32.4,99.8,-45.9,96.5C-59.4,93.2,-71.2,78.9,-78.8,63.1C-86.4,47.3,-89.7,30.1,-90,14C-90.3,-2.1,-87.5,-17,-81.4,-30.7C-75.3,-44.4,-65.8,-57,-53.6,-65.4C-41.4,-73.8,-26.4,-77.9,-11.4,-79.8C3.5,-81.6,18.5,-81.2,31.6,-80.6C44.7,-80,55.9,-79.3,65.2,-74.3Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-brand-secondary mb-6 leading-tight tracking-tighter">
                Chinese Innovation. <br />
                <span className="text-brand-primary font-display uppercase italic">DEL Precision.</span>
              </h2>
              <p className="text-lg text-slate-500 font-medium">
                Our manufacturing facilities in China lead the world in automation and energy-efficient assembly. At DEL, we prove that high-scale production and environmental care go hand-in-hand.
              </p>
            </div>
            <button className="text-brand-primary font-bold inline-flex items-center gap-2 group border-b-2 border-brand-primary/20 pb-1 hover:border-brand-primary transition-all">
              Our Manufacturing Story <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Made in China",
                desc: "Leveraging the world's most sophisticated logistics and manufacturing ecosystem to bring you premium tech at scale.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: "Smart Assembly",
                desc: "Every DEL unit is assembled by high-precision robotics, ensuring consistent quality and extreme durability.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                )
              },
              {
                title: "Global Standards",
                desc: "While made in China, every unit exceeds international efficiency standards, including European A+++ certifications.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                )
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all group">
                <div className="w-16 h-16 bg-brand-primary/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-secondary mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnergyCalculator />

      {/* Trustpilot & Social Proof Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-8 h-8 bg-[#00b67a] flex items-center justify-center rounded-sm">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-brand-secondary italic uppercase tracking-tighter">
                Excellent <span className="text-[#00b67a]">4.8</span> out of 5
              </h3>
              <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">
                Based on 1,240+ Global Reviews on <span className="text-brand-secondary">Trustpilot</span>
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 w-full pt-12">
              {[
                { name: "Marcus Chen", country: "Singapore", review: "The precision cooling on the V5 is unmatched. As an architect, the aesthetic fits perfectly with modern minimalist designs.", rating: 5 },
                { name: "Sarah Mensah", country: "Ghana", review: "Silent Star's support in West Africa is exceptional. The DEL units handle our tropical humidity with ease and efficiency.", rating: 5 },
                { name: "Lars Berg", country: "Norway", review: "A+++ efficiency is real. Our energy bills halved after switching to DEL systems. The Chinese engineering is truly top-tier.", rating: 5 }
              ].map((r, i) => (
                <div key={i} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 text-left space-y-4">
                  <div className="flex gap-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <span key={i} className="text-[#00b67a] text-xs">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 font-medium leading-relaxed italic text-sm">"{r.review}"</p>
                  <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                    <span className="font-bold text-brand-secondary text-xs uppercase tracking-wider">{r.name}</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{r.country}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-secondary text-white pt-24 pb-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full bg-brand-primary/5 -skew-y-6 translate-y-2/3 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <img src="/dellogo.png" alt="DEL Logo" className="h-20 w-auto object-contain" />
              </div>
              <p className="text-slate-400 leading-relaxed font-medium text-sm">
                Chinese high-tech cooling solutions for a global audience. Experience the synergy of scale and sustainability.
              </p>
              <div className="flex gap-4 mt-8">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary transition-all cursor-pointer group">
                  <svg className="w-5 h-5 text-white group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" />
                  </svg>
                </div>
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary transition-all cursor-pointer group">
                  <svg className="w-5 h-5 text-white group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth={2} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth={2} />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h4 className="font-bold text-lg text-brand-primary uppercase tracking-widest text-xs">Lineup</h4>
              <ul className="space-y-4 text-slate-300 font-medium italic uppercase text-xs">
                {categories?.map(cat => (
                  <li key={cat.id}><a href={`/catalog/${cat.slug}`} className="hover:text-white transition-colors">{cat.name}</a></li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <h4 className="font-bold text-lg text-brand-primary uppercase tracking-widest text-xs">Company</h4>
              <ul className="space-y-4 text-slate-300 font-medium italic uppercase text-xs">
                <li><a href="#" className="hover:text-white transition-colors">About DEL</a></li>
                <li><Link href="/find-a-dealer" className="hover:text-white transition-colors">Find a Dealer</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Manufacturing Hub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Innovation Lab</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <h4 className="font-bold text-lg text-brand-primary uppercase tracking-widest text-xs">Service</h4>
              <div className="space-y-4 text-slate-300 font-medium italic uppercase text-xs">
                <p>Support: 1-800-DEL-HELP</p>
                <p>Warranty Registration</p>
                <div className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 bg-[#00b67a] flex items-center justify-center rounded-sm">
                      <span className="text-white text-[10px]">★</span>
                    </div>
                    <span className="font-black text-white tracking-widest text-[10px]">Trustpilot</span>
                  </div>
                  <p className="text-slate-500 lowercase text-[10px]">TrustScore 4.8 | 1,240 reviews</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium tracking-wide">
            <p>© {new Date().getFullYear()} DEL Systems International. Made in China.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition-colors underline-offset-4 decoration-brand-primary/20 hover:underline">Privacy</a>
              <a href="#" className="hover:text-white transition-colors underline-offset-4 decoration-brand-primary/20 hover:underline">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
