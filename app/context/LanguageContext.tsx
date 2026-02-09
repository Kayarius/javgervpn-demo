"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "en" | "tr";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Header Nav
  "nav.bestVpns": { en: "Best VPNs", tr: "En İyi VPN'ler" },
  "nav.compare": { en: "Compare", tr: "Karşılaştır" },
  "nav.reviews": { en: "Reviews", tr: "İncelemeler" },
  "nav.guides": { en: "Guides", tr: "Rehberler" },
  "nav.deals": { en: "Deals", tr: "Fırsatlar" },
  "nav.search": { en: "Search VPNs...", tr: "VPN Ara..." },

  // Hero
  "hero.badge": {
    en: "Updated February 2025 — Based on 150+ VPN Tests",
    tr: "Şubat 2025 Güncel — 150+ VPN Testine Dayalı",
  },
  "hero.title.1": { en: "Find the ", tr: "İhtiyacınıza Uygun " },
  "hero.title.highlight": { en: "Best VPN", tr: "En İyi VPN" },
  "hero.title.2": { en: " for Your Needs", tr: "'i Bulun" },
  "hero.subtitle": {
    en: "We test, compare, and review VPN services so you don't have to. Expert analysis with real speed tests, security audits, and honest ratings.",
    tr: "VPN servislerini sizin yerinize test ediyoruz, karşılaştırıyoruz ve inceliyoruz. Gerçek hız testleri, güvenlik denetimleri ve dürüst puanlamalar.",
  },
  "hero.cat.overall": { en: "Best Overall", tr: "En İyi Genel" },
  "hero.cat.streaming": { en: "Best for Streaming", tr: "Yayın İçin En İyi" },
  "hero.cat.privacy": { en: "Best for Privacy", tr: "Gizlilik İçin En İyi" },
  "hero.cat.cheapest": { en: "Cheapest VPNs", tr: "En Ucuz VPN'ler" },
  "hero.cat.fastest": { en: "Fastest VPNs", tr: "En Hızlı VPN'ler" },
  "hero.trust.tested": { en: "65+ VPNs Tested", tr: "65+ VPN Test Edildi" },
  "hero.trust.independent": { en: "Independent Reviews", tr: "Bağımsız İncelemeler" },
  "hero.trust.updated": { en: "Updated Monthly", tr: "Aylık Güncelleme" },

  // Best VPNs Section
  "best.title": { en: "Best VPN Services of 2025", tr: "2025'in En İyi VPN Servisleri" },
  "best.subtitle": {
    en: "Our experts have tested 65+ VPN services. Here are the top 5 that consistently outperform the competition in speed, security, and reliability.",
    tr: "Uzmanlarımız 65+ VPN servisini test etti. İşte hız, güvenlik ve güvenilirlik açısından rakiplerini sürekli geride bırakan en iyi 5 VPN.",
  },
  "best.updated": { en: "Last updated: February 2025", tr: "Son güncelleme: Şubat 2025" },
  "best.tested": { en: "65+ VPNs tested", tr: "65+ VPN test edildi" },
  "best.speedtests": { en: "300+ speed tests", tr: "300+ hız testi" },

  // VPN Card
  "vpn.visitWebsite": { en: "Visit Website", tr: "Siteyi Ziyaret Et" },
  "vpn.readReview": { en: "Read Full Review →", tr: "Tam İncelemeyi Oku →" },
  "vpn.moneyBack": { en: "money-back", tr: "para iade garantisi" },
  "vpn.speed": { en: "Speed", tr: "Hız" },
  "vpn.security": { en: "Security", tr: "Güvenlik" },
  "vpn.streaming": { en: "Streaming", tr: "Yayın" },

  // Comparison Table
  "table.title": { en: "VPN Comparison Table", tr: "VPN Karşılaştırma Tablosu" },
  "table.subtitle": {
    en: "Side-by-side comparison of the top VPN providers. All data is based on our independent testing.",
    tr: "En iyi VPN sağlayıcılarının yan yana karşılaştırması. Tüm veriler bağımsız testlerimize dayanmaktadır.",
  },
  "table.provider": { en: "VPN Provider", tr: "VPN Sağlayıcı" },
  "table.overall": { en: "Overall", tr: "Genel" },
  "table.speed": { en: "Speed", tr: "Hız" },
  "table.servers": { en: "Servers", tr: "Sunucu" },
  "table.countries": { en: "Countries", tr: "Ülke" },
  "table.price": { en: "Price", tr: "Fiyat" },
  "table.logging": { en: "Logging", tr: "Kayıt" },
  "table.getDeal": { en: "Get Deal", tr: "Fırsatı Al" },

  // Guides
  "guides.title": { en: "VPN Guides & Recommendations", tr: "VPN Rehberleri ve Öneriler" },
  "guides.subtitle": {
    en: "Find the perfect VPN for your specific needs. Each guide includes hands-on testing and expert analysis.",
    tr: "Özel ihtiyaçlarınız için mükemmel VPN'i bulun. Her rehber uygulamalı testler ve uzman analizleri içerir.",
  },
  "guides.readGuide": { en: "Read Guide", tr: "Rehberi Oku" },
  "guides.netflix.title": { en: "Best VPN for Netflix", tr: "Netflix İçin En İyi VPN" },
  "guides.netflix.desc": {
    en: "Unblock Netflix libraries from any country. We tested 45+ VPNs to find the ones that actually work.",
    tr: "Herhangi bir ülkeden Netflix kütüphanelerine erişin. Gerçekten çalışanları bulmak için 45+ VPN test ettik.",
  },
  "guides.turkey.title": { en: "Best VPN for Turkey", tr: "Türkiye İçin En İyi VPN" },
  "guides.turkey.desc": {
    en: "Access blocked content and protect your privacy in Turkey with these tested VPN services.",
    tr: "Test edilmiş bu VPN servisleriyle Türkiye'de engelli içeriklere erişin ve gizliliğinizi koruyun.",
  },
  "guides.iphone.title": { en: "Best VPN for iPhone", tr: "iPhone İçin En İyi VPN" },
  "guides.iphone.desc": {
    en: "Top-rated iOS VPN apps with the best speed, security, and ease of use for your iPhone.",
    tr: "iPhone'unuz için en iyi hız, güvenlik ve kullanım kolaylığına sahip en yüksek puanlı iOS VPN uygulamaları.",
  },
  "guides.cheap.title": { en: "Cheapest VPN Services", tr: "En Ucuz VPN Servisleri" },
  "guides.cheap.desc": {
    en: "Get premium VPN protection without breaking the bank. Plans starting from $1.99/month.",
    tr: "Bütçenizi zorlamadan premium VPN koruması alın. Aylık $1.99'dan başlayan planlar.",
  },
  "guides.nolog.title": { en: "No-Log VPN Providers", tr: "Kayıt Tutmayan VPN Sağlayıcıları" },
  "guides.nolog.desc": {
    en: "VPN providers with verified no-log policies. Your data stays private, guaranteed.",
    tr: "Doğrulanmış kayıt tutmama politikasına sahip VPN sağlayıcıları. Verileriniz gizli kalır, garantili.",
  },
  "guides.fast.title": { en: "Fastest VPN Services", tr: "En Hızlı VPN Servisleri" },
  "guides.fast.desc": {
    en: "Speed-tested VPNs that won't slow you down. Perfect for gaming, streaming, and downloads.",
    tr: "Sizi yavaşlatmayacak hız testi yapılmış VPN'ler. Oyun, yayın ve indirme için mükemmel.",
  },

  // Tags
  "tag.streaming": { en: "Streaming", tr: "Yayın" },
  "tag.country": { en: "By Country", tr: "Ülkeye Göre" },
  "tag.device": { en: "By Device", tr: "Cihaza Göre" },
  "tag.budget": { en: "Budget", tr: "Bütçe" },
  "tag.privacy": { en: "Privacy", tr: "Gizlilik" },
  "tag.speed": { en: "Speed", tr: "Hız" },

  // Why Trust Us
  "trust.title": { en: "Why Trust JavgerVPN?", tr: "Neden JavgerVPN'e Güvenmelisiniz?" },
  "trust.subtitle": {
    en: "We follow a strict methodology to ensure our reviews and recommendations are accurate and unbiased.",
    tr: "İncelemelerimizin ve önerilerimizin doğru ve tarafsız olmasını sağlamak için katı bir metodoloji izliyoruz.",
  },
  "trust.testing.title": { en: "Real-World Testing", tr: "Gerçek Dünya Testleri" },
  "trust.testing.desc": {
    en: "Every VPN is tested on real devices across multiple platforms and locations.",
    tr: "Her VPN, birden fazla platformda ve konumda gerçek cihazlarda test edilir.",
  },
  "trust.speed.title": { en: "Speed Tests", tr: "Hız Testleri" },
  "trust.speed.desc": {
    en: "Regular speed tests from multiple global locations to measure real performance.",
    tr: "Gerçek performansı ölçmek için birden fazla küresel konumdan düzenli hız testleri.",
  },
  "trust.security.title": { en: "Security Audits", tr: "Güvenlik Denetimleri" },
  "trust.security.desc": {
    en: "We check for DNS leaks, WebRTC leaks, and encryption strength on every VPN.",
    tr: "Her VPN'de DNS sızıntılarını, WebRTC sızıntılarını ve şifreleme gücünü kontrol ediyoruz.",
  },
  "trust.nobias.title": { en: "No Bias Policy", tr: "Tarafsızlık Politikası" },
  "trust.nobias.desc": {
    en: "Our ratings are based on testing data, not on commission rates or partnerships.",
    tr: "Puanlamalarımız komisyon oranlarına veya ortaklıklara değil, test verilerine dayanır.",
  },

  // Deals
  "deals.title": { en: "Exclusive VPN Deals", tr: "Özel VPN Fırsatları" },
  "deals.subtitle": {
    en: "Save big with these limited-time VPN deals. All coupons are verified and tested.",
    tr: "Bu sınırlı süreli VPN fırsatlarıyla büyük tasarruf edin. Tüm kuponlar doğrulanmış ve test edilmiştir.",
  },
  "deals.claim": { en: "Claim This Deal", tr: "Bu Fırsatı Yakala" },

  // FAQ
  "faq.title": { en: "Frequently Asked Questions", tr: "Sıkça Sorulan Sorular" },
  "faq.q1": { en: "What is a VPN and why do I need one?", tr: "VPN nedir ve neden ihtiyacım var?" },
  "faq.a1": {
    en: "A VPN (Virtual Private Network) encrypts your internet connection and hides your IP address, protecting your online privacy. It also allows you to bypass geo-restrictions and access content from anywhere in the world.",
    tr: "VPN (Sanal Özel Ağ) internet bağlantınızı şifreler ve IP adresinizi gizleyerek çevrimiçi gizliliğinizi korur. Ayrıca coğrafi kısıtlamaları aşmanıza ve dünyanın herhangi bir yerinden içeriğe erişmenize olanak tanır.",
  },
  "faq.q2": { en: "Are VPNs legal?", tr: "VPN'ler yasal mı?" },
  "faq.a2": {
    en: "VPNs are legal in most countries, including the US, UK, and most of Europe. However, some countries like China and Russia have restrictions on VPN usage. Always check local laws.",
    tr: "VPN'ler ABD, İngiltere ve Avrupa'nın çoğunda dahil olmak üzere birçok ülkede yasaldır. Ancak Çin ve Rusya gibi bazı ülkelerde VPN kullanımına kısıtlamalar vardır. Her zaman yerel yasaları kontrol edin.",
  },
  "faq.q3": { en: "Which VPN is the fastest?", tr: "En hızlı VPN hangisi?" },
  "faq.a3": {
    en: "Based on our testing, ExpressVPN and NordVPN consistently deliver the fastest speeds. ExpressVPN uses its Lightway protocol while NordVPN uses NordLynx, both built on WireGuard technology.",
    tr: "Testlerimize göre ExpressVPN ve NordVPN sürekli olarak en hızlı bağlantıları sunuyor. ExpressVPN kendi Lightway protokolünü, NordVPN ise NordLynx'i kullanır; her ikisi de WireGuard teknolojisi üzerine inşa edilmiştir.",
  },
  "faq.q4": { en: "Can I use a free VPN?", tr: "Ücretsiz VPN kullanabilir miyim?" },
  "faq.a4": {
    en: "While free VPNs exist, they often have severe limitations (slow speeds, data caps, fewer servers) and some may sell your data. We recommend affordable premium options like Surfshark ($2.19/mo) for reliable protection.",
    tr: "Ücretsiz VPN'ler mevcut olsa da genellikle ciddi kısıtlamaları vardır (yavaş hız, veri sınırı, az sunucu) ve bazıları verilerinizi satabilir. Güvenilir koruma için Surfshark (aylık $2.19) gibi uygun fiyatlı premium seçenekleri öneriyoruz.",
  },
  "faq.q5": { en: "How do we make money?", tr: "Nasıl para kazanıyoruz?" },
  "faq.a5": {
    en: "JavgerVPN is supported through affiliate partnerships. When you click a link and purchase a VPN, we may earn a commission. This never affects our ratings — our reviews are based on objective testing data.",
    tr: "JavgerVPN, satış ortaklığı anlaşmalarıyla desteklenmektedir. Bir bağlantıya tıklayıp VPN satın aldığınızda komisyon kazanabiliriz. Bu asla puanlamalarımızı etkilemez — incelemelerimiz objektif test verilerine dayanır.",
  },

  // Footer
  "footer.desc": {
    en: "Independent VPN reviews, comparisons, and guides. Helping you find the best VPN since 2025.",
    tr: "Bağımsız VPN incelemeleri, karşılaştırmaları ve rehberleri. 2025'ten beri en iyi VPN'i bulmanıza yardımcı oluyoruz.",
  },
  "footer.bestVpns": { en: "Best VPNs", tr: "En İyi VPN'ler" },
  "footer.vpnReviews": { en: "VPN Reviews", tr: "VPN İncelemeleri" },
  "footer.about": { en: "About", tr: "Hakkımızda" },
  "footer.aboutUs": { en: "About Us", tr: "Hakkımızda" },
  "footer.howWeTest": { en: "How We Test", tr: "Nasıl Test Ediyoruz" },
  "footer.editorial": { en: "Editorial Policy", tr: "Yayın Politikası" },
  "footer.privacy": { en: "Privacy Policy", tr: "Gizlilik Politikası" },
  "footer.contact": { en: "Contact", tr: "İletişim" },
  "footer.disclosure": {
    en: "JavgerVPN.com is supported by its readers. When you purchase through links on our site, we may earn an affiliate commission. This does not affect our reviews and comparisons. We strive to keep our information accurate and up to date.",
    tr: "JavgerVPN.com okuyucuları tarafından desteklenmektedir. Sitemizdeki bağlantılar aracılığıyla satın aldığınızda affiliate komisyonu kazanabiliriz. Bu, incelemelerimizi ve karşılaştırmalarımızı etkilemez. Bilgilerimizi doğru ve güncel tutmaya çalışıyoruz.",
  },
  "footer.affiliateDisclosure": { en: "Affiliate Disclosure:", tr: "Ortaklık Açıklaması:" },
  "footer.rights": { en: "All rights reserved.", tr: "Tüm hakları saklıdır." },
  "footer.madeWith": { en: "Made with care for your online privacy.", tr: "Çevrimiçi gizliliğiniz için özenle yapılmıştır." },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("javgervpn-lang") as Lang | null;
    if (saved === "en" || saved === "tr") {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("javgervpn-lang", newLang);
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
