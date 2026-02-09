"use client";

import { useLanguage } from "../context/LanguageContext";
import { getVpnLink } from "../data/vpnLinks";

const vpnComparison = [
  { name: "ExpressVPN", overall: "9.8", speed: "Excellent", speedTr: "Mükemmel", servers: "3,000+", countries: "105", price: "$6.67", logging: "No Logs", loggingTr: "Kayıt Yok", netflix: true, torrenting: true },
  { name: "NordVPN", overall: "9.7", speed: "Excellent", speedTr: "Mükemmel", servers: "6,000+", countries: "111", price: "$3.09", logging: "No Logs", loggingTr: "Kayıt Yok", netflix: true, torrenting: true },
  { name: "Surfshark", overall: "9.5", speed: "Very Good", speedTr: "Çok İyi", servers: "3,200+", countries: "100", price: "$2.19", logging: "No Logs", loggingTr: "Kayıt Yok", netflix: true, torrenting: true },
  { name: "CyberGhost", overall: "9.2", speed: "Good", speedTr: "İyi", servers: "11,500+", countries: "100", price: "$2.03", logging: "No Logs", loggingTr: "Kayıt Yok", netflix: true, torrenting: true },
  { name: "PIA", overall: "8.9", speed: "Good", speedTr: "İyi", servers: "35,000+", countries: "91", price: "$2.03", logging: "No Logs", loggingTr: "Kayıt Yok", netflix: true, torrenting: true },
];

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-[#10b981] mx-auto" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}

export default function ComparisonTable() {
  const { lang, t } = useLanguage();

  return (
    <section id="comparisons" className="py-16 bg-[#f9fafb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">{t("table.title")}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t("table.subtitle")}</p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1a1a2e] text-white">
                <th className="text-left py-3 px-4 font-semibold">{t("table.provider")}</th>
                <th className="text-center py-3 px-4 font-semibold">{t("table.overall")}</th>
                <th className="text-center py-3 px-4 font-semibold">{t("table.speed")}</th>
                <th className="text-center py-3 px-4 font-semibold">{t("table.servers")}</th>
                <th className="text-center py-3 px-4 font-semibold">{t("table.countries")}</th>
                <th className="text-center py-3 px-4 font-semibold">{t("table.price")}</th>
                <th className="text-center py-3 px-4 font-semibold">{t("table.logging")}</th>
                <th className="text-center py-3 px-4 font-semibold">Netflix</th>
                <th className="text-center py-3 px-4 font-semibold">P2P</th>
                <th className="text-center py-3 px-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody>
              {vpnComparison.map((vpn, i) => (
                <tr
                  key={vpn.name}
                  className={`border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-[#f9fafb]"} hover:bg-blue-50/50 transition-colors`}
                >
                  <td className="py-3 px-4 font-bold text-gray-900">{vpn.name}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-block bg-[#10b981] text-white text-xs font-bold px-2 py-0.5 rounded-full">{vpn.overall}</span>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-600">{lang === "tr" ? vpn.speedTr : vpn.speed}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{vpn.servers}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{vpn.countries}</td>
                  <td className="py-3 px-4 text-center font-semibold text-gray-900">{vpn.price}/mo</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-xs bg-[#f0fdf4] text-[#059669] px-2 py-0.5 rounded-full border border-[#bbf7d0]">
                      {lang === "tr" ? vpn.loggingTr : vpn.logging}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">{vpn.netflix && <CheckIcon />}</td>
                  <td className="py-3 px-4 text-center">{vpn.torrenting && <CheckIcon />}</td>
                  <td className="py-3 px-4 text-center">
                    <a href={getVpnLink(vpn.name)} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                      {t("table.getDeal")}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
