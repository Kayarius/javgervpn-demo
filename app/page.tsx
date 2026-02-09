"use client";

import { useLanguage } from "./context/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import VpnCard from "./components/VpnCard";
import ComparisonTable from "./components/ComparisonTable";
import GuideCards from "./components/GuideCards";
import WhyTrustUs from "./components/WhyTrustUs";
import DealsSection from "./components/DealsSection";
import Footer from "./components/Footer";

const vpnData = [
  {
    rank: 1,
    name: "ExpressVPN",
    logo: "EV",
    rating: 9.8,
    description: "The gold standard in VPN services. Lightning-fast speeds, military-grade encryption, and works with every streaming platform. Based in the British Virgin Islands with a verified no-log policy.",
    descriptionTr: "VPN hizmetlerinde altın standart. Yıldırım hızında bağlantı, askeri düzeyde şifreleme ve tüm yayın platformlarıyla uyumlu. Doğrulanmış kayıt tutmama politikasıyla Britanya Virjin Adaları merkezli.",
    price: "$6.67",
    originalPrice: "$12.95",
    discount: "49% OFF + 3 Months Free",
    moneyBack: "30-day",
    speeds: 9.8,
    security: 9.9,
    streaming: 9.9,
    features: ["No Logs", "3,000+ Servers", "105 Countries", "Kill Switch", "Split Tunneling", "24/7 Support"],
    badge: "#1 Best Overall VPN — Editor's Choice",
    badgeTr: "#1 En İyi Genel VPN — Editör Seçimi",
    badgeColor: "bg-gradient-to-r from-[#f59e0b] to-[#d97706]",
  },
  {
    rank: 2,
    name: "NordVPN",
    logo: "NV",
    rating: 9.7,
    description: "Best value VPN with the most advanced security features. Double VPN, Onion over VPN, and CyberSec ad blocker included. 6,000+ servers across 111 countries.",
    descriptionTr: "En gelişmiş güvenlik özelliklerine sahip en iyi fiyat/performans VPN'i. Çift VPN, Onion over VPN ve CyberSec reklam engelleyici dahil. 111 ülkede 6.000+ sunucu.",
    price: "$3.09",
    originalPrice: "$11.99",
    discount: "74% OFF + 3 Months Free",
    moneyBack: "30-day",
    speeds: 9.5,
    security: 9.8,
    streaming: 9.6,
    features: ["No Logs", "6,000+ Servers", "111 Countries", "Double VPN", "Threat Protection", "Meshnet"],
    badge: "Best Value for Money",
    badgeTr: "En İyi Fiyat/Performans",
    badgeColor: "bg-[#2563eb]",
  },
  {
    rank: 3,
    name: "Surfshark",
    logo: "SS",
    rating: 9.5,
    description: "Budget-friendly VPN with unlimited device connections. Great for families and small businesses. Includes CleanWeb ad blocker and MultiHop for extra security.",
    descriptionTr: "Sınırsız cihaz bağlantısına sahip bütçe dostu VPN. Aileler ve küçük işletmeler için ideal. CleanWeb reklam engelleyici ve ekstra güvenlik için MultiHop dahil.",
    price: "$2.19",
    originalPrice: "$12.95",
    discount: "82% OFF + 2 Months Free",
    moneyBack: "30-day",
    speeds: 9.2,
    security: 9.4,
    streaming: 9.3,
    features: ["Unlimited Devices", "No Logs", "3,200+ Servers", "CleanWeb", "MultiHop", "Camouflage Mode"],
    badge: "Best Budget VPN",
    badgeTr: "En İyi Bütçe VPN'i",
    badgeColor: "bg-[#10b981]",
  },
  {
    rank: 4,
    name: "CyberGhost",
    logo: "CG",
    rating: 9.2,
    description: "User-friendly VPN with the largest server network. Dedicated streaming and torrenting servers. 45-day money-back guarantee — the longest in the industry.",
    descriptionTr: "En geniş sunucu ağına sahip kullanıcı dostu VPN. Özel yayın ve torrent sunucuları. Sektördeki en uzun süre olan 45 günlük para iade garantisi.",
    price: "$2.03",
    originalPrice: "$12.99",
    discount: "84% OFF + 4 Months Free",
    moneyBack: "45-day",
    speeds: 8.8,
    security: 9.0,
    streaming: 9.1,
    features: ["No Logs", "11,500+ Servers", "100 Countries", "Streaming Optimized", "45-Day Guarantee", "Wi-Fi Protection"],
  },
  {
    rank: 5,
    name: "Private Internet Access",
    logo: "PIA",
    rating: 8.9,
    description: "Proven no-log VPN with the most servers worldwide. Fully open-source apps, advanced customization options, and one of the most affordable long-term plans available.",
    descriptionTr: "Dünya genelinde en fazla sunucuya sahip kanıtlanmış kayıt tutmayan VPN. Tamamen açık kaynak uygulamalar, gelişmiş özelleştirme seçenekleri ve en uygun fiyatlı uzun vadeli planlardan biri.",
    price: "$2.03",
    originalPrice: "$11.95",
    discount: "83% OFF + 4 Months Free",
    moneyBack: "30-day",
    speeds: 8.5,
    security: 9.2,
    streaming: 8.4,
    features: ["Open Source", "35,000+ Servers", "91 Countries", "No Logs (Proven)", "Ad Blocker", "Port Forwarding"],
  },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />

      <section id="best-vpns" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
              {t("best.title")}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t("best.subtitle")}
            </p>
            <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-400">
              <span>{t("best.updated")}</span>
              <span>|</span>
              <span>{t("best.tested")}</span>
              <span>|</span>
              <span>{t("best.speedtests")}</span>
            </div>
          </div>

          <div className="space-y-5" id="reviews">
            {vpnData.map((vpn) => (
              <VpnCard key={vpn.rank} vpn={vpn} />
            ))}
          </div>
        </div>
      </section>

      <ComparisonTable />
      <GuideCards />
      <WhyTrustUs />
      <DealsSection />

      <section className="py-16 bg-[#f9fafb]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 text-center">
            {t("faq.title")}
          </h2>
          <div className="space-y-4">
            {[
              { q: t("faq.q1"), a: t("faq.a1") },
              { q: t("faq.q2"), a: t("faq.a2") },
              { q: t("faq.q3"), a: t("faq.a3") },
              { q: t("faq.q4"), a: t("faq.a4") },
              { q: t("faq.q5"), a: t("faq.a5") },
            ].map((faq) => (
              <details
                key={faq.q}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden group"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-gray-900 hover:text-[#2563eb] transition-colors">
                  {faq.q}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
