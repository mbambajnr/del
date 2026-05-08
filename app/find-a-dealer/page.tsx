import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { createClient } from "@/lib/supabase/server";
import { Metadata } from 'next'
import Image from "next/image";

export const metadata: Metadata = {
    title: "Find a Dealer | Authorized DEL Network",
    description: "Connect with authorized DEL air conditioner dealers. Elecsuite Limited is our sole distributor in West Africa, providing expert engineering and support.",
}

export default async function FindADealerPage() {
    const supabase = await createClient();
    const { data: categories } = await supabase.from('categories').select('id, name, slug');

    const distributor = {
        name: "Elecsuite Limited",
        region: "West Africa",
        role: "Sole Distributor",
        website: "https://silentstarltdonline.com", // Keeping previous URL as placeholder unless changed
        registration: "31,467 (Tin Number C0005080916)",
        established: "February 20th 1987",
        description: `Elecsuite Limited is a successful supplies/engineering solutions provider operating principally within the mining and industrial services sector with a highly motivated competent and safety conscious workforce. A customer centred limited liability wholly owned Ghanaian company incorporated under the Ghana Companies code 1963(Act 179) on February 20th 1987 with registration number 31,467 (Tin Number C0005080916).

We deliver our solutions through a wide range of supplies and engineering services using our network of partnership across the Globe. These enable us to bring International best practices to our clients with consistent performance in health and safety, system applications and project delivery.`,
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar categories={categories} />

            {/* Hero Section */}
            <section className="relative pt-40 md:pt-48 pb-24 md:pb-32 overflow-hidden bg-slate-900 text-white">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/10 -skew-x-12 translate-x-1/4 pointer-events-none" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/20 border border-brand-primary/30 text-brand-primary font-bold text-sm tracking-wide mb-8 uppercase italic">
                            Authorized Network
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter italic uppercase leading-[0.9] mb-8">
                            Find a <br />
                            <span className="text-gradient">Dealer.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed">
                            Connecting you with authorized DEL representatives worldwide. Our partners are trained to provide expert consultation, installation, and after-sales support.
                        </p>
                    </div>
                </div>
            </section>

            {/* Sole Distributor Section */}
            <section className="py-32 relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:grid lg:grid-cols-2 gap-20 items-center">
                        <div className="relative">
                            <div className="absolute -inset-10 bg-brand-primary/5 rounded-[4rem] -z-10 rotate-3" />
                            <div className="bg-white p-6 md:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-bl-[100px] flex items-center justify-center p-8">
                                    <svg className="w-12 h-12 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>

                                <h2 className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-4">West Africa Region</h2>
                                <h3 className="text-4xl font-black text-brand-secondary italic uppercase tracking-tighter mb-8">
                                    Sole Distributor: <br />
                                    <span className="text-brand-primary">{distributor.name}</span>
                                </h3>

                                <div className="space-y-6 text-slate-600 font-medium leading-relaxed">
                                    <p className="whitespace-pre-line">
                                        {distributor.description}
                                    </p>
                                </div>

                                <div className="mt-12 pt-12 border-t border-slate-100 flex flex-wrap gap-8">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Incorporated</p>
                                        <p className="font-bold text-brand-secondary">{distributor.established}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Registration No.</p>
                                        <p className="font-bold text-brand-secondary">{distributor.registration}</p>
                                    </div>
                                </div>

                                <div className="mt-10">
                                    <a
                                        href={distributor.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 px-10 py-5 bg-brand-secondary text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-primary transition-all shadow-xl shadow-brand-secondary/20"
                                    >
                                        Visit Website
                                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 012 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-12">
                            <div className="space-y-6">
                                <h4 className="text-3xl font-black text-brand-secondary italic uppercase tracking-tight">Why Partner with Silent Star?</h4>
                                <p className="text-lg text-slate-500 font-medium leading-relaxed">
                                    As our exclusive partner in West Africa, Silent Star Ltd brings decades of engineering excellence and industrial supply chain expertise to the DEL network.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-8">
                                {[
                                    {
                                        title: "Mining Scale",
                                        desc: "Decades of experience in high-demand mining and industrial sectors.",
                                        icon: (
                                            <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                        )
                                    },
                                    {
                                        title: "Safety First",
                                        desc: "Safety conscious workforce ensuring risk-free installations.",
                                        icon: (
                                            <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        )
                                    },
                                    {
                                        title: "Local Expertise",
                                        desc: "Deeply rooted in Ghana with full West African reach.",
                                        icon: (
                                            <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        )
                                    },
                                    {
                                        title: "Global Network",
                                        desc: "Leveraging international best practices for project delivery.",
                                        icon: (
                                            <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                            </svg>
                                        )
                                    }
                                ].map((item, i) => (
                                    <div key={i} className="space-y-3">
                                        <div className="w-12 h-12 bg-brand-primary/5 rounded-xl flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                        <h5 className="font-bold text-brand-secondary uppercase text-sm tracking-wide">{item.title}</h5>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Inquiry CTA */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="bg-brand-primary rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-3xl">
                        <div className="absolute top-0 left-0 w-full h-full bg-black/10 pointer-events-none" />
                        <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-6 relative z-10">
                            Looking for a different region?
                        </h2>
                        <p className="text-xl text-white/80 font-medium mb-12 max-w-2xl mx-auto relative z-10">
                            Our network is expanding. For global inquiries or dealership opportunities, please contact our international procurement office.
                        </p>
                        <Link
                            href="/#contact"
                            className="inline-flex items-center gap-3 px-12 py-6 bg-white text-brand-primary rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-secondary underline hover:no-underline transition-all shadow-2xl relative z-10"
                        >
                            Global Inquiries
                        </Link>
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-12 border-t border-slate-100">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <Image src="/dellogo.png" alt="DEL Logo" width={100} height={48} className="h-12 w-auto grayscale" />
                    <p className="text-slate-400 text-sm font-medium tracking-wide">
                        © {new Date().getFullYear()} DEL Systems International. Distributor: Silent Star Ltd.
                    </p>
                </div>
            </footer>
        </main>
    );
}
