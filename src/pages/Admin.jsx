import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Users, LayoutList, ChevronLeft, ShieldCheck, Trash2, Eye, EyeOff, AlertTriangle, Book, Edit3, Check, X as CloseIcon, Search } from 'lucide-react';

const ConfirmDialog = ({ msg, onConfirm, onCancel }) => (
    <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
        <div className="bg-white rounded-[2rem] p-10 max-w-sm w-full shadow-2xl text-center">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-3">Emin misiniz?</h3>
            <p className="text-[#1A1A1A]/60 mb-8 text-sm">{msg}</p>
            <div className="flex gap-4">
                <button onClick={onCancel} className="flex-1 py-3 rounded-2xl border border-[#1A1A1A]/20 font-bold text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-colors">İptal</button>
                <button onClick={onConfirm} className="flex-1 py-3 rounded-2xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors">Sil</button>
            </div>
        </div>
    </div>
);

const Admin = () => {
    const { user, api } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('tickets');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState('');
    const [confirm, setConfirm] = useState(null); // { msg, action }
    const [editCheese, setEditCheese] = useState(null); // The cheese being edited
    const [editUser, setEditUser] = useState(null); // The user being edited
    const [imageSource, setImageSource] = useState('url'); // 'url' or 'file'
    const [selectedFile, setSelectedFile] = useState(null);
    const [visiblePasswords, setVisiblePasswords] = useState({});
    const [searchTerm, setSearchTerm] = useState('');

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3000);
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/admin.php?action=${activeTab}`);
            if (res.data.success) setData(res.data.data);
        } catch (error) {
            console.error("Admin fetch error", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user || user.role !== 'admin') { navigate('/dashboard'); return; }
        setSearchTerm('');
        fetchData();
    }, [activeTab, user, navigate]);

    if (!user || user.role !== 'admin') return null;

    const handleDeleteUser = (u) => {
        setConfirm({
            msg: `"${u.username}" kullanıcısı ve tüm verileri kalıcı olarak silinecek.`,
            action: async () => {
                try {
                    const res = await api.post('/admin.php?action=delete_user', { id: u.id });
                    showToast(res.data.message);
                    setData(prev => prev.filter(x => x.id !== u.id));
                } catch { showToast('Hata oluştu.'); }
                setConfirm(null);
            }
        });
    };

    const handleDeleteTicket = (t) => {
        setConfirm({
            msg: `Bu yardım talebi kalıcı olarak silinecek.`,
            action: async () => {
                try {
                    const res = await api.post('/admin.php?action=delete_ticket', { id: t.id });
                    showToast(res.data.message);
                    setData(prev => prev.filter(x => x.id !== t.id));
                } catch { showToast('Hata oluştu.'); }
                setConfirm(null);
            }
        });
    };

    const handleDeleteCheese = (c) => {
        setConfirm({
            msg: `"${c.name}" ansiklopediden tamamen kaldırılacak.`,
            action: async () => {
                try {
                    const res = await api.post('/admin.php?action=delete_cheese', { id: c.id });
                    showToast(res.data.message);
                    setData(prev => prev.filter(x => x.id !== c.id));
                } catch { showToast('Hata oluştu.'); }
                setConfirm(null);
            }
        });
    };

    const handleUpdateCheese = async (e) => {
        e.preventDefault();
        try {
            let res;
            if (imageSource === 'file' && selectedFile) {
                const formData = new FormData();
                Object.keys(editCheese).forEach(key => {
                    formData.append(key, editCheese[key] || '');
                });
                formData.append('image_file', selectedFile);
                res = await api.post('/admin.php?action=update_cheese', formData);
            } else {
                res = await api.post('/admin.php?action=update_cheese', editCheese);
            }

            if (res.data.success) {
                showToast(res.data.message);
                setData(prev => prev.map(c => c.id === editCheese.id ? { ...editCheese, image_url: res.data.image_url || editCheese.image_url } : c));
                setEditCheese(null);
                setSelectedFile(null);
                setImageSource('url');
                fetchData(); // Refresh to get all fields correctly
            } else {
                showToast(res.data.message);
            }
        } catch (error) {
            showToast('Hata: ' + (error.response?.data?.message || 'Sunucu bağlantı hatası'));
        }
    };

    const handleEditUserSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/admin.php?action=update_user', editUser);
            if (res.data.success) {
                showToast(res.data.message);
                setEditUser(null);
                fetchData();
            } else {
                showToast(res.data.message);
            }
        } catch { showToast('Hata oluştu.'); }
    };

    const togglePassword = (id) => {
        setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const filteredData = data.filter(item => {
        if (!searchTerm) return true;
        const term = searchTerm.toLowerCase();
        if (activeTab === 'users') {
            return item.username?.toLowerCase().includes(term) || item.email?.toLowerCase().includes(term);
        }
        if (activeTab === 'cheeses') {
            return item.name?.toLowerCase().includes(term) || item.region?.toLowerCase().includes(term);
        }
        if (activeTab === 'tickets') {
            return item.message?.toLowerCase().includes(term) || item.username?.toLowerCase().includes(term) || item.email?.toLowerCase().includes(term);
        }
        return true;
    });

    return (
        <div className="min-h-screen bg-[#1A1A1A] font-['Outfit'] text-[#F2F0E9] pt-32 pb-24 px-6 md:px-12 lg:px-24">
            {confirm && <ConfirmDialog msg={confirm.msg} onConfirm={confirm.action} onCancel={() => setConfirm(null)} />}

            {toast && (
                <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[150] bg-white text-[#1A1A1A] px-8 py-4 rounded-full shadow-2xl font-bold text-sm animate-in slide-in-from-bottom-4">
                    {toast}
                </div>
            )}

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">
                {/* Sidebar */}
                <div className="w-full md:w-72 flex-shrink-0">
                    <div className="bg-white/5 rounded-[2rem] p-8 border border-white/10 sticky top-32">
                        <div className="flex items-center gap-4 border-b border-white/10 pb-6 mb-6">
                            <div className="w-16 h-16 rounded-full bg-red-500/10 overflow-hidden border-2 border-red-500/40 shadow-xl shadow-red-500/5 flex items-center justify-center">
                                {user.profile_pic ? (
                                    <img src={user.profile_pic} alt={user.username} className="w-full h-full object-cover" />
                                ) : (
                                    <ShieldCheck className="w-8 h-8 text-red-400" />
                                )}
                            </div>
                            <div>
                                <h2 className="font-bold text-xl text-white">{user.username}</h2>
                                <div className="text-sm text-red-400 font-['IBM_Plex_Mono'] font-bold uppercase tracking-tighter">Yetkili Paneli</div>
                            </div>
                        </div>

                        <nav className="flex flex-col gap-2">
                            <button onClick={() => setActiveTab('tickets')} className={`flex items-center gap-3 p-4 rounded-xl transition-all text-left font-bold outline-none ${activeTab === 'tickets' ? 'bg-[#CC5833] text-white shadow-lg shadow-[#CC5833]/20' : 'hover:bg-white/10 text-white/60'}`}>
                                <LayoutList className="w-5 h-5" /> Gelen Mesajlar
                            </button>
                            <button onClick={() => setActiveTab('cheeses')} className={`flex items-center gap-3 p-4 rounded-xl transition-all text-left font-bold outline-none ${activeTab === 'cheeses' ? 'bg-[#CC5833] text-white shadow-lg shadow-[#CC5833]/20' : 'hover:bg-white/10 text-white/60'}`}>
                                <Book className="w-5 h-5" /> Peynir Yönetimi
                            </button>
                            <button onClick={() => setActiveTab('users')} className={`flex items-center gap-3 p-4 rounded-xl transition-all text-left font-bold outline-none ${activeTab === 'users' ? 'bg-[#CC5833] text-white shadow-lg shadow-[#CC5833]/20' : 'hover:bg-white/10 text-white/60'}`}>
                                <Users className="w-5 h-5" /> Üye Listesi
                            </button>
                            <Link to="/dashboard" className="flex items-center gap-3 p-4 rounded-xl hover:bg-white/5 text-white/40 mt-6 pt-6 border-t border-white/10 transition-colors font-bold outline-none">
                                <ChevronLeft className="w-5 h-5" /> Kütüphaneye Dön
                            </Link>
                        </nav>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                    <div className="bg-white/10 rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl backdrop-blur-sm">
                        <h3 className="text-3xl font-black font-['Plus_Jakarta_Sans'] mb-2 text-white">
                            {activeTab === 'tickets' ? '📬 Gelen Mesajlar' : activeTab === 'cheeses' ? '🧀 Peynir Ansiklopedisi' : '👥 Ansiklopedi Üyeleri'}
                        </h3>
                        <p className="text-[#CC5833] mb-8 font-['IBM_Plex_Mono'] text-xs font-bold uppercase tracking-[0.2em]">
                            {filteredData.length} kayıt bulundu {searchTerm && `("${searchTerm}" için)`}
                        </p>

                        <div className="relative mb-10">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                            <input
                                type="text"
                                placeholder={`${activeTab === 'users' ? 'Üye ara...' : activeTab === 'cheeses' ? 'Peynir ara...' : 'Mesajlarda ara...'} (İsim, E-posta, Bölge...)`}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded-[1.5rem] pl-16 pr-8 py-5 text-white focus:border-[#CC5833] focus:ring-1 focus:ring-[#CC5833] transition-all outline-none font-medium placeholder:text-white/20"
                            />
                        </div>

                        {loading ? (
                            <div className="text-center py-24 text-white/20 font-['IBM_Plex_Mono'] animate-pulse">Veriler işleniyor...</div>
                        ) : filteredData.length === 0 ? (
                            <div className="text-center py-24 border border-dashed border-white/10 rounded-[2rem] text-white/20 font-['IBM_Plex_Mono']">
                                Kayıt bulunamadı.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-6">
                                {activeTab === 'tickets' && filteredData.map(ticket => (
                                    <div key={ticket.id} className="p-8 bg-black/20 rounded-[2rem] border border-white/5 group hover:border-[#CC5833]/30 transition-all">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-[#CC5833]/10 flex items-center justify-center text-[#CC5833] font-bold">
                                                    {ticket.username ? ticket.username.charAt(0).toUpperCase() : '?'}
                                                </div>
                                                <div>
                                                    <span className="text-sm font-black text-white block">@{ticket.username || 'Misafir'}</span>
                                                    <span className="text-xs text-white/40 font-['IBM_Plex_Mono']">{ticket.email || 'Kayıtlı Değil'}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{new Date(ticket.created_at).toLocaleDateString('tr-TR')}</span>
                                                <button
                                                    onClick={() => handleDeleteTicket(ticket)}
                                                    className="p-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-lg"
                                                    title="Talebi Sil"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="text-white/60 leading-relaxed bg-white/5 p-6 rounded-2xl text-sm italic font-['Cormorant_Garamond'] text-lg border border-white/5">
                                            "{ticket.message}"
                                        </div>
                                    </div>
                                ))}

                                {activeTab === 'cheeses' && (
                                    <div className="grid gap-4">
                                        {filteredData.map(cheese => (
                                            <div key={cheese.id} className="p-6 bg-black/20 rounded-[1.5rem] border border-white/5 flex items-center justify-between group hover:bg-black/40 transition-all">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-white/10 group-hover:scale-105 transition-transform">
                                                        <img src={cheese.image_url || 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=100'} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-xl text-white">{cheese.name}</h4>
                                                        <p className="text-xs text-[#CC5833] font-['IBM_Plex_Mono'] font-bold uppercase tracking-widest mt-1">{cheese.region} • {cheese.milk_type}</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button onClick={() => setEditCheese(cheese)} className="p-4 rounded-2xl bg-white/5 text-white/40 hover:bg-[#CC5833] hover:text-white transition-all">
                                                        <Edit3 className="w-5 h-5" />
                                                    </button>
                                                    <button onClick={() => handleDeleteCheese(cheese)} className="p-4 rounded-2xl bg-white/5 text-white/40 hover:bg-red-500 hover:text-white transition-all">
                                                        <Trash2 className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === 'users' && (
                                    <div className="grid gap-4">
                                        {filteredData.map(u => (
                                            <div key={u.id} className="p-6 bg-black/20 rounded-[1.5rem] border border-white/5 flex items-center justify-between group hover:border-white/20 transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 bg-white/5 flex items-center justify-center shadow-2xl group-hover:border-[#CC5833]/50 transition-colors">
                                                        {u.profile_pic ? (
                                                            <img src={u.profile_pic} alt={u.username} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <Users className="w-6 h-6 text-white/10" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white flex items-center gap-2">
                                                            {u.username}
                                                            {u.role === 'admin' && <ShieldCheck className="w-4 h-4 text-red-400" />}
                                                        </h4>
                                                        <p className="text-xs text-white/30 font-['IBM_Plex_Mono']">{u.email}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <div className="hidden lg:flex items-center gap-2">
                                                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-white/10 truncate max-w-[100px]">
                                                            {visiblePasswords[u.id] ? u.password_hash : '••••••••••••'}
                                                        </span>
                                                        <button onClick={() => togglePassword(u.id)} className="text-white/20 hover:text-white">
                                                            {visiblePasswords[u.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                                        </button>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button onClick={() => setEditUser({ ...u, password: '' })} className="p-4 rounded-full bg-white/5 text-white/40 hover:bg-[#CC5833] hover:text-white transition-all shadow-lg active:scale-95">
                                                            <Edit3 className="w-4 h-4" />
                                                        </button>
                                                        {u.id !== user.id ? (
                                                            <button onClick={() => handleDeleteUser(u)} className="p-4 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all font-black text-[10px] items-center gap-2 flex uppercase tracking-tighter shadow-lg active:scale-95">
                                                                <Trash2 className="w-4 h-4" /> Sil
                                                            </button>
                                                        ) : (
                                                            <span className="px-5 py-2 rounded-full border border-white/10 text-[10px] font-black uppercase text-white/20">Siz</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modals outside flex */}
            {editCheese && (
                <div className="fixed inset-0 z-[210] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
                    <div className="bg-[#1A1A1A] border border-white/10 rounded-[2.5rem] p-10 max-w-4xl w-full shadow-2xl relative my-12">
                        <button onClick={() => { setEditCheese(null); setSelectedFile(null); }} className="absolute top-8 right-8 text-white/40 hover:text-white"><CloseIcon /></button>
                        <h2 className="text-3xl font-black mb-8 flex items-center gap-3 font-['Plus_Jakarta_Sans']">
                            <Edit3 className="text-[#CC5833]" /> Peyniri Düzenle
                        </h2>

                        <form onSubmit={handleUpdateCheese} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div>
                                    <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Peynir Adı</label>
                                    <input required value={editCheese.name} onChange={e => setEditCheese({ ...editCheese, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] outline-none" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Bölge</label>
                                        <input value={editCheese.region} onChange={e => setEditCheese({ ...editCheese, region: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] outline-none" />
                                    </div>
                                    <div>
                                        <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Süt Tipi</label>
                                        <input value={editCheese.milk_type} onChange={e => setEditCheese({ ...editCheese, milk_type: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] outline-none" />
                                    </div>
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-xs uppercase font-['IBM_Plex_Mono'] text-[#CC5833] font-black tracking-tighter">📸 Görsel Kaynağı</label>
                                        <div className="flex bg-white/10 p-1 rounded-xl border border-white/5">
                                            <button type="button" onClick={() => setImageSource('url')} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${imageSource === 'url' ? 'bg-[#CC5833] text-white shadow-lg' : 'text-white/40 hover:text-white'}`}>URL</button>
                                            <button type="button" onClick={() => setImageSource('file')} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${imageSource === 'file' ? 'bg-[#CC5833] text-white shadow-lg' : 'text-white/40 hover:text-white'}`}>DOSYA</button>
                                        </div>
                                    </div>
                                    {imageSource === 'url' ? (
                                        <input type="url" value={editCheese.image_url || ''} onChange={e => setEditCheese({ ...editCheese, image_url: e.target.value })} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:border-[#CC5833] outline-none" placeholder="Unsplash URL..." />
                                    ) : (
                                        <div className="relative">
                                            <input type="file" accept="image/*" onChange={e => setSelectedFile(e.target.files[0])} className="hidden" id="edit-cheese-file" />
                                            <label htmlFor="edit-cheese-file" className="flex items-center justify-center w-full h-12 bg-black/20 border border-dashed border-white/20 rounded-xl cursor-pointer hover:border-[#CC5833] transition-all">
                                                <span className="text-xs text-white/40 font-bold">{selectedFile ? selectedFile.name : 'Yeni Görsel Seç'}</span>
                                            </label>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Tarihsel Köken ve Miras</label>
                                    <textarea rows="5" value={editCheese.history || ''} onChange={e => setEditCheese({ ...editCheese, history: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] resize-none text-sm outline-none font-['Plus_Jakarta_Sans']" />
                                </div>
                                <div>
                                    <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Tadım Profili</label>
                                    <textarea rows="3" value={editCheese.tasting_notes || ''} onChange={e => setEditCheese({ ...editCheese, tasting_notes: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] resize-none text-sm outline-none font-['Plus_Jakarta_Sans']" />
                                </div>
                                <div>
                                    <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Eşleşme Önerisi</label>
                                    <textarea rows="3" value={editCheese.pair_with || ''} onChange={e => setEditCheese({ ...editCheese, pair_with: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] resize-none text-sm outline-none font-['Plus_Jakarta_Sans']" />
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <button type="button" onClick={() => { setEditCheese(null); setSelectedFile(null); }} className="py-4 rounded-2xl border border-white/10 font-black uppercase text-xs hover:bg-white/5 transition-colors">İptal</button>
                                    <button type="submit" className="py-4 rounded-2xl bg-[#CC5833] text-white font-black uppercase text-xs hover:bg-[#b34a2a] transition-all shadow-xl shadow-[#CC5833]/20 flex items-center justify-center gap-2">
                                        <Check className="w-4 h-4" /> Değişiklikleri Uygula
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {editUser && (
                <div className="fixed inset-0 z-[210] bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
                    <div className="bg-[#1A1A1A] border border-white/10 rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl relative">
                        <button onClick={() => setEditUser(null)} className="absolute top-8 right-8 text-white/40 hover:text-white"><CloseIcon /></button>
                        <h2 className="text-3xl font-black mb-8 flex items-center gap-3 font-['Plus_Jakarta_Sans']">
                            <Users className="text-[#CC5833]" /> Üyeyi Düzenle
                        </h2>
                        <form onSubmit={handleEditUserSubmit} className="space-y-6">
                            <div>
                                <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Kullanıcı Adı</label>
                                <input required value={editUser.username} onChange={e => setEditUser({ ...editUser, username: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] outline-none" />
                            </div>
                            <div>
                                <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">E-posta</label>
                                <input required type="email" value={editUser.email} onChange={e => setEditUser({ ...editUser, email: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] outline-none" />
                            </div>
                            <div>
                                <label className="text-xs text-white/40 font-['IBM_Plex_Mono'] uppercase mb-2 block font-black tracking-widest">Yeni Şifre (Değişmeyecekse Boş Bırakın)</label>
                                <input type="password" value={editUser.password || ''} onChange={e => setEditUser({ ...editUser, password: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-[#CC5833] outline-none" placeholder="••••••••" />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setEditUser(null)} className="flex-1 py-4 rounded-2xl border border-white/10 font-black uppercase text-xs hover:bg-white/5 transition-colors">İptal</button>
                                <button type="submit" className="flex-1 py-4 rounded-2xl bg-[#CC5833] text-white font-black uppercase text-xs hover:bg-[#b34a2a] transition-all shadow-xl shadow-[#CC5833]/20">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
