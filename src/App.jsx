import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { AuthProvider } from './AuthContext';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';

// Pages
import Auth from './pages/Auth';
import Encyclopedia from './pages/Encyclopedia';
import CheeseDetail from './pages/CheeseDetail';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Help from './pages/Help';
import About from './pages/About';
import Contact from './pages/Contact';
import { Gizlilik, KullanimKosullari, KVKK } from './pages/Legal';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } else {
      // Force scroll to top more aggressively
      // We use a small delay to ensure the page has rendered and Lenis is ready
      const resetScroll = () => {
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
      };

      resetScroll();
      setTimeout(resetScroll, 50);
      setTimeout(resetScroll, 150);
    }
  }, [pathname, hash]);
  return null;
};

const Home = () => (
  <main className="w-full relative">
    <Hero />

    <div className="py-24 text-center px-6 bg-[#F2F0E9]">
      <p className="font-['IBM_Plex_Mono'] text-xs uppercase tracking-[0.3em] text-[#CC5833] mb-6">Bilgi Platformu</p>
      <h2 className="text-4xl md:text-6xl font-['Plus_Jakarta_Sans'] font-bold text-[#1A1A1A] mb-6 tracking-tighter">Dünya Peynir Mirası</h2>
      <p className="text-xl font-['Cormorant_Garamond'] italic text-[#1A1A1A]/70 max-w-2xl mx-auto mb-10">
        Bu platform, peynirlerin sadece bir gıda değil, birer tarihsel ve kültürel belge olduğu inancıyla kurulmuştur. Satış yapmaz — bilgiyi korur.
      </p>
      <a href="/encyclopedia" className="inline-block bg-[#1A1A1A] text-white px-10 py-5 rounded-full font-bold font-['Outfit'] hover:bg-[#CC5833] transition-all hover:scale-105 shadow-xl">
        📖 Ansiklopediyi Keşfet
      </a>
    </div>

    <Features />
    <Philosophy />

    <section className="bg-[#1A1A1A] text-center py-40 px-8">
      <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter">Kültürü Koruyoruz</h2>
      <p className="font-['Cormorant_Garamond'] italic text-white/50 text-3xl max-w-2xl mx-auto mb-12">
        "Her peynir, bir coğrafyanın DNA'sını taşır."
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <a href="/auth" className="inline-block bg-[#CC5833] text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition-all hover:-translate-y-1">
          Topluluğa Katıl
        </a>
        <a href="/about" className="inline-block border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/5 transition-all">
          Hakkımızda
        </a>
      </div>
    </section>
  </main>
);

function App() {
  useEffect(() => {
    // Disable automatic scroll restoration by the browser
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <div className="relative bg-[#F2F0E9]">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/encyclopedia" element={<Encyclopedia />} />
            <Route path="/encyclopedia/:id" element={<CheeseDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/help" element={<Help />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gizlilik" element={<Gizlilik />} />
            <Route path="/kullanim-kosullari" element={<KullanimKosullari />} />
            <Route path="/kvkk" element={<KVKK />} />
          </Routes>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
