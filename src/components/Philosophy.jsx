import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to('.bg-parallax', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: 100,
                ease: "none"
            });
            gsap.from('.phil-line', {
                scrollTrigger: { trigger: containerRef.current, start: "top 60%" },
                y: 30, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power3.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="felsefe" ref={containerRef} className="relative w-full min-h-[80vh] bg-[#1A1A1A] text-[#F2F0E9] flex items-center overflow-hidden py-32">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1452195100486-9cc805987862?q=80&w=2938&auto=format&fit=crop"
                    alt="Peynir Mahzeni"
                    className="bg-parallax w-full h-[120%] object-cover opacity-15"
                />
                <div className="absolute inset-0 bg-[#1A1A1A]/80 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-16 w-full flex flex-col gap-12">
                <div className="phil-line text-[#F2F0E9]/60 font-['Plus_Jakarta_Sans'] text-lg md:text-3xl max-w-2xl tracking-tight leading-snug">
                    Pek çok içerik platformu şuna odaklanır: trafik, reklam ve sayfa görüntülemesi.
                </div>
                <div className="phil-line font-['Cormorant_Garamond'] italic text-4xl md:text-7xl leading-tight max-w-4xl">
                    Bizim odağımız: <span className="text-[#CC5833] not-italic font-['Plus_Jakarta_Sans'] font-bold block mt-2 tracking-tighter">bilgiyi korumak ve aktarmak.</span>
                </div>
                <div className="phil-line font-['IBM_Plex_Mono'] text-sm tracking-widest uppercase text-[#F2F0E9]/30">
                    Bu platform satış yapmaz • Bir ansiklopedidir • Kültürel mirası korur
                </div>
            </div>
        </section>
    );
}
