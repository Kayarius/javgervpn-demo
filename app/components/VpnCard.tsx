"use client";

import { useLanguage } from "../context/LanguageContext";
import { getVpnLink } from "../data/vpnLinks";

interface VpnData {
  rank: number;
  name: string;
  logo: string;
  rating: number;
  description: string;
  descriptionTr: string;
  price: string;
  originalPrice: string;
  discount: string;
  moneyBack: string;
  speeds: number;
  security: number;
  streaming: number;
  features: string[];
  badge?: string;
  badgeTr?: string;
  badgeColor?: string;
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <svg key={`full-${i}`} className="w-4 h-4 text-[#f59e0b]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {hasHalf && (
        <svg className="w-4 h-4 text-[#f59e0b]" fill="currentColor" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="halfGrad">
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#d1d5db" />
            </linearGradient>
          </defs>
          <path fill="url(#halfGrad)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <svg key={`empty-${i}`} className="w-4 h-4 text-[#d1d5db]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ProgressBar({ label, value }: { label: string; value: number }) {
  const color =
    value >= 9 ? "bg-[#10b981]" : value >= 7 ? "bg-[#2563eb]" : value >= 5 ? "bg-[#f59e0b]" : "bg-[#ef4444]";

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 text-gray-500">{label}</span>
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value * 10}%` }} />
      </div>
      <span className="w-6 text-right font-semibold text-gray-700">{value}</span>
    </div>
  );
}

export default function VpnCard({ vpn }: { vpn: VpnData }) {
  const { lang, t } = useLanguage();
  const link = getVpnLink(vpn.name);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {vpn.badge && (
        <div className={`${vpn.badgeColor || "bg-[#2563eb]"} text-white text-xs font-bold text-center py-1.5 px-4`}>
          {lang === "tr" && vpn.badgeTr ? vpn.badgeTr : vpn.badge}
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-5">
          <div className="flex items-center lg:flex-col lg:items-center gap-4 lg:gap-2 lg:min-w-[100px]">
            <span className="text-3xl font-extrabold text-[#2563eb]">#{vpn.rank}</span>
            <div className="w-20 h-12 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100 text-xl font-bold text-[#1a1a2e]">
              {vpn.logo}
            </div>
            <div className="lg:text-center">
              <h3 className="text-lg font-bold text-gray-900">{vpn.name}</h3>
              <div className="flex items-center gap-1 mt-0.5">
                <StarRating rating={vpn.rating} />
                <span className="text-sm font-semibold text-gray-700 ml-1">{vpn.rating}</span>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-sm text-gray-600 mb-3">
              {lang === "tr" ? vpn.descriptionTr : vpn.description}
            </p>

            <div className="space-y-1.5 mb-3">
              <ProgressBar label={t("vpn.speed")} value={vpn.speeds} />
              <ProgressBar label={t("vpn.security")} value={vpn.security} />
              <ProgressBar label={t("vpn.streaming")} value={vpn.streaming} />
            </div>

            <div className="flex flex-wrap gap-2">
              {vpn.features.map((f) => (
                <span
                  key={f}
                  className="inline-flex items-center gap-1 text-xs bg-[#f0fdf4] text-[#059669] px-2 py-1 rounded-full border border-[#bbf7d0]"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:min-w-[180px] flex flex-row lg:flex-col items-center lg:items-stretch gap-3 lg:gap-2 border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-5">
            <div className="text-center lg:text-right">
              {vpn.discount && (
                <span className="inline-block bg-[#fef3c7] text-[#92400e] text-xs font-bold px-2 py-0.5 rounded-full mb-1">
                  {vpn.discount}
                </span>
              )}
              <div className="flex items-baseline gap-1 justify-center lg:justify-end">
                <span className="text-2xl font-extrabold text-gray-900">{vpn.price}</span>
                <span className="text-xs text-gray-500">/mo</span>
              </div>
              <div className="text-xs text-gray-400 line-through">{vpn.originalPrice}/mo</div>
            </div>

            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#ef4444] hover:bg-[#dc2626] text-white text-center font-bold py-2.5 px-6 rounded-lg text-sm transition-colors"
            >
              {t("vpn.visitWebsite")}
            </a>

            <div className="text-center">
              <span className="text-xs text-gray-400">{vpn.moneyBack} {t("vpn.moneyBack")}</span>
            </div>

            <a href={link} target="_blank" rel="noopener noreferrer" className="block text-center text-xs text-[#2563eb] hover:underline font-medium">
              {t("vpn.readReview")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
