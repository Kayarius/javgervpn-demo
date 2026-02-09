"use client";

import { useLanguage } from "../context/LanguageContext";

export default function GuideCards() {
  const { t } = useLanguage();

  const guides = [
    { titleKey: "guides.netflix.title", descKey: "guides.netflix.desc", icon: "\uD83D\uDCFA", tagKey: "tag.streaming", tagColor: "bg-purple-100 text-purple-700 border-purple-200" },
    { titleKey: "guides.turkey.title", descKey: "guides.turkey.desc", icon: "\uD83C\uDDF9\uD83C\uDDF7", tagKey: "tag.country", tagColor: "bg-red-100 text-red-700 border-red-200" },
    { titleKey: "guides.iphone.title", descKey: "guides.iphone.desc", icon: "\uD83D\uDCF1", tagKey: "tag.device", tagColor: "bg-blue-100 text-blue-700 border-blue-200" },
    { titleKey: "guides.cheap.title", descKey: "guides.cheap.desc", icon: "\uD83D\uDCB0", tagKey: "tag.budget", tagColor: "bg-green-100 text-green-700 border-green-200" },
    { titleKey: "guides.nolog.title", descKey: "guides.nolog.desc", icon: "\uD83D\uDD12", tagKey: "tag.privacy", tagColor: "bg-yellow-100 text-yellow-700 border-yellow-200" },
    { titleKey: "guides.fast.title", descKey: "guides.fast.desc", icon: "\u26A1", tagKey: "tag.speed", tagColor: "bg-orange-100 text-orange-700 border-orange-200" },
  ];

  return (
    <section id="guides" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">{t("guides.title")}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t("guides.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((guide) => (
            <a
              key={guide.titleKey}
              href="#"
              className="group block bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-[#2563eb]/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{guide.icon}</div>
                <div className="flex-1">
                  <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full border mb-2 ${guide.tagColor}`}>
                    {t(guide.tagKey)}
                  </span>
                  <h3 className="font-bold text-gray-900 group-hover:text-[#2563eb] transition-colors mb-1">
                    {t(guide.titleKey)}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{t(guide.descKey)}</p>
                </div>
              </div>
              <div className="mt-3 text-sm font-medium text-[#2563eb] flex items-center gap-1">
                {t("guides.readGuide")}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
