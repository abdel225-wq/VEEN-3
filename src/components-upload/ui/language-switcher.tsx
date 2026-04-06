"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, Check } from "lucide-react";
import { useLanguage, getLanguageName, getLanguageFlag, Language } from "@/lib/i18n";

const languages: Language[] = ['nl', 'en', 'tr'];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
      >
        <Globe className="h-5 w-5 text-gray-600 dark:text-white" />
        <span className="text-sm font-medium text-gray-700 dark:text-white hidden sm:inline">
          {getLanguageFlag(language)} {getLanguageName(language)}
        </span>
        <span className="text-sm sm:hidden">
          {getLanguageFlag(language)}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden z-50">
          <div className="py-2">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  setLanguage(lang);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors ${
                  language === lang ? 'bg-[#00B0CA]/10' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{getLanguageFlag(lang)}</span>
                  <span className={`font-medium ${language === lang ? 'text-[#00B0CA]' : 'text-gray-700 dark:text-white'}`}>
                    {getLanguageName(lang)}
                  </span>
                </div>
                {language === lang && (
                  <Check className="h-5 w-5 text-[#00B0CA]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
