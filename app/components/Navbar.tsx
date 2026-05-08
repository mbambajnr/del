"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Category {
    id: number | string;
    name: string;
    slug: string;
}

interface NavbarProps {
    categories: Category[] | null;
}

export default function Navbar({ categories }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-brand-primary/10 h-24">
            <div className="container mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <Image src="/dellogo.png" alt="DEL Logo" width={150} height={64} className="h-12 md:h-16 w-auto object-contain" />
                </Link>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-10 text-brand-secondary font-semibold">
                    {categories?.slice(0, 4).map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/catalog/${cat.slug}`}
                            className="hover:text-brand-primary transition-all flex items-center gap-1 uppercase text-[10px] tracking-[0.2em]"
                        >
                            {cat.name}
                        </Link>
                    ))}
                    <a
                        href="#sustainability"
                        className="hover:text-brand-primary transition-all uppercase text-[10px] tracking-[0.2em]"
                    >
                        Sustainability
                    </a>
                </div>

                {/* Desktop Button */}
                <div className="hidden md:block">
                    <Link
                        href="/find-a-dealer"
                        className="bg-brand-primary text-white px-7 py-3 rounded-full font-bold hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/25 hover:shadow-brand-secondary/20 active:scale-95 text-[10px] uppercase tracking-[0.2em] cursor-pointer"
                    >
                        Find a Dealer
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden p-2 text-brand-secondary hover:text-brand-primary transition-colors focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    {isOpen ? (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 top-24 bg-white/95 backdrop-blur-xl z-40 lg:hidden transition-all duration-500 ease-in-out transform ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-[calc(100vh-6rem)] gap-8 p-6 text-center">
                    {categories?.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/catalog/${cat.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="text-2xl font-black text-brand-secondary uppercase tracking-tighter hover:text-brand-primary transition-colors italic"
                        >
                            {cat.name}
                        </Link>
                    ))}
                    <a
                        href="#sustainability"
                        onClick={() => setIsOpen(false)}
                        className="text-2xl font-black text-brand-secondary uppercase tracking-tighter hover:text-brand-primary transition-colors italic"
                    >
                        Sustainability
                    </a>
                    <Link
                        href="/find-a-dealer"
                        onClick={() => setIsOpen(false)}
                        className="mt-8 px-12 py-5 bg-brand-primary text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl"
                    >
                        Find a Dealer
                    </Link>
                </div>
            </div>
        </nav>
    );
}
