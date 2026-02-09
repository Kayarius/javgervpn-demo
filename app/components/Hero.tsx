"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
          <span className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse" />
          {t("hero.badge")}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-5 max-w-4xl mx-auto">
          {t("hero.title.1")}<span className="text-[#2563eb]">{t("hero.title.highlight")}</span>{t("hero.title.2")}
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          {t("hero.subtitle")}
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: t("hero.cat.overall"), icon: "\uD83C\uDFC6" },
            { label: t("hero.cat.streaming"), icon: "\uD83D\uDCFA" },
            { label: t("hero.cat.privacy"), icon: "\uD83D\uDD12" },
            { label: t("hero.cat.cheapest"), icon: "\uD83D\uDCB0" },
            { label: t("hero.cat.fastest"), icon: "\u26A1" },
          ].map((cat) => (
            <a
              key={cat.label}
              href="#best-vpns"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full px-4 py-2 text-sm transition-all"
            >
              <span>{cat.icon}</span>
              {cat.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#10b981]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t("hero.trust.tested")}
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#10b981]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t("hero.trust.independent")}
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#10b981]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t("hero.trust.updated")}
          </div>
        </div>
      </div>
    </section>
  );
}
