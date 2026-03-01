import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 1. Rotating Cheese Archive Cards
const ShufflerCard = () => {
    const [cards, setCards] = useState([
        "🧀 A++ Ezine Beyaz",
        "🏔️ Eski Kars Kaşarı",
        "🌿 Erzincan Tulumu",
        "🍶 İtalyan Burrata"
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newArr = [...prev];
                const last = newArr.pop();
                newArr.unshift(last);
                return newArr;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-[#F2F0E9] rounded-[3rem] p-10 border border-[#1A1A1A]/10 shadow-sm relative h-[380px] overflow-hidden">
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#1A1A1A] mb-1 tracking-tight">Seçkin Arşiv</h3>
            <p className="font-['IBM_Plex_Mono'] text-xs uppercase tracking-widest text-[#1A1A1A]/40 mb-10">Belgelenen Peynirler</p>
            <div className="relative w-full h-full">
                {cards.map((text, i) => (
                    <div
                        key={text}
                        className="absolute w-full bg-white rounded-[2rem] p-8 shadow-xl border border-[#1A1A1A]/5 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                        style={{ top: `${i * 20}px`, scale: 1 - i * 0.08, opacity: 1 - i * 0.25, zIndex: 4 - i }}
                    >
                        <span className="font-['Cormorant_Garamond'] italic text-2xl text-[#1A1A1A] text-center font-bold">{text}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// 2. Encyclopedia Data Feed
const DataFeedCard = () => {
    const [text, setText] = useState('');
    const fullText = "Peynir, insanlığın en eski bilgeliğini taşır. Fermentasyon, coğrafya, iklim... Her dilim, nesillerden gelen sessiz bir anlatıdır. Bu ansiklopedi o anlatıyı korur.";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < fullText.length) {
                setText(fullText.slice(0, index + 1));
                index++;
            } else {
                index = 0;
            }
        }, 80);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-[#1A1A1A] rounded-[3rem] p-10 shadow-2xl h-[380px] flex flex-col border border-white/5">
            <div className="flex justify-between items-center mb-8">
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-white">Bilgi Aktarımı</h3>
                <span className="flex items-center gap-2 font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-widest text-[#CC5833]">
                    <span className="w-2 h-2 rounded-full bg-[#CC5833] animate-pulse"></span>
                    Arşiv
                </span>
            </div>
            <div className="flex-1 bg-white/5 p-8 rounded-[2rem] font-['IBM_Plex_Mono'] text-sm text-white/70 leading-relaxed border border-white/10">
                {text}<span className="inline-block w-2 h-4 bg-[#CC5833] animate-pulse ml-1">&nbsp;</span>
            </div>
        </div>
    );
};

export default function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.feature-card', {
                scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
                y: 60, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power4.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="feature-card"><ShufflerCard /></div>
                <div className="feature-card"><DataFeedCard /></div>
            </div>
        </section>
    );
}
