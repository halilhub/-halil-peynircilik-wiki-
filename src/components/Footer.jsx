import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-[#1A1A1A] text-[#F2F0E9] rounded-t-[4rem] px-8 md:px-16 pt-24 pb-12 mt-12 w-full">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="md:col-span-2">
                    <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-3xl mb-4 tracking-tight">Halil Peynircilik</h2>
                    <p className="font-['IBM_Plex_Mono'] text-sm text-[#F2F0E9]/50 max-w-sm leading-relaxed">
                        Peynir kültürünü, tarihini ve çeşitliliğini belgelemeye adanmış açık bir ansiklopedi platformu. Bu site satış yapmaz.
                    </p>
                </div>

                <div>
                    <h4 className="font-['Outfit'] font-semibold mb-6 text-[#CC5833] uppercase tracking-widest text-xs">Platform</h4>
                    <ul className="flex flex-col gap-4 font-['IBM_Plex_Mono'] text-sm text-[#F2F0E9]/60">
                        <li><Link to="/" className="hover:text-[#CC5833] transition-colors flex items-center gap-2">🏠 Ana Sayfa</Link></li>
                        <li><Link to="/encyclopedia" className="hover:text-[#CC5833] transition-colors flex items-center gap-2">📖 Ansiklopedi</Link></li>
                        <li><Link to="/about" className="hover:text-[#CC5833] transition-colors flex items-center gap-2">ℹ️ Hakkımızda</Link></li>
                        <li><Link to="/contact" className="hover:text-[#CC5833] transition-colors flex items-center gap-2">✉️ İletişim</Link></li>
                        <li><Link to="/#felsefe" className="hover:text-[#CC5833] transition-colors flex items-center gap-2">🌿 Felsefemiz</Link></li>
                        <li><Link to="/help" className="hover:text-[#CC5833] transition-colors flex items-center gap-2">🆘 Yardım</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-['Outfit'] font-semibold mb-6 text-[#CC5833] uppercase tracking-widest text-xs">Yasal</h4>
                    <ul className="flex flex-col gap-4 font-['IBM_Plex_Mono'] text-sm text-[#F2F0E9]/60">
                        <li><Link to="/gizlilik" className="hover:text-[#CC5833] transition-colors">🔒 Gizlilik Politikası</Link></li>
                        <li><Link to="/kullanim-kosullari" className="hover:text-[#CC5833] transition-colors">📋 Kullanım Koşulları</Link></li>
                        <li><Link to="/kvkk" className="hover:text-[#CC5833] transition-colors">🛡️ KVKK Aydınlatma</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-6xl mx-auto pt-8 border-t border-[#F2F0E9]/10 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="font-['IBM_Plex_Mono'] text-xs text-[#F2F0E9]/30">
                    © {new Date().getFullYear()} Halil Peynircilik Ansiklopedisi. Tüm hakları saklıdır.
                </div>
                <div className="flex items-center gap-2 font-['IBM_Plex_Mono'] text-xs text-[#F2F0E9]/50 bg-[#F2F0E9]/5 px-4 py-2 rounded-full border border-[#F2F0E9]/10">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Ansiklopedi Aktif — Satış Yapılmaz
                </div>
            </div>
        </footer>
    );
}
