"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#2563eb] rounded-lg flex items-center justify-center font-bold text-sm">JV</div>
              <span className="text-xl font-bold">Javger<span className="text-[#2563eb]">VPN</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{t("footer.desc")}</p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">{t("footer.bestVpns")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Best VPN Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best VPN for Netflix</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best VPN for Streaming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Free VPNs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cheapest VPNs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">{t("footer.vpnReviews")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">ExpressVPN Review</a></li>
              <li><a href="#" className="hover:text-white transition-colors">NordVPN Review</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Surfshark Review</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CyberGhost Review</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PIA Review</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">{t("footer.about")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.aboutUs")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.howWeTest")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.editorial")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.privacy")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t("footer.contact")}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10">
          <p className="text-xs text-gray-500 leading-relaxed mb-4">
            <strong className="text-gray-400">{t("footer.affiliateDisclosure")}</strong> {t("footer.disclosure")}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
            <span>&copy; 2025 JavgerVPN.com. {t("footer.rights")}</span>
            <span>{t("footer.madeWith")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
