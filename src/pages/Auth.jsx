import React, { useState, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { login, register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (isLogin) {
            const res = await login(formData.email, formData.password);
            if (res.success) {
                navigate('/dashboard');
            } else {
                setError(res.message);
            }
        } else {
            const res = await register(formData.username, formData.email, formData.password);
            if (res.success) {
                setSuccess(res.message);
                setIsLogin(true);
                setFormData({ username: '', email: '', password: '' });
            } else {
                setError(res.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center p-6 text-[#F2F0E9] font-['Outfit']">
            <div className="w-full max-w-md bg-[#2A2A2A] rounded-[2rem] p-10 border border-white/5 shadow-2xl relative overflow-hidden">
                {/* Subtle decorative background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#CC5833]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <h2 className="text-4xl font-bold font-['Plus_Jakarta_Sans'] mb-2 relative z-10">
                    {isLogin ? 'Ansiklopediye Giriş' : 'Kayıt Ol'}
                </h2>
                <p className="text-[#F2F0E9]/60 mb-8 font-['Cormorant_Garamond'] italic text-xl relative z-10">
                    {isLogin ? 'Bilgi mirasına tekrar hoş geldiniz.' : 'Peynir mirasına siz de katkıda bulunun.'}
                </p>

                {error && <div className="p-4 mb-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm relative z-10">{error}</div>}
                {success && <div className="p-4 mb-6 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-sm relative z-10">{success}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
                    {!isLogin && (
                        <div>
                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#F2F0E9]/50 block mb-2">Ansiklopedi Adı</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-[#F2F0E9] focus:outline-none focus:border-[#CC5833]/50 transition-colors"
                                value={formData.username}
                                onChange={e => setFormData({ ...formData, username: e.target.value })}
                            />
                        </div>
                    )}

                    <div>
                        <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#F2F0E9]/50 block mb-2">E-posta</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-[#F2F0E9] focus:outline-none focus:border-[#CC5833]/50 transition-colors"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="relative">
                        <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#F2F0E9]/50 block mb-2">Şifre</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-[#F2F0E9] focus:outline-none focus:border-[#CC5833]/50 transition-colors pr-12"
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 bottom-3 text-[#F2F0E9]/30 hover:text-[#CC5833] transition-colors"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#CC5833] text-white rounded-xl py-4 font-bold tracking-wide mt-4 hover:bg-[#CC5833]/80 transition-all hover:-translate-y-1"
                    >
                        {isLogin ? 'Ansiklopediye Gir' : 'Üyeliği Tamamla'}
                    </button>
                </form>

                <div className="mt-8 text-center relative z-10 border-t border-white/10 pt-6">
                    <p className="text-[#F2F0E9]/50 text-sm">
                        {isLogin ? "Kütüphane kartınız yok mu? " : "Zaten kartınız var mı? "}
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-[#CC5833] font-bold hover:underline"
                        >
                            {isLogin ? 'Üye Olun' : 'Giriş Yapın'}
                        </button>
                    </p>
                    <div className="mt-6 text-xs text-[#F2F0E9]/30">
                        <Link to="/" className="hover:text-white transition-colors">Ana Sayfaya Dön</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
