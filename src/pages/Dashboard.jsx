import React, { useState, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, BookPlus, LogOut, Settings, HelpCircle, Camera, ShieldAlert, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
    const { user, logout, api, updateProfile } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('profile');

    // Forms state
    const [profileName, setProfileName] = useState(user?.username || '');
    const [profileFile, setProfileFile] = useState(null);
    const [cheeseForm, setCheeseForm] = useState({ name: '', short_desc: '', history: '', region: '', milk_type: '', tasting_notes: '', pair_with: '', image_url: '' });
    const [imageSource, setImageSource] = useState('url'); // 'url' or 'file'
    const [selectedFile, setSelectedFile] = useState(null);
    const [ticketMsg, setTicketMsg] = useState('');

    const [status, setStatus] = useState({ type: '', msg: '' });
    const { updateAccount } = useContext(AuthContext);

    // Security forms (split to prevent crosstalk)
    const [emailSecurity, setEmailSecurity] = useState({ current_password: '', new_email: '' });
    const [passSecurity, setPassSecurity] = useState({ current_password: '', new_password: '' });
    const [showPass, setShowPass] = useState({ currentEmail: false, currentPass: false, new: false });
    const [showSuccessBlast, setShowSuccessBlast] = useState(false);

    if (!user) {
        navigate('/auth');
        return null;
    }

    const handleLogout = () => {
        logout();
        navigate('/auth');
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setStatus({ type: '', msg: '' });

        const formData = new FormData();
        formData.append('username', profileName);
        if (profileFile) {
            formData.append('profile_pic', profileFile);
        }

        const res = await updateProfile(formData);
        setStatus({ type: res.success ? 'success' : 'error', msg: res.message || 'Profil güncellendi.' });
        if (res.success) {
            setProfileFile(null);
        }
    };

    const handleAddCheese = async (e) => {
        e.preventDefault();
        setStatus({ type: '', msg: '' });

        try {
            let res;
            if (imageSource === 'file' && selectedFile) {
                const formData = new FormData();
                Object.keys(cheeseForm).forEach(key => {
                    formData.append(key, cheeseForm[key]);
                });
                formData.append('image_file', selectedFile);

                res = await api.post('/encyclopedia.php?action=add', formData);
            } else {
                res = await api.post('/encyclopedia.php?action=add', cheeseForm);
            }

            if (res.data.success) {
                setStatus({ type: 'success', msg: res.data.message });
                setCheeseForm({ name: '', short_desc: '', history: '', region: '', milk_type: '', tasting_notes: '', pair_with: '', image_url: '' });
                setSelectedFile(null);
            } else {
                setStatus({ type: 'error', msg: res.data.message });
            }
        } catch (error) {
            setStatus({ type: 'error', msg: 'Sunucu hatası: ' + (error.response?.data?.message || error.message || 'Bilinmiyor') });
        }
    };

    const handleSupport = async (e) => {
        e.preventDefault();
        setStatus({ type: '', msg: '' });
        try {
            const res = await api.post('/support.php?action=submit', { message: ticketMsg });
            if (res.data.success) {
                setStatus({ type: 'success', msg: res.data.message });
                setTicketMsg('');
            } else {
                setStatus({ type: 'error', msg: res.data.message });
            }
        } catch {
            setStatus({ type: 'error', msg: 'Sunucu hatası.' });
        }
    };

    return (
        <div className="min-h-screen bg-[#F2F0E9] font-['Outfit'] pt-32 pb-24 px-6 md:px-12 lg:px-24">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">

                {/* Sidebar */}
                <div className="w-full md:w-80 flex-shrink-0">
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-[#1A1A1A]/5 sticky top-32">
                        <div className="flex items-center gap-4 border-b border-[#1A1A1A]/10 pb-6 mb-6">
                            <div className="w-16 h-16 rounded-full bg-[#CC5833] overflow-hidden flex items-center justify-center text-white text-2xl font-bold font-['Plus_Jakarta_Sans'] shadow-lg border-2 border-white">
                                {user.profile_pic ? (
                                    <img src={user.profile_pic} alt={user.username} className="w-full h-full object-cover" />
                                ) : (
                                    user.username.charAt(0).toUpperCase()
                                )}
                            </div>
                            <div>
                                <h2 className="font-bold text-xl text-[#1A1A1A]">{user.username}</h2>
                                <div className="text-sm text-[#1A1A1A]/50">{user.role === 'admin' ? 'Kütüphane Yöneticisi' : 'Kütüphane Üyesi'}</div>
                            </div>
                        </div>

                        <nav className="flex flex-col gap-2">
                            <button onClick={() => setActiveTab('profile')} className={`flex items-center gap-3 p-4 rounded-xl transition-all outline-none ${activeTab === 'profile' ? 'bg-[#1A1A1A] text-white' : 'hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/70'}`}>
                                <Settings className="w-5 h-5" /> Profil Ayarları
                            </button>
                            <button onClick={() => setActiveTab('security')} className={`flex items-center gap-3 p-4 rounded-xl transition-all outline-none ${activeTab === 'security' ? 'bg-[#1A1A1A] text-white' : 'hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/70'}`}>
                                <ShieldAlert className="w-5 h-5" /> Hesap Güvenliği
                            </button>
                            <button onClick={() => setActiveTab('add')} className={`flex items-center gap-3 p-4 rounded-xl transition-all outline-none ${activeTab === 'add' ? 'bg-[#1A1A1A] text-white' : 'hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/70'}`}>
                                <BookPlus className="w-5 h-5" /> Ansiklopediye Ekle
                            </button>
                            <button onClick={() => setActiveTab('support')} className={`flex items-center gap-3 p-4 rounded-xl transition-all outline-none ${activeTab === 'support' ? 'bg-[#1A1A1A] text-white' : 'hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/70'}`}>
                                <HelpCircle className="w-5 h-5" /> Yardım Merkezi
                            </button>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="flex items-center gap-3 p-4 rounded-xl transition-all bg-[#CC5833]/10 text-[#CC5833] hover:bg-[#CC5833]/20 font-bold mt-4 outline-none">
                                    <User className="w-5 h-5" /> Admin Paneli
                                </Link>
                            )}
                            <button onClick={handleLogout} className="flex items-center gap-3 p-4 rounded-xl transition-all hover:bg-red-50 text-red-500 mt-auto pt-8 border-t border-[#1A1A1A]/5 outline-none">
                                <LogOut className="w-5 h-5" /> Çıkış Yap
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-grow">
                    <div className="bg-white rounded-[2.5rem] p-10 md:p-14 shadow-2xl border border-[#1A1A1A]/5">

                        {status.msg && (
                            <div className={`p-5 mb-8 rounded-2xl text-sm font-medium border ${status.type === 'success' ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
                                {status.msg}
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] mb-2">Profil Ayarları</h3>
                                <p className="text-[#1A1A1A]/50 mb-10 font-['Cormorant_Garamond'] text-xl italic">Ansiklopedideki kimliğinizi düzenleyin.</p>

                                <form onSubmit={handleProfileUpdate} className="flex flex-col gap-8 max-w-2xl">
                                    <div className="flex flex-col md:flex-row gap-10 items-start">
                                        {/* Avatar Upload */}
                                        <div className="relative group">
                                            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#CC5833]/10 shadow-2xl bg-[#CC5833]/5 flex items-center justify-center group-hover:border-[#CC5833]/30 transition-all p-1">
                                                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-inner bg-white/50 flex items-center justify-center">
                                                    {profileFile ? (
                                                        <img src={URL.createObjectURL(profileFile)} alt="Preview" className="w-full h-full object-cover" />
                                                    ) : user.profile_pic ? (
                                                        <img src={user.profile_pic} alt={user.username} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <User className="w-12 h-12 text-[#CC5833]/30" />
                                                    )}
                                                </div>
                                            </div>
                                            <label className="absolute bottom-2 right-2 p-3 bg-[#CC5833] text-white rounded-full shadow-xl cursor-pointer hover:scale-110 active:scale-95 transition-all border-4 border-[#F2F0E9] group-hover:rotate-12">
                                                <Camera className="w-5 h-5" />
                                                <input type="file" accept="image/*" className="hidden" onChange={e => setProfileFile(e.dataTransfer ? e.dataTransfer.files[0] : e.target.files[0])} />
                                            </label>
                                            <div className="absolute inset-0 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity pointer-events-none text-[10px] font-black uppercase tracking-widest translate-y-2 group-hover:translate-y-0 duration-300">
                                                Fotoğraf Değiştir
                                            </div>
                                        </div>

                                        <div className="flex-grow space-y-6 w-full">
                                            <div>
                                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Ansiklopedi Adı</label>
                                                <input type="text" value={profileName} onChange={e => setProfileName(e.target.value)} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#CC5833]/50" />
                                            </div>
                                        </div>
                                    </div>

                                    <button type="submit" className="bg-[#1A1A1A] text-white rounded-2xl py-4 font-bold hover:-translate-y-1 transition-transform shadow-lg shadow-[#1A1A1A]/20">Profilimi Güncelle</button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
                                {showSuccessBlast && (
                                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#F2F0E9]/80 backdrop-blur-sm rounded-[2.5rem] animate-in zoom-in duration-300">
                                        <div className="text-center p-12 bg-white rounded-[3rem] shadow-2xl border border-[#CC5833]/20 flex flex-col items-center gap-6">
                                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 animate-bounce">
                                                <CheckCircle2 className="w-10 h-10" />
                                            </div>
                                            <h4 className="text-2xl font-black font-['Plus_Jakarta_Sans'] text-[#1A1A1A]">İşlem Başarılı!</h4>
                                            <p className="text-[#1A1A1A]/60 font-medium font-['Cormorant_Garamond'] text-lg">Güvenlik bilgileriniz başarıyla güncellendi.</p>
                                            <button onClick={() => setShowSuccessBlast(false)} className="mt-4 px-8 py-3 bg-[#1A1A1A] text-white rounded-xl font-bold hover:scale-105 transition-transform">Harika</button>
                                        </div>
                                    </div>
                                )}

                                <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] mb-2">Hesap Güvenliği</h3>
                                <p className="text-[#1A1A1A]/50 mb-10 font-['Cormorant_Garamond'] text-xl italic">Kütüphane anahtarlarınızı ve iletişim bilgilerinizi tazeleyin.</p>

                                <div className="grid lg:grid-cols-2 gap-8">
                                    {/* Email Update Form */}
                                    <div className="bg-white p-8 rounded-[2rem] border border-[#1A1A1A]/5 shadow-xl hover:shadow-[#CC5833]/5 transition-shadow">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-10 h-10 bg-[#f2f0e9] rounded-full flex items-center justify-center text-[#1A1A1A]/40">
                                                <HelpCircle className="w-5 h-5" />
                                            </div>
                                            <h4 className="font-bold text-lg">E-posta Güncelle</h4>
                                        </div>
                                        <form onSubmit={async (e) => {
                                            e.preventDefault();
                                            setStatus({ type: '', msg: '' });
                                            const res = await updateAccount(emailSecurity.current_password, emailSecurity.new_email, '');
                                            if (res.success) {
                                                setShowSuccessBlast(true);
                                                setEmailSecurity({ new_email: '', current_password: '' });
                                            } else {
                                                setStatus({ type: 'error', msg: res.message });
                                            }
                                        }} className="space-y-6">
                                            <div>
                                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Yeni E-posta</label>
                                                <input required type="email" value={emailSecurity.new_email} onChange={e => setEmailSecurity({ ...emailSecurity, new_email: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-xl px-4 py-3 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="yeni@halilpeynircilik.com" />
                                            </div>
                                            <div className="relative">
                                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#CC5833] font-bold block mb-2">Doğrulama İçin Şifre</label>
                                                <input required type={showPass.currentEmail ? "text" : "password"} value={emailSecurity.current_password} onChange={e => setEmailSecurity({ ...emailSecurity, current_password: e.target.value })} className="w-full bg-[#CC5833]/5 border border-[#CC5833]/20 rounded-xl px-4 py-3 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="••••••••" />
                                                <button type="button" onClick={() => setShowPass({ ...showPass, currentEmail: !showPass.currentEmail })} className="absolute right-4 bottom-3 text-[#1A1A1A]/30 hover:text-[#CC5833]">
                                                    {showPass.currentEmail ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                            </div>
                                            <button type="submit" className="w-full bg-[#1A1A1A] text-white rounded-xl py-4 font-bold hover:bg-[#CC5833] transition-colors shadow-lg shadow-[#1A1A1A]/10">E-postayı Kaydet</button>
                                        </form>
                                    </div>

                                    {/* Password Update Form */}
                                    <div className="bg-white p-8 rounded-[2rem] border border-[#1A1A1A]/5 shadow-xl hover:shadow-[#CC5833]/5 transition-shadow">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-10 h-10 bg-[#f2f0e9] rounded-full flex items-center justify-center text-[#1A1A1A]/40">
                                                <ShieldAlert className="w-5 h-5" />
                                            </div>
                                            <h4 className="font-bold text-lg">Şifre Değiştir</h4>
                                        </div>
                                        <form onSubmit={async (e) => {
                                            e.preventDefault();
                                            setStatus({ type: '', msg: '' });
                                            const res = await updateAccount(passSecurity.current_password, '', passSecurity.new_password);
                                            if (res.success) {
                                                setShowSuccessBlast(true);
                                                setPassSecurity({ new_password: '', current_password: '' });
                                            } else {
                                                setStatus({ type: 'error', msg: res.message });
                                            }
                                        }} className="space-y-6">
                                            <div className="relative">
                                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Yeni Şifre</label>
                                                <input required type={showPass.new ? "text" : "password"} value={passSecurity.new_password} onChange={e => setPassSecurity({ ...passSecurity, new_password: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-xl px-4 py-3 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="••••••••" />
                                                <button type="button" onClick={() => setShowPass({ ...showPass, new: !showPass.new })} className="absolute right-4 bottom-3 text-[#1A1A1A]/30 hover:text-[#CC5833]">
                                                    {showPass.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                            </div>
                                            <div className="relative">
                                                <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#CC5833] font-bold block mb-2">Onay İçin Mevcut Şifre</label>
                                                <input required type={showPass.currentPass ? "text" : "password"} value={passSecurity.current_password} onChange={e => setPassSecurity({ ...passSecurity, current_password: e.target.value })} className="w-full bg-[#CC5833]/5 border border-[#CC5833]/20 rounded-xl px-4 py-3 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="••••••••" />
                                                <button type="button" onClick={() => setShowPass({ ...showPass, currentPass: !showPass.currentPass })} className="absolute right-4 bottom-3 text-[#1A1A1A]/30 hover:text-[#CC5833]">
                                                    {showPass.currentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                            </div>
                                            <button type="submit" className="w-full bg-[#CC5833] text-white rounded-xl py-4 font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-[#CC5833]/30">Yeni Şifreyi Kaydet</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        )}
                        {activeTab === 'add' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] mb-2">Ansiklopediye Katkıda Bulun</h3>
                                <p className="text-[#1A1A1A]/50 mb-10 font-['Cormorant_Garamond'] text-xl italic">Yeni bir peynir türünü dünya mirasına ekleyin.</p>

                                <form onSubmit={handleAddCheese} className="flex flex-col gap-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Peynir Adı *</label>
                                            <input required type="text" value={cheeseForm.name} onChange={e => setCheeseForm({ ...cheeseForm, name: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="Örn: Divle Obruk Peyniri" />
                                        </div>
                                        <div>
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Kısa Tanım *</label>
                                            <input required type="text" value={cheeseForm.short_desc} onChange={e => setCheeseForm({ ...cheeseForm, short_desc: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="Bir cümle ile peyniri anlatın..." />
                                        </div>
                                    </div>

                                    {/* Image Selection Toggle */}
                                    <div className="border border-[#CC5833]/30 bg-[#CC5833]/5 rounded-2xl p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#CC5833] font-bold">📸 Peynir Görseli *</label>
                                            <div className="flex bg-white/50 p-1 rounded-xl border border-[#CC5833]/10">
                                                <button type="button" onClick={() => setImageSource('url')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${imageSource === 'url' ? 'bg-[#CC5833] text-white shadow-lg' : 'text-[#CC5833]/60 hover:text-[#CC5833]'}`}>URL</button>
                                                <button type="button" onClick={() => setImageSource('file')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${imageSource === 'file' ? 'bg-[#CC5833] text-white shadow-lg' : 'text-[#CC5833]/60 hover:text-[#CC5833]'}`}>YÜKLE</button>
                                            </div>
                                        </div>

                                        {imageSource === 'url' ? (
                                            <input required type="url" value={cheeseForm.image_url} onChange={e => setCheeseForm({ ...cheeseForm, image_url: e.target.value })} className="w-full bg-white border border-[#CC5833]/20 rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50 focus:outline-none" placeholder="https://images.unsplash.com/photo-... (zorunlu)" />
                                        ) : (
                                            <div className="relative group">
                                                <input required type="file" accept="image/*" onChange={e => setSelectedFile(e.target.files[0])} className="hidden" id="cheese-file" />
                                                <label htmlFor="cheese-file" className="flex flex-col items-center justify-center w-full h-32 bg-white border-2 border-dashed border-[#CC5833]/20 rounded-2xl cursor-pointer hover:border-[#CC5833]/50 hover:bg-[#CC5833]/5 transition-all">
                                                    <div className="text-center">
                                                        <BookPlus className="w-8 h-8 text-[#CC5833] mx-auto mb-2 opacity-50" />
                                                        <span className="text-sm font-medium text-[#1A1A1A]/60">{selectedFile ? selectedFile.name : 'Dosya Seçin veya Sürükleyin'}</span>
                                                    </div>
                                                </label>
                                            </div>
                                        )}
                                        <p className="text-xs text-[#1A1A1A]/40 mt-2">Görsel olmadan kayıt oluşturulamaz. Yüksek çözünürlüklü fotoğraflar tercih edin.</p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6 border-t border-[#1A1A1A]/5 pt-6 mt-2">
                                        <div>
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Yöre / Bölge</label>
                                            <input type="text" value={cheeseForm.region} onChange={e => setCheeseForm({ ...cheeseForm, region: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="Örn: Karaman, Türkiye" />
                                        </div>
                                        <div>
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Süt Türü</label>
                                            <input type="text" value={cheeseForm.milk_type} onChange={e => setCheeseForm({ ...cheeseForm, milk_type: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="Örn: Koyun ve Keçi" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Tarihçe & Kapsamlı Bilgi</label>
                                        <textarea rows="4" value={cheeseForm.history} onChange={e => setCheeseForm({ ...cheeseForm, history: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50 resize-y" placeholder="Ansiklopedik uzun metin..."></textarea>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Tadım Notları</label>
                                            <input type="text" value={cheeseForm.tasting_notes} onChange={e => setCheeseForm({ ...cheeseForm, tasting_notes: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="Örn: Sert, tuzlu, keskin..." />
                                        </div>
                                        <div>
                                            <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Eşleşme & Sunum</label>
                                            <input type="text" value={cheeseForm.pair_with} onChange={e => setCheeseForm({ ...cheeseForm, pair_with: e.target.value })} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50" placeholder="Örn: Şarap, ceviz, baget ekmek..." />
                                        </div>
                                    </div>

                                    <button type="submit" className="bg-[#CC5833] text-white rounded-2xl py-5 font-bold mt-6 hover:-translate-y-1 transition-transform text-lg flex items-center justify-center gap-2">
                                        <BookPlus className="w-5 h-5" /> Ansiklopediye Kaydet
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'support' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] mb-2">Yardım Merkezi</h3>
                                <p className="text-[#1A1A1A]/50 mb-10 font-['Cormorant_Garamond'] text-xl italic">Kütüphane yöneticilerine iletmek istediğiniz mesaj.</p>

                                <form onSubmit={handleSupport} className="flex flex-col gap-6 max-w-xl">
                                    <div>
                                        <label className="text-xs uppercase tracking-widest font-['IBM_Plex_Mono'] text-[#1A1A1A]/40 block mb-2">Sorununuz veya Talebiniz</label>
                                        <textarea required rows="6" value={ticketMsg} onChange={e => setTicketMsg(e.target.value)} className="w-full bg-[#F2F0E9] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] focus:ring-2 focus:ring-[#CC5833]/50 resize-y" placeholder="Lütfen detaylıca açıklayın..."></textarea>
                                    </div>

                                    <button type="submit" className="bg-[#1A1A1A] text-white rounded-2xl py-4 font-bold mt-2 hover:-translate-y-1 transition-transform">Talebi Gönder</button>
                                </form>
                            </div>
                        )}

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
