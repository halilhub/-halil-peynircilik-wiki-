import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const protocols = [
    {
        step: "01",
        title: "Doğal Süt Seçimi",
        desc: "Üretimin kalbi, Kaz Dağları'nın eteklerinde, endemik bitkilerle beslenen hayvanların taptaze, katkısız sütüyle atar. Sütü sadece kaynaktan, en saf haliyle toplarız.",
        image: "https://images.unsplash.com/photo-1528491032338-765799738c8c?auto=format&fit=crop&q=80&w=1200"
    },
    {
        step: "02",
        title: "Geleneksel Mayalama",
        desc: "Asırlık şirden maya ve peynir altı suyu yöntemini kullanarak, endüstriyel hıza değil, doğanın kendi ritmine güveniyoruz. Her parça sabırla bekletilir.",
        image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&q=80&w=1200"
    },
    {
        step: "03",
        title: "Karakterli Olgunlaştırma",
        desc: "İdeal nem ve ısı dengesine sahip özel mahzenlerimizde, peynirlerimiz aylar süren bir yolculuğa çıkar. Karakterini, bu zamansız bekleyişten alır.",
        image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&q=80&w=1200"
    }
];

export default function Protocol() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            cards.forEach((card, index) => {
                if (index === cards.length - 1) return;

                gsap.to(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                        pin: true,
                        pinSpacing: false,
                    },
                    scale: 0.95,
                    opacity: 0.6,
                    ease: "none"
                });
            });

            // Text reveal
            gsap.utils.toArray('.protocol-text').forEach(text => {
                gsap.from(text, {
                    scrollTrigger: {
                        trigger: text,
                        start: "top 80%",
                    },
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out"
                });
            });

        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} className="bg-[#F2F0E9] relative">
            {protocols.map((p, i) => (
                <section
                    key={i}
                    className="protocol-card min-h-screen w-full flex items-center justify-center p-6 md:p-12 lg:p-24 bg-[#F2F0E9] relative z-[10]"
                    style={{ zIndex: protocols.length - i }}
                >
                    <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                        {/* Visual Side */}
                        <div className="h-[40vh] lg:h-[70vh] rounded-[3rem] bg-[#1A1A1A] relative overflow-hidden shadow-2xl group border border-[#1A1A1A]/10">
                            <img
                                src={p.image}
                                alt={p.title}
                                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-[2s] ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 via-transparent to-transparent"></div>
                            <div className="absolute bottom-10 left-10">
                                <span className="font-['IBM_Plex_Mono'] text-white/40 text-xs uppercase tracking-widest font-bold">Aşama {p.step}</span>
                            </div>
                        </div>

                        {/* Text Side */}
                        <div className="protocol-text flex flex-col gap-8">
                            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-5xl md:text-7xl text-[#1A1A1A] leading-[1.1] tracking-tighter">
                                {p.title}
                            </h2>
                            <p className="font-['Cormorant_Garamond'] italic text-2xl md:text-3xl text-[#1A1A1A]/80 leading-relaxed max-w-xl">
                                {p.desc}
                            </p>
                            <div className="w-20 h-1 bg-[#CC5833] rounded-full"></div>
                        </div>

                    </div>
                </section>
            ))}
        </div>
    );
}
