import React, { useState, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { Link } from 'react-router-dom';
import { Send, MapPin, Info } from 'lucide-react';

export default function Contact() {
    const { user, api } = useContext(AuthContext);
    const [form, setForm] = useState({ name: user?.username || '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', msg: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', msg: '' });
        try {
            const res = await api.post('/support.php?action=submit', { message: `[İletişim Formu] ${form.name} (${form.email}): ${form.message}` });
            if (res.data.success) {
                setStatus({ type: 'success', msg: 'Mesajınız başarıyla alındı. En kısa sürede yanıt vereceğiz.' });
                setForm({ name: user?.username || '', email: '', message: '' });
            } else {
                setStatus({ type: 'error', msg: res.data.message });
            }
        } catch {
            setStatus({ type: 'error', msg: 'Bir hata oluştu. Lütfen tekrar deneyin.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F2F0E9] font-['Outfit']">
            {/* Header */}
            <div className="bg-[#1A1A1A] pt-40 pb-24 px-6 md:px-24">
                <p className="font-['IBM_Plex_Mono'] text-xs uppercase tracking-[0.3em] text-[#CC5833] mb-4">Bize Ulaşın</p>
                <h1 className="text-5xl md:text-7xl font-bold font-['Plus_Jakarta_Sans'] text-white tracking-tighter mb-6">İletişim</h1>
                <p className="text-xl text-white/50 font-['Cormorant_Garamond'] italic max-w-2xl">
                    Ansiklopediyle ilgili sorularınız, önerileriniz veya içerik katkılarınız için bize yazın.
                </p>
            </div>

            {/* Disclaimer */}
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-12">
                <div className="flex items-start gap-4 p-6 bg-[#2E4036]/10 border border-[#2E4036]/20 rounded-2xl mb-12">
                    <Info className="w-6 h-6 text-[#2E4036] flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold text-[#2E4036] mb-1">Bu platform satış yapmaz</p>
                        <p className="text-sm text-[#2E4036]/70">Ürün siparişi, fiyat bilgisi veya ticari taleplere yanıt verilmez. Sadece ansiklopedi içeriği ve platform hakkında iletişim kurabilirsiniz.</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-16">
                    {/* Info */}
                    <div className="flex flex-col gap-8">
                        <div className="p-8 bg-white rounded-[2rem] border border-[#1A1A1A]/10 shadow-sm">
                            <MapPin className="w-8 h-8 text-[#CC5833] mb-4" />
                            <h3 className="font-bold text-xl mb-2">Platform Bilgileri</h3>
                            <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">
                                Halil Peynircilik Ansiklopedisi<br />
                                Bağımsız Çevrimiçi Bilgi Platformu<br />
                                Türkiye merkezli, küresel kapsamlı<br />
                                <br />
                                <span className="text-xs text-[#1A1A1A]/40">Peynir bilgisini herkes için erişilebilir kılmak amacıyla kurulmuştur.</span>
                            </p>
                        </div>
                        <div className="p-8 bg-[#1A1A1A] rounded-[2rem] text-white">
                            <h3 className="font-bold text-xl mb-3">Katkıda Bulunun</h3>
                            <p className="text-white/50 text-sm mb-6">Yeni peynir eklemek veya mevcut bilgileri düzenlemek için bir hesap oluşturun.</p>
                            <Link to="/auth" className="inline-block bg-[#CC5833] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#b34a2a] transition-colors">
                                Üye Ol
                            </Link>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-[#1A1A1A]/5">
                        <h2 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] mb-8">Mesaj Gönder</h2>

                        {status.msg && (
                            <div className={`p-5 mb-8 rounded-2xl text-sm font-medium border ${status.type === 'success' ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
                                {status.msg}
                                {status.type === 'error' && !user && <Link to="/auth" className="ml-2 underline font-bold">Giriş Yap</Link>}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div>
                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Ad</label>
                                <input required placeholder="Adınız" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                    className="w-full bg-[#F2F0E9] rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/40 focus:bg-white outline-none transition-all" />
                            </div>
                            <div>
                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">E-posta</label>
                                <input required type="email" placeholder="eposta@ornek.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                                    className="w-full bg-[#F2F0E9] rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/40 focus:bg-white outline-none transition-all" />
                            </div>
                            <div>
                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Mesajınız</label>
                                <textarea required rows="6" placeholder="Mesajınızı buraya yazın..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                                    className="w-full bg-[#F2F0E9] rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/40 focus:bg-white outline-none transition-all resize-none"></textarea>
                            </div>
                            <button type="submit" disabled={loading}
                                className="bg-[#1A1A1A] text-white rounded-2xl py-5 font-bold text-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50">
                                {loading ? 'Gönderiliyor...' : <><Send className="w-5 h-5" /> Gönder</>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
