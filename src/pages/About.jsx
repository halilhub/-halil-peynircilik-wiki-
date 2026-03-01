import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Globe, Users, ShieldCheck, FileText, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const section = (title, body) => ({ title, body });

const sections = [
    section("Bir Ansiklopedi Neden Gereklidir?", "Peynir, insanlık tarihinin en eski gıda kültürlerinden birinin somut ifadesidir. Neolitik çağda, MS'den yaklaşık 6.000 yıl önce başlayan bu gelenek; bugün dünya genelinde 1.800'den fazla kayıtlı çeşidiyle yaşamaya devam etmektedir. Ancak bu zengin miras, endüstriyel üretimin baskısı altında hızla kaybolmaktadır."),
    section("Bu Platform Ne Değildir?", "Bu platform bir e-ticaret sitesi değildir. Peynir satmaz, marka reklamı yapmaz ve ticari çıkar gütmez. Burada bulunan hiçbir içerik bir satın alma kararını yönlendirmeye yönelik değildir. Tüm bilgiler yalnızca eğitim ve belgeleme amacıyla sunulmaktadır."),
    section("Bu Platform Ne Yapar?", "Halil Peynircilik Ansiklopedisi, dünya genelindeki peynir kültürlerini, üretim tekniklerini, tarihsel bağlamlarını ve lezzet profillerini sistematik biçimde belgeleyen açık bir bilgi platformudur. Türkiye'nin yerel çeşitlerinden başlayarak Avrupa ve Orta Doğu'nun saklı kalmış peynirlerini de kapsar."),
    section("Türkiye'nin Peynir Mirası", "Türkiye, dünya genelinde en fazla peynir çeşidine sahip ülkeler arasında yer almaktadır. Ezine'nin koyun-keçi-inek karışımından üretilen meşhur beyaz peyniri, Kars'ın alp otlaklarından gelen kaşarı, Van'ın şifalı otlarla hazırlanan otlu peyniri ve Trakya'nın eski mahzenlerinde olgunlaşan çeşitleri — her biri bir coğrafyanın, bir iklimin ve bir ustalığın ifadesidir."),
    section("Avrupa'nın Peynir Geleneği", "Fransa, İtalya, İspanya ve İsviçre başta olmak üzere Avrupa'nın peynir kültürü, yüzyıllar boyunca coğrafi işaret yasalarıyla korunmuştur. Parmigiano-Reggiano, Roquefort ve Manchego gibi peynirler, üretildikleri bölgenin iklim ve flora özelliklerini doğrudan yansıtır."),
    section("Sütün Dönüşümünden Bilginin Dönüşümüne", "Peynir üretimi; mayalama, presleme, tuzlama ve olgunlaştırma gibi birbirini izleyen biyokimyasal süreçlerden oluşur. Bu süreçlerin her biri, hem bilimsel hem de kültürel bir içerik taşır. Ansiklopedimiz bu süreci adım adım, bilimsel ve erişilebilir bir dille aktarmayı hedefler."),
    section("Topluluk Katkısı", "Bu ansiklopedi, yalnızca geleneksel bilginin değil; çağdaş araştırmacıların, gastronomi meraklılarının ve yerel üreticilerin katkılarıyla da büyür. Kayıtlı kullanıcılar yeni peynir maddeleri ekleyebilir, eksikleri düzeltebilir ve bilgiyi genişletebilir."),
    section("Gerçek Bilgi Kaynakları", "Ansiklopedimizde sunulan bilgiler; coğrafi işaret tescil belgelerinden, akademik gastronomi çalışmalarından, yerel üretici verilerinden ve alanında uzman yazarların katkılarından derlenmektedir. Her madde mümkün olan en yüksek doğruluk standardına göre hazırlanır."),
    section("Süt Türleri ve Farklılıkları", "Bir peynirleni belirleyen en kritik faktörlerden biri, kullanılan süt türüdür. İnek, koyun, keçi ve manda sütlerinin her biri farklı yağ asidi profilleri, laktoz içerikleri ve protein yapıları taşır. Bu farklılıklar; peynirlerin aromasını, dokusunu ve olgunlaşma süresini doğrudan etkiler."),
    section("Fermentasyon: Doğanın Laboratuvarı", "Peynir, mikrobiyolojinin en eski ve en karmaşık uygulamalarından biridir. Kullanılan bakteri kültürleri, maya türleri ve ortam koşulları; nihai ürünün karakterini belirler. Bu biyolojik süreç, her peyniri tekil ve üretildiği yere özgü kılar."),
    section("Coğrafyanın Lezzet Üzerindeki Etkisi", "Terroir kavramı, şarapta olduğu gibi peynirde de belirleyicidir. Otlakların flora yapısı, iklim nemi, rakım ve su kaynağı; sütün bileşimini ve dolayısıyla peynirlerin lezzet profilini şekillendirir. Aynı teknikle farklı coğrafyalarda üretilen iki peynir, birbirinden çok farklı tatlar sunabilir."),
    section("Ansiklopedi Nasıl Kullanılır?", "Ana navigasyondan 'Ansiklopedi' bölümüne erişebilir, isme veya bölgeye göre arama yapabilirsiniz. Her madde; tarihsel bağlam, üretim tekniği, tadım profili ve eşleşme önerilerini kapsar. Detay sayfaları, peynirleri tanımak ve karşılaştırmak için kapsamlı bir kaynak sunar."),
    section("Katkı Sağlamak İstiyorum", "Ücretsiz kayıt olarak ansiklopediye yeni peynir maddeleri ekleyebilirsiniz. Her yeni kayıt; isim, kaynak bölge, süt türü, tarihsel bilgi ve görsel içermelidir. Eklenen içerik, platform editörleri tarafından doğrulanabilir."),
    section("Gizlilik ve Güvenlik", "Bu platform, kullanıcı verilerini herhangi bir ticari kuruluşla paylaşmaz. Kişisel bilgiler yalnızca hesap işlemleri için kullanılır. Tüm şifreler güçlü şifreleme algoritmaları ile korunur."),
    section("Kültürel Koruma Misyonu", "Pek çok yerel peynir çeşidi, modernleşme ve endüstriyel üretim baskısı altında yok olma tehlikesiyle karşı karşıyadır. Bu platform; kayda değer her çeşidi belgeleyerek, o bilginin gelecek nesillere aktarılmasına katkı sunmayı misyon edinmiştir."),
    section("Dil ve Erişilebilirlik", "Ansiklopedimiz öncelikli olarak Türkçe hazırlanmıştır; ancak tüm teknik terimler ve peynir adları uluslararası standartlara uygun şekilde etiketlenir. Erişilebilirlik, platformun temel tasarım ilkelerinden biridir."),
    section("Editöryal Standartlar", "Bilginin kalitesi, bu platformun varoluş gerekçesidir. Her madde; kaynak gösterimi, terminoloji tutarlılığı ve içerik bütünlüğü açısından değerlendirilir. Hatalı veya eksik bilgiler, topluluk ve editörler tarafından işaretlenebilir."),
    section("Bağımsız ve Reklamsız", "Bu platform herhangi bir reklam ağına bağlı değildir. Kullanıcı verisi üçüncü şahıslarla paylaşılmaz, izlenme profilleri oluşturulmaz. Ziyaretçi deneyimi, ticari değil, bilgisel bir deneyimdir."),
    section("Gelecek Vizyonu", "Önümüzdeki dönemde; çok dilli destek, sesli rehber özelliği, bölgesel harita görünümü ve PDF arşiv indirme gibi özellikler geliştirilmesi planlanmaktadır. Hedefimiz, peynir bilgisini her platformda, herkes için erişilebilir kılmaktır."),
    section("İletişim ve Geri Bildirim", "Ansiklopediye ilişkin öneri, hata bildirimi veya işbirliği talepleri için 'İletişim' sayfamızı veya 'Yardım' bölümünü kullanabilirsiniz. Her geri bildirim, bu platformu daha eksiksiz hale getirmemize katkı sağlar."),
];

const icons = [BookOpen, Globe, FileText, Heart, Globe, BookOpen, Users, ShieldCheck, BookOpen, Globe, Heart, FileText, Users, ShieldCheck, Heart, Globe, FileText, ShieldCheck, BookOpen, Users];

export default function About() {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-section', {
                scrollTrigger: { trigger: '.about-section', start: 'top 80%', stagger: true },
                y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out'
            });
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-[#F2F0E9] font-['Outfit'] min-h-screen">
            {/* Hero */}
            <div className="relative h-[60vh] flex items-end overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&q=80&w=2000"
                    alt="Hakkımızda"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent"></div>
                <div className="relative z-10 px-6 md:px-24 pb-16 max-w-5xl">
                    <p className="font-['IBM_Plex_Mono'] text-xs uppercase tracking-[0.3em] text-[#CC5833] mb-4">Kimiz?</p>
                    <h1 className="text-5xl md:text-7xl font-bold font-['Plus_Jakarta_Sans'] text-white tracking-tighter mb-4">Hakkımızda</h1>
                    <p className="text-xl text-white/70 font-['Cormorant_Garamond'] italic max-w-2xl">
                        Bir peynir ansiklopedisi. Satış yok. Reklam yok. Sadece bilgi.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div ref={heroRef} className="max-w-4xl mx-auto px-6 md:px-12 py-24">
                <div className="flex flex-col gap-16">
                    {sections.map((s, i) => {
                        const Icon = icons[i % icons.length];
                        return (
                            <div key={i} className="about-section flex gap-8 group">
                                <div className="flex-shrink-0 pt-1">
                                    <div className="w-12 h-12 rounded-2xl bg-[#CC5833]/10 flex items-center justify-center group-hover:bg-[#CC5833] transition-colors">
                                        <Icon className="w-5 h-5 text-[#CC5833] group-hover:text-white transition-colors" />
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] mb-4 text-[#1A1A1A] tracking-tight">{s.title}</h2>
                                    <p className="text-lg text-[#1A1A1A]/70 leading-relaxed font-['Outfit']">{s.body}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-24 p-12 bg-[#1A1A1A] rounded-[3rem] text-center">
                    <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] text-white mb-4">Ansiklopediyi Keşfedin</h3>
                    <p className="text-white/50 mb-8 font-['Cormorant_Garamond'] italic text-xl">30'dan fazla peynir çeşidi sizi bekliyor.</p>
                    <Link to="/encyclopedia" className="inline-block bg-[#CC5833] text-white px-10 py-4 rounded-full font-bold hover:bg-[#b34a2a] transition-all hover:-translate-y-1">
                        📖 Ansiklopediyi Aç
                    </Link>
                </div>
            </div>
        </div>
    );
}
