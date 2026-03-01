import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../AuthContext';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Search, ChevronRight, BookOpen } from 'lucide-react';

const Encyclopedia = () => {
    const { api } = useContext(AuthContext);
    const [cheeses, setCheeses] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const fetchCheeses = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/encyclopedia.php?action=list&q=${searchTerm}`);
                if (res.data.success) {
                    setCheeses(res.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch encyclopedia", error);
            } finally {
                setLoading(false);
            }
        };

        const delayDebounceFn = setTimeout(() => {
            fetchCheeses();
        }, 300); // 300ms debounce for typing

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, api]);

    useEffect(() => {
        if (!loading && cheeses.length > 0) {
            let ctx = gsap.context(() => {
                gsap.fromTo(
                    cardsRef.current,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.05,
                        ease: "power3.out",
                    }
                );
            }, containerRef);
            return () => ctx.revert();
        }
    }, [loading, cheeses]);

    return (
        <div className="min-h-screen bg-[#F2F0E9] pt-32 pb-24 px-6 md:px-12 lg:px-24" ref={containerRef}>

            {/* Header & Search */}
            <div className="max-w-4xl mx-auto mb-16 text-center">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#1A1A1A] mb-6 font-['Plus_Jakarta_Sans']">
                    Peynir Ansiklopedisi
                </h1>
                <p className="text-xl md:text-2xl text-[#1A1A1A]/70 font-['Cormorant_Garamond'] italic mb-10">
                    Dünyanın peynir mirasını keşfedin. Bilgi edinin, öğrenin.
                </p>

                <div className="relative max-w-2xl mx-auto group">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                        <Search className="h-6 w-6 text-[#1A1A1A]/40 group-focus-within:text-[#CC5833] transition-colors" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-16 pr-6 py-5 rounded-[2rem] border border-[#1A1A1A]/10 bg-white/50 backdrop-blur-sm text-lg text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:ring-2 focus:ring-[#CC5833]/50 focus:bg-white transition-all shadow-sm hover:shadow-md"
                        placeholder="Peynir veya yöre arayın (Örn: Ezine, İtalya)..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="w-12 h-12 border-4 border-[#CC5833]/30 border-t-[#CC5833] rounded-full animate-spin"></div>
                </div>
            ) : cheeses.length === 0 ? (
                <div className="text-center py-20 text-[#1A1A1A]/60 font-['IBM_Plex_Mono']">
                    Sonuç bulunamadı. Lütfen farklı bir arama yapın.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {cheeses.map((cheese, index) => (
                        <Link
                            to={`/encyclopedia/${cheese.id}`}
                            key={cheese.id}
                            ref={(el) => (cardsRef.current[index] = el)}
                            className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-[#1A1A1A]/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="h-48 bg-[#1A1A1A]/5 relative overflow-hidden flex-shrink-0">
                                <img
                                    src={cheese.image_url || 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&q=80&w=1000'}
                                    alt={cheese.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-semibold text-[#1A1A1A] font-['IBM_Plex_Mono']">
                                    <BookOpen className="w-3.5 h-3.5" /> Ansiklopedi
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-3 mb-4 text-[#CC5833] text-sm font-semibold tracking-widest uppercase font-['Outfit']">
                                    <span>{cheese.region || 'Bilinmiyor'}</span>
                                    {cheese.milk_type && (
                                        <>
                                            <span className="w-1 h-1 rounded-full bg-current opacity-50"></span>
                                            <span>1 MADDE</span>
                                        </>
                                    )}
                                </div>

                                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3 font-['Plus_Jakarta_Sans'] group-hover:text-[#CC5833] transition-colors">
                                    {cheese.name}
                                </h3>

                                <p className="text-[#1A1A1A]/70 mb-8 font-['Outfit'] leading-relaxed line-clamp-2 flex-grow">
                                    {cheese.short_desc}
                                </p>

                                <div className="mt-auto flex items-center justify-between pt-6 border-t border-[#1A1A1A]/5">
                                    <span className="text-sm font-medium text-[#1A1A1A]/50 group-hover:text-[#1A1A1A] transition-colors">
                                        Okumaya Başla
                                    </span>
                                    <div className="w-8 h-8 rounded-full bg-[#1A1A1A]/5 flex items-center justify-center group-hover:bg-[#CC5833] group-hover:text-white transition-colors">
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Encyclopedia;
