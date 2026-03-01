import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, BookOpen, Quote, Info, Utensils, Globe, Fingerprint } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CheeseDetail = () => {
    const { id } = useParams();
    const { api } = useContext(AuthContext);
    const [cheese, setCheese] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await api.get(`/encyclopedia.php?action=detail&id=${id}`);
                if (res.data.success) {
                    setCheese(res.data.data);
                }
            } catch (error) {
                console.error("Failed to load details", error);
                setCheese(null);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id, api]);

    useEffect(() => {
        if (!loading && cheese) {
            window.scrollTo(0, 0);
            let ctx = gsap.context(() => {
                gsap.from('.reveal-text', {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out'
                });
            });
            return () => ctx.revert();
        }
    }, [loading, cheese]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F2F0E9] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-[#CC5833]/30 border-t-[#CC5833] rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!cheese) {
        return (
            <div className="min-h-screen bg-[#F2F0E9] flex items-center justify-center text-2xl font-['Cormorant_Garamond']">
                Bu bilgi maddesi bulunamadı.
            </div>
        );
    }

    const defaultImg = "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&q=80&w=2000";

    return (
        <div className="bg-[#F2F0E9] text-[#1A1A1A] min-h-screen font-['Outfit'] selection:bg-[#CC5833] selection:text-white">

            {/* Split Layout Container */}
            <div className="flex flex-col lg:flex-row min-h-screen">

                {/* Left Side: Sticky Image */}
                <div className="w-full lg:w-[45%] h-[50vh] lg:h-screen lg:sticky lg:top-0 overflow-hidden bg-[#1A1A1A]">
                    <div className="relative w-full h-full">
                        <img
                            src={cheese.image_url || defaultImg}
                            alt={cheese.name}
                            className="w-full h-full object-cover opacity-90 transition-transform duration-[3s] hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>

                        {/* Decorative Badge on Image */}
                        <div className="absolute bottom-10 left-10 z-20">
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 rounded-3xl flex items-center gap-4">
                                <span className="w-3 h-3 rounded-full bg-[#CC5833] animate-pulse"></span>
                                <span className="text-white text-xs font-bold font-['IBM_Plex_Mono'] uppercase tracking-[0.2em]">Orijinal Kayıt</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Scrollable Content */}
                <div className="w-full lg:w-[55%] pb-24 pt-12 lg:pt-24 px-8 md:px-16 lg:px-24">

                    {/* Minimal Nav */}
                    <div className="mb-16 reveal-text">
                        <Link to="/encyclopedia" className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[#1A1A1A]/40 hover:text-[#CC5833] transition-colors">
                            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Geri Dön
                        </Link>
                    </div>

                    {/* Intro Section */}
                    <section className="mb-20">
                        <div className="flex flex-wrap gap-3 mb-8 reveal-text">
                            <span className="px-5 py-2 rounded-full border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <Globe className="w-3 h-3 text-[#CC5833]" /> {cheese.region || 'Genel'}
                            </span>
                            <span className="px-5 py-2 rounded-full border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <Fingerprint className="w-3 h-3 text-[#CC5833]" /> {cheese.milk_type || 'Koyun'} Sütü
                            </span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black font-['Plus_Jakarta_Sans'] tracking-tight leading-[0.85] mb-8 reveal-text">
                            {cheese.name}
                        </h1>

                        <div className="reveal-text">
                            <p className="text-2xl md:text-3xl font-['Cormorant_Garamond'] italic text-[#1A1A1A]/70 leading-snug mb-16 relative pl-12">
                                <Quote className="absolute top-0 left-0 w-8 h-8 text-[#CC5833]/20" />
                                {cheese.short_desc}
                            </p>
                        </div>
                    </section>

                    {/* Detailed Body Section */}
                    <section className="space-y-24 reveal-text">

                        {/* 1. History (The Long Text) */}
                        <div>
                            <div className="flex items-center gap-4 mb-10">
                                <BookOpen className="w-6 h-6 text-[#CC5833]" />
                                <h2 className="text-sm font-bold tracking-[0.3em] uppercase opacity-40">Tarihsel Köken ve Miras</h2>
                            </div>
                            <div className="prose prose-xl font-['Plus_Jakarta_Sans'] text-xl leading-relaxed text-[#1A1A1A]/90 space-y-8 text-justify">
                                {cheese.history?.split('\n').map((para, i) => (
                                    <p key={i}>{para}</p>
                                )) || 'Bilgi henüz işlenmemiştir.'}
                            </div>
                        </div>

                        {/* 2. Tasting & Pairing (Side by Side in Content) */}
                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="bg-white rounded-[2.5rem] p-10 border border-[#1A1A1A]/5 shadow-sm">
                                <div className="flex items-center gap-3 mb-6 text-[#CC5833]">
                                    <Info className="w-5 h-5" />
                                    <h3 className="text-xs font-bold uppercase tracking-widest">Tadım Profili</h3>
                                </div>
                                <p className="text-lg leading-relaxed text-[#1A1A1A]/70">
                                    {cheese.tasting_notes || 'Henüz not girilmedi.'}
                                </p>
                            </div>

                            <div className="bg-[#1A1A1A] rounded-[2.5rem] p-10 shadow-2xl text-white">
                                <div className="flex items-center gap-3 mb-6 text-[#CC5833]">
                                    <Utensils className="w-5 h-5" />
                                    <h3 className="text-xs font-bold uppercase tracking-widest">Eşleşme Önerisi</h3>
                                </div>
                                <p className="text-lg leading-relaxed text-white/70">
                                    {cheese.pair_with || 'Öneriler yakında eklenecek.'}
                                </p>
                            </div>
                        </div>

                        {/* 3. Record Metadata */}
                        <div className="pt-24 border-t border-[#1A1A1A]/10 flex flex-col md:flex-row justify-between gap-12">
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/30">Kayıt No</span>
                                <span className="font-['IBM_Plex_Mono'] text-xl">#{String(cheese.id).padStart(5, '0')}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/30">Ansiklopedi Kurumu</span>
                                <span className="font-['Plus_Jakarta_Sans'] font-semibold">Halil Peynircilik Digital Archive</span>
                            </div>
                            <div className="flex flex-col gap-3">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/30">Katkı Sağlayan</span>
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#CC5833]/40 shadow-xl shadow-[#CC5833]/10 bg-white/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        {cheese.added_by_pic ? (
                                            <img src={cheese.added_by_pic} alt={cheese.added_by} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-[#CC5833] font-bold text-lg">
                                                {cheese.added_by?.charAt(0).toUpperCase() || 'S'}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[#CC5833] font-black text-lg">@{cheese.added_by || 'Sistem'}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/30">Ansiklopedi Yazarı</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </section>
                </div>

            </div>

            {/* Custom Background Aesthetic Elements */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] grayscale -z-10 bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]"></div>
        </div>
    );
};

export default CheeseDetail;
