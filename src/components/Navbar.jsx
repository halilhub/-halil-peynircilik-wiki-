import React, { useEffect, useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import { User, Menu, X, BookOpen, Shield, HelpCircle } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user } = useContext(AuthContext);
    const location = useLocation();

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const handleHashClick = (e, targetHash) => {
        if (location.pathname === '/' && location.hash === targetHash) {
            e.preventDefault();
            const id = targetHash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
        setMobileMenuOpen(false);
    };

    const bgClass = (scrolled || !isHome || mobileMenuOpen)
        ? 'bg-[#F2F0E9]/95 backdrop-blur-xl border border-[#1A1A1A]/10 text-[#1A1A1A] shadow-lg'
        : 'bg-transparent text-[#F2F0E9]';

    return (
        <>
            <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 rounded-[2rem] px-6 py-3 flex items-center justify-between gap-4 w-[90%] md:w-auto md:min-w-[700px] ${bgClass}`}>
                <Link to="/" className="font-['Plus_Jakarta_Sans'] font-bold text-xl tracking-tight whitespace-nowrap">
                    Halil Peynircilik
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 font-['IBM_Plex_Mono'] text-sm tracking-wide">
                    <Link to="/encyclopedia" className="hover:text-[#CC5833] transition-colors font-bold uppercase outline-none">Ansiklopedi</Link>
                    {user && <Link to="/help" className="hover:text-[#CC5833] transition-colors font-bold uppercase outline-none">Yardım</Link>}
                    <Link to="/#felsefe" onClick={(e) => handleHashClick(e, '#felsefe')} className="hover:text-[#CC5833] transition-colors font-bold uppercase outline-none">Felsefe</Link>
                </div>

                <div className="flex items-center gap-2">
                    {user ? (
                        <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className={`hidden md:flex items-center gap-3 pr-5 pl-2 py-1.5 rounded-full font-['Outfit'] text-sm font-semibold transition-all outline-none ${scrolled || !isHome ? 'bg-[#1A1A1A] text-white hover:bg-[#CC5833]' : 'bg-white text-[#1A1A1A] hover:bg-[#CC5833] hover:text-white'}`}>
                            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#CC5833]/20 flex-shrink-0 bg-white/10 flex items-center justify-center pointer-events-none">
                                {user.profile_pic ? (
                                    <img src={user.profile_pic} alt={user.username} className="w-full h-full object-cover" />
                                ) : (
                                    user.role === 'admin' ? <Shield className="w-4 h-4" /> : <User className="w-4 h-4" />
                                )}
                            </div>
                            {user.username}
                        </Link>
                    ) : (
                        <Link to="/auth" className={`hidden md:flex px-5 py-2.5 rounded-full font-['Outfit'] font-bold text-sm transition-all hover:scale-105 outline-none ${scrolled || !isHome ? 'bg-[#CC5833] text-white' : 'bg-white text-[#1A1A1A] hover:bg-[#CC5833] hover:text-white'}`}>
                            Katılın
                        </Link>
                    )}

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 z-[90] bg-[#F2F0E9] transition-transform duration-500 ease-in-out md:hidden ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="pt-32 px-10 flex flex-col gap-6 h-full pb-12 overflow-y-auto">
                    {/* Mobile Brand Name Header */}
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-['IBM_Plex_Mono'] font-bold text-[#CC5833] uppercase tracking-widest mb-4">Halil Peynircilik</Link>

                    <Link to="/encyclopedia" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-bold font-['Plus_Jakarta_Sans'] text-[#1A1A1A] border-b border-[#1A1A1A]/10 pb-4 flex items-center justify-between group outline-none">
                        Ansiklopedi <div className="p-2 rounded-full border border-[#1A1A1A]/10 group-hover:bg-[#CC5833] group-hover:text-white transition-all"><BookOpen className="w-5 h-5" /></div>
                    </Link>

                    {user && (
                        <Link to="/help" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-bold font-['Plus_Jakarta_Sans'] text-[#1A1A1A] border-b border-[#1A1A1A]/10 pb-4 flex items-center justify-between group outline-none">
                            Yardım <div className="p-2 rounded-full border border-[#1A1A1A]/10 group-hover:bg-[#CC5833] group-hover:text-white transition-all"><HelpCircle className="w-5 h-5" /></div>
                        </Link>
                    )}

                    <Link to="/#felsefe" onClick={(e) => handleHashClick(e, '#felsefe')} className="text-4xl font-bold font-['Plus_Jakarta_Sans'] text-[#1A1A1A] border-b border-[#1A1A1A]/10 pb-4 flex items-center justify-between group outline-none">
                        Felsefe <div className="p-2 rounded-full border border-[#1A1A1A]/10 group-hover:bg-[#CC5833] group-hover:text-white transition-all"><Shield className="w-5 h-5" /></div>
                    </Link>

                    {user ? (
                        <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMobileMenuOpen(false)} className="text-3xl font-bold font-['Plus_Jakarta_Sans'] text-[#CC5833] flex items-center gap-3 mt-4 outline-none">
                            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#CC5833]/30 bg-white shadow-xl flex items-center justify-center">
                                {user.profile_pic ? (
                                    <img src={user.profile_pic} alt={user.username} className="w-full h-full object-cover" />
                                ) : (
                                    user.role === 'admin' ? <Shield className="w-6 h-6" /> : <User className="w-6 h-6" />
                                )}
                            </div>
                            {user.username} Paneli
                        </Link>
                    ) : (
                        <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-bold font-['Plus_Jakarta_Sans'] text-[#CC5833] mt-4 flex items-center justify-between group outline-none">
                            Katılın <div className="p-3 rounded-full bg-[#CC5833] text-white shadow-lg shadow-[#CC5833]/30 group-hover:scale-110 transition-transform"><User className="w-6 h-6" /></div>
                        </Link>
                    )}

                </div>
            </div>
        </>
    );
}
