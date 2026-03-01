import React, { useState, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { Link } from 'react-router-dom';
import { MessageSquare, ShieldAlert, Send, Heart } from 'lucide-react';

const Help = () => {
    const { user, api } = useContext(AuthContext);
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState({ type: '', msg: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            setStatus({ type: 'error', msg: 'Mesaj göndermek için lütfen önce giriş yapın.' });
            return;
        }

        setLoading(true);
        setStatus({ type: '', msg: '' });

        try {
            const res = await api.post('/support.php?action=submit', { message });
            if (res.data.success) {
                setStatus({ type: 'success', msg: 'Mesajınız başarıyla iletildi. Talebinizi Admin paneli üzerinden takip edeceğiz.' });
                setMessage('');
            } else {
                setStatus({ type: 'error', msg: res.data.message });
            }
        } catch (error) {
            setStatus({ type: 'error', msg: 'Bir hata oluştu. Lütfen tekrar deneyin.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F2F0E9] pt-40 pb-24 px-6 md:px-12 lg:px-24 font-['Outfit']">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-bold font-['Plus_Jakarta_Sans'] text-[#1A1A1A] mb-6 tracking-tight">Yardım Merkezi</h1>
                    <p className="text-xl md:text-2xl text-[#1A1A1A]/60 font-['Cormorant_Garamond'] italic max-w-2xl mx-auto leading-relaxed">
                        Peynir mirasını korurken karşılaştığınız sorunları veya iyileştirme önerilerinizi bize iletin.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">

                    {/* Info Side */}
                    <div className="flex flex-col gap-8 col-span-1">
                        <div className="p-8 bg-white rounded-[2rem] border border-[#1A1A1A]/10 shadow-sm">
                            <ShieldAlert className="w-10 h-10 text-[#CC5833] mb-4" />
                            <h3 className="font-bold text-lg mb-2">Hızlı Destek</h3>
                            <p className="text-sm text-[#1A1A1A]/60">Hatalı içerik veya sistem sorunlarını anında bildirin.</p>
                        </div>

                        <div className="p-8 bg-[#1A1A1A] rounded-[2rem] text-white">
                            <Heart className="w-10 h-10 text-[#CC5833] mb-4" />
                            <h3 className="font-bold text-lg mb-2">Topluluk Gücü</h3>
                            <p className="text-sm text-white/50">Biz bir aileyiz. Her geri bildirim mirası korumak için bir adımdır.</p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="col-span-1 md:col-span-2 bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl border border-[#1A1A1A]/5">
                        <h2 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] mb-8">Bize Yazın</h2>

                        {status.msg && (
                            <div className={`p-5 mb-8 rounded-2xl text-sm font-medium border animate-in fade-in duration-300 ${status.type === 'success' ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
                                {status.msg}
                                {status.type === 'error' && !user && <Link to="/auth" className="ml-2 underline font-bold">Giriş Yap</Link>}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <div>
                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Konu / Mesajınız</label>
                                <textarea
                                    required
                                    rows="8"
                                    placeholder="Şikayetiniz, öneriniz veya sorunuz nedir?"
                                    className="w-full bg-[#F2F0E9] border-none rounded-2xl px-6 py-5 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50 focus:bg-white transition-all text-lg placeholder-[#1A1A1A]/30 resize-none"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-[#1A1A1A] text-white rounded-2xl py-5 font-bold text-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {loading ? 'Gönderiliyor...' : <><Send className="w-5 h-5" /> Mesajı Gönder</>}
                            </button>

                            {!user && (
                                <p className="text-center text-sm text-[#1A1A1A]/40 mt-4">
                                    * Mesaj göndermek için bir ansiklopedi hesabına ihtiyacınız vardır.
                                </p>
                            )}
                        </form>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Help;
