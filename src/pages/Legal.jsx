import React from 'react';
import { Link } from 'react-router-dom';

const LegalPage = ({ title, badge, intro, children }) => (
    <div className="min-h-screen bg-[#F2F0E9] font-['Outfit']">
        <div className="bg-[#1A1A1A] pt-40 pb-24 px-6 md:px-24">
            <span className="font-['IBM_Plex_Mono'] text-xs uppercase tracking-[0.3em] text-[#CC5833] mb-4 block">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold font-['Plus_Jakarta_Sans'] text-white tracking-tighter mb-6">{title}</h1>
            <p className="text-lg text-white/50 font-['Cormorant_Garamond'] italic max-w-2xl">{intro}</p>
        </div>
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-24 flex flex-col gap-12">
            {children}
            <div className="pt-8 border-t border-[#1A1A1A]/10">
                <Link to="/" className="text-sm text-[#1A1A1A]/50 hover:text-[#CC5833] transition-colors font-['IBM_Plex_Mono']">← Ana Sayfaya Dön</Link>
            </div>
        </div>
    </div>
);

const Section = ({ title, text }) => (
    <div>
        <h2 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-[#1A1A1A] mb-4 tracking-tight">{title}</h2>
        <p className="text-lg text-[#1A1A1A]/70 leading-relaxed">{text}</p>
    </div>
);

export function Gizlilik() {
    return (
        <LegalPage
            title="Gizlilik Politikası"
            badge="Yasal — Gizlilik"
            intro="Kişisel verilerinizin nasıl toplandığını ve kullanıldığını açıklar."
        >
            <Section title="1. Toplanan Veriler" text="Sisteme kayıt olurken kullanıcı adı, e-posta adresi ve şifre bilgileri alınmaktadır. Site ziyaret verileri (anonim) analitik amaçla kullanılabilir." />
            <Section title="2. Verilerin Kullanım Amacı" text="Toplanan kişisel veriler yalnızca kimlik doğrulama, hesap yönetimi ve site işletimi amacıyla kullanılmaktadır. Herhangi bir pazarlama, reklam veya üçüncü taraf paylaşımı yapılmamaktadır." />
            <Section title="3. Veri Güvenliği" text="Şifreler, endüstri standardı olan bcrypt algoritmasıyla tek yönlü şifreleme uygulanarak saklanmaktadır. Hiçbir şifre düz metin olarak depolanmaz." />
            <Section title="4. Üçüncü Taraflarla Paylaşım" text="Bu platform, kullanıcı verilerini hiçbir ticari kuruluş, reklam ağı veya üçüncü tarafla paylaşmaz." />
            <Section title="5. Çerezler" text="Platform, oturum yönetimi amacıyla teknik çerezler kullanabilir. Bu çerezler işlevseldir ve izleme amacı taşımaz." />
            <Section title="6. Veri Silme" text="Hesabınızı silmek istediğinizde kişisel verileriniz sistemden kaldırılır. İletişim bölümünden talepte bulunabilirsiniz." />
            <Section title="7. İletişim" text="Gizlilik politikamızla ilgili sorularınız için İletişim sayfamızı kullanabilirsiniz." />
        </LegalPage>
    );
}

export function KullanimKosullari() {
    return (
        <LegalPage
            title="Kullanım Koşulları"
            badge="Yasal — Koşullar"
            intro="Bu platformu kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız."
        >
            <Section title="1. Platformun Amacı" text="Halil Peynircilik Ansiklopedisi, peynir kültürünü ve tarihini belgelemek amacıyla kurulmuş, ticari olmayan bir açık bilgi platformudur. Herhangi bir ürün satışı gerçekleştirilmez." />
            <Section title="2. Kullanıcı Sorumlulukları" text="Sisteme eklenen içeriklerin doğruluğundan katkıda bulunan kullanıcı sorumludur. Yanıltıcı, telif hakkı ihlali içeren veya hakaret niteliğindeki içerikler kaldırılır." />
            <Section title="3. İçerik Hakları" text="Platforma eklenen orijinal içerikler için kullanıcı telif hakkını korur; ancak içeriği platform üzerinden herkese açık yayınlamak için platform lisansı verilmiş sayılır." />
            <Section title="4. Hizmet Değişiklikleri" text="Platform işletmecisi, önceden haber vermeksizin içerikleri düzenleme, askıya alma veya sonlandırma hakkını saklı tutar." />
            <Section title="5. Hesap Güvenliği" text="Hesap güvenliğinden kullanıcı sorumludur. Şüpheli giriş aktivitelerini bildirmeniz tavsiye edilir." />
            <Section title="6. Sorumluluk Reddi" text="Platform, sunduğu bilgilerin eksiksiz ve hatasız olduğunu garanti etmez. Bilgiler en iyi çabayla sunulmaktadır." />
        </LegalPage>
    );
}

export function KVKK() {
    return (
        <LegalPage
            title="KVKK Aydınlatma Metni"
            badge="Yasal — KVKK"
            intro="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında hazırlanmıştır."
        >
            <Section title="Veri Sorumlusu" text="Halil Peynircilik Ansiklopedisi platformu, veri sorumlusu sıfatıyla kişisel verilerinizi işlemektedir." />
            <Section title="İşlenen Kişisel Veriler" text="Kayıt sırasında kullanıcı adı ve e-posta adresi toplanmaktadır. Platformdaki işlemlere ilişkin log kayıtları tutulabilir." />
            <Section title="Veri İşleme Amaçları" text="Kişisel veriler; kullanıcı kimlik doğrulaması, hesap yönetimi ve güvenlik amacıyla işlenmektedir. Pazarlama veya analitik profilleme yapılmamaktadır." />
            <Section title="Hukuki Dayanak" text="Veri işleme, KVKK madde 5/2 kapsamında meşru menfaat ve açık rıza hukuki dayanağına dayandırılmaktadır." />
            <Section title="Veri Saklama Süresi" text="Kişisel verileriniz, hesabınız aktif olduğu sürece saklanır. Hesabın silinmesiyle veriler imha edilir." />
            <Section title="İlgili Kişi Hakları" text="KVKK madde 11 uyarınca; verilerinize erişim, düzeltme, silme ve işlemeye itiraz haklarınız mevcuttur. Bu haklarınızı kullanmak için İletişim sayfamızı kullanabilirsiniz." />
            <Section title="Veri Aktarımı" text="Kişisel verileriniz yurt içi veya yurt dışı üçüncü taraflara aktarılmamaktadır." />
        </LegalPage>
    );
}
