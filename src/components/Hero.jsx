import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

export default function Hero() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.hero-el',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-[100dvh] flex flex-col justify-end pb-20 md:pb-32 px-6 md:px-16 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=2787&auto=format&fit=crop"
                    alt="Peynir Ansiklopedisi"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/70 to-[#1A1A1A]/10"></div>
            </div>

            <div className="relative z-10 max-w-5xl">
                <p className="hero-el font-['IBM_Plex_Mono'] text-xs uppercase tracking-[0.3em] text-[#CC5833] mb-6">
                    Halil Peynircilik — Arşiv ve Bilgi Merkezi
                </p>
                <h1 className="flex flex-col gap-2 mb-8">
                    <span className="hero-el font-['Plus_Jakarta_Sans'] font-bold text-3xl md:text-6xl text-white tracking-tight">
                        Peynir bilgisi is the
                    </span>
                    <span className="hero-el font-['Cormorant_Garamond'] italic text-7xl md:text-[9rem] leading-none text-[#CC5833]">
                        Miras.
                    </span>
                </h1>
                <p className="hero-el text-white/70 font-['Outfit'] text-lg md:text-xl max-w-xl leading-relaxed mb-10">
                    Yöresel ve tarihi peynirlerin kültürel, tarihsel ve ansiklopedik bilgisini keşfedin. Bu platform satış yapmaz — mirası korur.
                </p>
                <div className="hero-el flex flex-col sm:flex-row gap-4">
                    <Link to="/encyclopedia" className="inline-flex items-center justify-center gap-3 bg-[#CC5833] text-white px-8 py-4 rounded-full font-['Outfit'] font-bold text-lg hover:bg-[#b34a2a] hover:-translate-y-1 transition-all shadow-xl">
                        📖 Ansiklopediyi Aç
                    </Link>
                    <Link to="/about" className="inline-flex items-center justify-center gap-3 border border-white/30 text-white px-8 py-4 rounded-full font-['Outfit'] font-semibold text-lg hover:bg-white/10 transition-all">
                        Hakkımızda
                    </Link>
                </div>
            </div>
        </section>
    );
}
