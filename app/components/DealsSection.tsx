"use client";

import { useLanguage } from "../context/LanguageContext";

export default function DealsSection() {
  const { t } = useLanguage();

  const deals = [
    { name: "NordVPN", discount: "74% OFF", price: "$3.09", original: "$11.99", extra: "+ 3 Months Free", extraTr: "+ 3 Ay Ücretsiz", color: "from-[#3b82f6] to-[#1d4ed8]", link: "https://nordvpn.com" },
    { name: "Surfshark", discount: "82% OFF", price: "$2.19", original: "$12.95", extra: "+ 2 Months Free", extraTr: "+ 2 Ay Ücretsiz", color: "from-[#06b6d4] to-[#0891b2]", link: "https://surfshark.com" },
    { name: "ExpressVPN", discount: "49% OFF", price: "$6.67", original: "$12.95", extra: "+ 3 Months Free", extraTr: "+ 3 Ay Ücretsiz", color: "from-[#10b981] to-[#059669]", link: "https://www.expressvpn.com" },
  ];

  const { lang } = useLanguage();

  return (
    <section id="deals" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">{t("deals.title")}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t("deals.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {deals.map((deal) => (
            <div key={deal.name} className={`bg-gradient-to-br ${deal.color} text-white rounded-xl p-6 relative overflow-hidden`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-6 -translate-x-6" />

              <div className="relative">
                <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">{deal.discount}</span>
                <h3 className="text-xl font-bold mb-1">{deal.name}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-extrabold">{deal.price}</span>
                  <span className="text-sm opacity-80">/month</span>
                </div>
                <div className="text-sm opacity-70 line-through mb-1">{deal.original}/month</div>
                <div className="text-sm font-medium text-white/90 mb-4">{lang === "tr" ? deal.extraTr : deal.extra}</div>

                <a href={deal.link} target="_blank" rel="noopener noreferrer" className="block w-full bg-white text-gray-900 text-center font-bold py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                  {t("deals.claim")}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
