"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

const languages = [
  {
    code: "en" as const,
    label: "English",
    flag: (
      <svg viewBox="0 0 60 30" className="w-6 h-4 rounded-sm shadow-sm">
        <clipPath id="enClip"><rect width="60" height="30" /></clipPath>
        <g clipPath="url(#enClip)">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
        </g>
      </svg>
    ),
  },
  {
    code: "tr" as const,
    label: "Türkçe",
    flag: (
      <svg viewBox="0 0 60 40" className="w-6 h-4 rounded-sm shadow-sm">
        <rect width="60" height="40" fill="#E30A17" />
        <circle cx="23" cy="20" r="10" fill="#fff" />
        <circle cx="26" cy="20" r="8" fill="#E30A17" />
        <polygon
          points="35,20 29.09,22.35 31.18,16.18 28.82,22.18 34.91,19.18"
          fill="#fff"
          transform="rotate(18, 33, 20)"
        />
      </svg>
    ),
  },
];

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  const selected = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full px-2.5 py-1.5 text-sm transition-all"
      >
        {selected.flag}
        <span className="hidden sm:inline text-xs">{selected.code.toUpperCase()}</span>
        <svg
          className={`w-3 h-3 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-left hover:bg-white/10 transition-colors ${
                lang === l.code ? "bg-white/5 text-white" : "text-gray-300"
              }`}
            >
              {l.flag}
              <span>{l.label}</span>
              {lang === l.code && (
                <svg className="w-4 h-4 text-[#10b981] ml-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
