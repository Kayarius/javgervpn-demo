"use client";

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="bg-[#1a1a2e] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2563eb] rounded-lg flex items-center justify-center font-bold text-sm">
              JV
            </div>
            <span className="text-xl font-bold">
              Javger<span className="text-[#2563eb]">VPN</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#best-vpns" className="hover:text-[#2563eb] transition-colors">{t("nav.bestVpns")}</a>
            <a href="#comparisons" className="hover:text-[#2563eb] transition-colors">{t("nav.compare")}</a>
            <a href="#reviews" className="hover:text-[#2563eb] transition-colors">{t("nav.reviews")}</a>
            <a href="#guides" className="hover:text-[#2563eb] transition-colors">{t("nav.guides")}</a>
            <a href="#deals" className="hover:text-[#2563eb] transition-colors">{t("nav.deals")}</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-white/10 rounded-full px-3 py-1.5">
              <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder={t("nav.search")}
                className="bg-transparent text-sm text-white placeholder-gray-400 outline-none w-32"
              />
            </div>

            <LanguageSwitcher />

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-white/10 pt-3 flex flex-col gap-3 text-sm">
            <a href="#best-vpns" className="hover:text-[#2563eb]">{t("nav.bestVpns")}</a>
            <a href="#comparisons" className="hover:text-[#2563eb]">{t("nav.compare")}</a>
            <a href="#reviews" className="hover:text-[#2563eb]">{t("nav.reviews")}</a>
            <a href="#guides" className="hover:text-[#2563eb]">{t("nav.guides")}</a>
            <a href="#deals" className="hover:text-[#2563eb]">{t("nav.deals")}</a>
          </nav>
        )}
      </div>
    </header>
  );
}
