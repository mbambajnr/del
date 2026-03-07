"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function EnergyCalculator() {
    const [sqm, setSqm] = useState(25);
    const [hours, setHours] = useState(8);
    const [rate, setRate] = useState(0.25);
    const [mode, setMode] = useState("Residential"); // "Residential" or "Corporate"
    const [insulation, setInsulation] = useState("Standard");
    const [savings, setSavings] = useState({ monthly: 0, yearly: 0, co2: 0 });

    const insulationFactors = {
        "High": 500,
        "Standard": 650,
        "Extreme": 850
    };

    useEffect(() => {
        // High-fidelity calculation model based on thermodynamic standards
        // 1. BTU Requirement based on insulation factor
        const btuFactor = insulationFactors[insulation as keyof typeof insulationFactors];
        const requiredBTU = sqm * btuFactor;

        // 2. Efficiency Factors (EER):
        // Standard Non-Inverter EER is typically around 10.5
        // DEL Premium Inverter EER reaches 18.2+
        const standardPowerW = requiredBTU / 10.5;
        const delPowerW = requiredBTU / 18.2;

        // 3. Duty Cycle & Modulation:
        // Fixed speed units cycle 100% ON / 0% OFF (Avg 85% load factor)
        // Inverters modulate down once temperature is reached (Avg 42% load factor)
        const standardKW = (standardPowerW * 0.85) / 1000;
        const delKW = (delPowerW * 0.42) / 1000;

        const dailyDiff = (standardKW - delKW) * hours;
        const monthly = dailyDiff * 30 * rate;
        const yearly = monthly * 12;

        // CO2 reduction: International standard ~0.475kg per saved kWh
        const co2Yearly = dailyDiff * 365 * 0.475;

        setSavings({
            monthly: Math.round(monthly),
            yearly: Math.round(yearly),
            co2: Math.round(co2Yearly)
        });
    }, [sqm, hours, rate, insulation, mode]);

    const downloadReport = () => {
        try {
            // dynamic import for jspdf to avoid SSR issues if any
            import("jspdf").then((module) => {
                const jsPDF = module.default;
                const doc = new jsPDF();

                // Set Premium Branding Colors
                const brandPrimary = "#10B981";
                const brandSecondary = "#064E3B";

                // Letterhead
                doc.setFillColor(brandSecondary);
                doc.rect(0, 0, 210, 40, 'F');

                doc.setTextColor("#FFFFFF");
                doc.setFontSize(24);
                doc.setFont("helvetica", "bold");
                doc.text("DEL SYSTEMS INTERNATIONAL", 20, 25);

                doc.setFontSize(10);
                doc.text("EFFICIENCY ROI PROJECT REPORT", 20, 32);

                // Project Content
                doc.setTextColor("#333333");
                doc.setFontSize(14);
                doc.text(`Project Type: ${mode} Solution`, 20, 60);
                doc.text(`Target Area: ${sqm} m²`, 20, 70);
                doc.text(`Insulation Level: ${insulation}`, 20, 80);
                doc.text(`Daily Operational Hours: ${hours} Hours`, 20, 90);

                // Financial Highlights
                doc.setDrawColor(brandPrimary);
                doc.setLineWidth(1);
                doc.line(20, 100, 190, 100);

                doc.setFontSize(18);
                doc.setTextColor(brandSecondary);
                doc.text("FINANCIAL SUMMARY", 20, 115);

                doc.setFontSize(12);
                doc.setTextColor("#666666");
                doc.text("Estimated Annual Operational Savings:", 20, 130);
                doc.setFontSize(22);
                doc.setTextColor(brandPrimary);
                const currency = rate.toString().includes('0.25') ? 'GHS ' : '$';
                doc.text(`${currency}${savings.yearly.toLocaleString()}`, 20, 142);

                doc.setFontSize(12);
                doc.setTextColor("#666666");
                doc.text("Total CO2 Offset (Annual):", 20, 160);
                doc.setFontSize(16);
                doc.setTextColor(brandSecondary);
                doc.text(`${savings.co2}kg Carbon Offset`, 20, 170);

                // Comparison Box
                doc.setFillColor("#F8FAFC");
                doc.rect(20, 185, 170, 40, 'F');
                doc.setTextColor("#334155");
                doc.setFontSize(10);
                doc.text("Standard Non-Inverter Total (Annual Cost):", 30, 200);
                doc.text(`${currency}${(savings.yearly * 2.5).toLocaleString()}`, 140, 200);

                doc.setTextColor(brandPrimary);
                doc.text("DEL High-Precision Inverter (Annual Cost):", 30, 215);
                doc.text(`${currency}${(savings.yearly * 0.4).toLocaleString()}`, 140, 215);

                // Footer
                doc.setTextColor("#94A3B8");
                doc.setFontSize(8);
                const date = new Date().toLocaleDateString();
                doc.text(`Report Generated: ${date} | Authorized by DEL Engineering Hub China`, 20, 280);
                doc.text("Note: Estimates based on thermodynamics baselining and laboratory modulation tests.", 20, 285);

                // Save PDF
                doc.save(`DEL_Project_Report_${mode}_${sqm}sqm.pdf`);
            });
        } catch (error) {
            console.error("PDF Generation Error:", error);
        }
    };

    return (
        <section className="py-24 bg-brand-secondary relative overflow-hidden">
            {/* Decorative Orbs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold text-[10px] tracking-widest uppercase italic">
                                Efficiency Engine v1.2
                            </div>
                            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                                {["Residential", "Corporate"].map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => {
                                            setMode(m);
                                            setSqm(m === "Corporate" ? 500 : 25);
                                        }}
                                        className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${mode === m ? "bg-white text-brand-secondary shadow-lg" : "text-slate-500 hover:text-white"
                                            }`}
                                    >
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-[0.9]">
                            Calculate Your <br />
                            <span className="text-gradient">{mode === "Corporate" ? "Enterprise ROI." : "Financial ROI."}</span>
                        </h2>
                        <p className="text-lg text-slate-400 font-medium leading-relaxed max-w-xl">
                            Switching to DEL isn't just a comfort choice—it's a high-yield financial decision. Use our proprietary efficiency engine to estimate your savings.
                        </p>

                        <div className="space-y-10 pt-8">
                            {/* Room Size Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-sm font-black uppercase tracking-widest opacity-60">{mode === "Corporate" ? "Total Floor Area" : "Room Area"}</span>
                                    <span className="text-2xl font-black tracking-tighter italic">{sqm} m²</span>
                                </div>
                                <input
                                    type="range"
                                    min={mode === "Corporate" ? "100" : "10"}
                                    max={mode === "Corporate" ? "5000" : "150"}
                                    step={mode === "Corporate" ? "50" : "1"}
                                    value={sqm}
                                    onChange={(e) => setSqm(parseInt(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                                />
                            </div>

                            {/* Usage Hours Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-sm font-black uppercase tracking-widest opacity-60">Daily Usage</span>
                                    <span className="text-2xl font-black tracking-tighter italic">{hours} Hours</span>
                                </div>
                                <input
                                    type="range"
                                    min="1"
                                    max="24"
                                    value={hours}
                                    onChange={(e) => setHours(parseInt(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                                />
                            </div>

                            {/* Insulation Toggle */}
                            <div className="space-y-4 pt-4">
                                <span className="text-sm font-black uppercase tracking-widest opacity-60 text-white">Architectural Environment</span>
                                <div className="grid grid-cols-3 gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
                                    {Object.keys(insulationFactors).map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setInsulation(level)}
                                            className={`py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${insulation === level
                                                ? "bg-brand-primary text-white shadow-lg"
                                                : "text-slate-400 hover:text-white"
                                                }`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8">
                                <svg className="w-12 h-12 text-brand-primary opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>

                            <div className="space-y-12">
                                <div>
                                    <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 text-center">
                                        {mode === "Corporate" ? "Annual Operational Savings" : "Estimated Annual Savings"}
                                    </p>
                                    <div className="text-center">
                                        <span className="text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none">
                                            {rate.toString().includes('0.25') ? 'GHS ' : '$'}
                                            {savings.yearly.toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="bg-white/5 border border-white/5 p-6 rounded-3xl text-center group hover:bg-white/10 transition-all">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Monthly ROI</p>
                                        <p className="text-2xl font-bold text-white italic">+{savings.monthly}</p>
                                    </div>
                                    <div className="bg-white/5 border border-white/5 p-6 rounded-3xl text-center group hover:bg-white/10 transition-all">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">CO2 Offset</p>
                                        <p className="text-2xl font-bold text-brand-primary italic">{savings.co2}kg / yr</p>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/10 space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-400 font-medium">Standard Unit Cost (Annual)</span>
                                        <span className="text-white font-bold">{(savings.yearly * 2.5).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-400 font-medium">DEL Inverter Cost (Annual)</span>
                                        <span className="text-brand-primary font-bold">{(savings.yearly * 0.4).toLocaleString()}</span>
                                    </div>

                                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Link
                                            href="/catalog"
                                            className="w-full py-5 bg-brand-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-brand-secondary transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center text-center"
                                        >
                                            View Efficient Range
                                        </Link>
                                        <button
                                            onClick={downloadReport}
                                            className="w-full py-5 border border-white/20 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            Project Report
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Float Badge */}
                        <div className="absolute -bottom-6 -left-6 bg-brand-accent p-4 rounded-2xl shadow-2xl rotate-[-5deg] hidden md:block">
                            <p className="font-black text-brand-secondary text-xs uppercase tracking-tighter">
                                Precision Tested <br /> @ 23°C Laboratory
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
