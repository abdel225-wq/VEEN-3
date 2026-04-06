"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'nl' | 'en' | 'tr';

interface Translations {
  [key: string]: {
    nl: string;
    en: string;
    tr: string;
  };
}

export const translations: Translations = {
  // Navigation
  "nav.producten": { nl: "Producten", en: "Products", tr: "Ürünler" },
  "nav.oplossingen": { nl: "Oplossingen", en: "Solutions", tr: "Çözümler" },
  "nav.team": { nl: "Team", en: "Team", tr: "Ekip" },
  "nav.trainingen": { nl: "Trainingen", en: "Training", tr: "Eğitimler" },
  "nav.vacatures": { nl: "Vacatures", en: "Vacancies", tr: "İş İlanları" },
  "nav.contact": { nl: "Contact", en: "Contact", tr: "İletişim" },
  "nav.offerte": { nl: "Offerte", en: "Quote", tr: "Teklif" },
  
  // Hero
  "hero.title": { nl: "Innovatie. Zorg. Vooruit.", en: "Innovation. Care. Progress.", tr: "İnovasyon. Bakım. İlerleme." },
  "hero.subtitle": { nl: "Professionele zorgproducten voor instelling en thuis", en: "Professional care products for institutions and home", tr: "Kurum ve ev için profesyonel bakım ürünleri" },
  "hero.discover": { nl: "Ontdek onze producten", en: "Discover our products", tr: "Ürünlerimizi keşfedin" },
  
  // Categories
  "categories.title": { nl: "Productcategorieën", en: "Product Categories", tr: "Ürün Kategorileri" },
  "categories.subtitle": { nl: "Ontdek ons volledige assortiment zorgproducten", en: "Discover our full range of care products", tr: "Bakım ürünlerimizin tamamını keşfedin" },
  
  // Products
  "products.popular": { nl: "Populaire Producten", en: "Popular Products", tr: "Popüler Ürünler" },
  "products.bestsellers": { nl: "Bestsellers", en: "Bestsellers", tr: "En Çok Satanlar" },
  "products.view": { nl: "Bekijk product", en: "View product", tr: "Ürünü görüntüle" },
  
  // B2B/B2C
  "b2b.title": { nl: "Voor Elke Situatie", en: "For Every Situation", tr: "Her Durum İçin" },
  "b2b.institutions": { nl: "Voor Instellingen", en: "For Institutions", tr: "Kurumlar İçin" },
  "b2b.home": { nl: "Voor Thuis", en: "For Home", tr: "Ev İçin" },
  "b2b.hospitals": { nl: "B2B & Ziekenhuizen", en: "B2B & Hospitals", tr: "B2B & Hastaneler" },
  "b2b.homecare": { nl: "Thuiszorg & Particulieren", en: "Home Care & Individuals", tr: "Ev Bakımı & Bireyler" },
  
  // Stats
  "stats.title": { nl: "Onze Cijfers", en: "Our Numbers", tr: "Rakamlarımız" },
  "stats.clients": { nl: "Tevreden klanten", en: "Satisfied clients", tr: "Memnun müşteriler" },
  "stats.products": { nl: "Producten", en: "Products", tr: "Ürünler" },
  "stats.experience": { nl: "Jaar ervaring", en: "Years experience", tr: "Yıl deneyim" },
  
  // Team
  "team.title": { nl: "Ons Team", en: "Our Team", tr: "Ekibimiz" },
  "team.subtitle": { nl: "Professionals met passie voor zorg", en: "Professionals with passion for care", tr: "Bakım tutkusu olan profesyoneller" },
  
  // Contact
  "contact.title": { nl: "Contact", en: "Contact", tr: "İletişim" },
  "contact.name": { nl: "Naam", en: "Name", tr: "İsim" },
  "contact.email": { nl: "E-mail", en: "Email", tr: "E-posta" },
  "contact.message": { nl: "Bericht", en: "Message", tr: "Mesaj" },
  "contact.send": { nl: "Versturen", en: "Send", tr: "Gönder" },
  
  // Footer
  "footer.rights": { nl: "Alle rechten voorbehouden", en: "All rights reserved", tr: "Tüm hakları saklıdır" },
  "footer.privacy": { nl: "Privacy", en: "Privacy", tr: "Gizlilik" },
  "footer.terms": { nl: "Voorwaarden", en: "Terms", tr: "Şartlar" },
  
  // Accessibility
  "accessibility.dyslexia": { nl: "Dyslexie modus", en: "Dyslexia mode", tr: "Disleksi modu" },
  "accessibility.adhd": { nl: "ADHD modus", en: "ADHD mode", tr: "ADHD modu" },
  "accessibility.highContrast": { nl: "Hoog contrast", en: "High contrast", tr: "Yüksek kontrast" },
  "accessibility.largerText": { nl: "Grotere tekst", en: "Larger text", tr: "Daha büyük metin" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('nl');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved && ['nl', 'en', 'tr'].includes(saved)) {
      setLanguage(saved);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.nl;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function getLanguageName(lang: Language): string {
  const names: Record<Language, string> = {
    nl: 'Nederlands',
    en: 'English',
    tr: 'Türkçe',
  };
  return names[lang];
}

export function getLanguageFlag(lang: Language): string {
  const flags: Record<Language, string> = {
    nl: '🇳🇱',
    en: '🇬🇧',
    tr: '🇹🇷',
  };
  return flags[lang];
}
