"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Bell, ArrowRight, Calendar, Sparkles } from "lucide-react";
import Link from "next/link";

const newsItems = [
  {
    id: 1,
    text: "Nieuwe bedhekhoes Evario nu beschikbaar - Speciaal ontwikkeld voor moderne zorginstellingen",
    link: "/product/bedhekhoes-evario",
    badge: "Nieuw",
    badgeColor: "#00B0CA",
    date: "2026-01-15",
  },
  {
    id: 2,
    text: "VeenMediq levert 150 LF-Hoezen aan Amsterdam UMC - Succesvolle implementatie IC-afdeling",
    link: "/product/lf-transferhoes",
    badge: "Levering",
    badgeColor: "#008b9f",
    date: "2026-01-10",
  },
  {
    id: 3,
    text: "Stageplaatsen beschikbaar! Word onderdeel van ons team - SBB Erkend Leerbedrijf",
    link: "/erkend-leerbedrijf",
    badge: "Vacature",
    badgeColor: "#6BC17E",
    date: "2026-01-08",
  },
  {
    id: 4,
    text: "CareConnect nu actief in regio Amsterdam - Coördinatie van complexe zorgsituaties",
    link: "/veencare",
    badge: "CareConnect",
    badgeColor: "#00B0CA",
    date: "2026-01-05",
  },
  {
    id: 5,
    text: "Training 'Ergonomisch Positioneren' nu ook incompany beschikbaar - 4 februari start",
    link: "/trainingen",
    badge: "Training",
    badgeColor: "#008b9f",
    date: "2026-01-03",
  },
];

export function NewsTicker() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || !isVisible) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, isVisible]);

  if (!isVisible) return null;

  const currentItem = newsItems[currentIndex];

  return (
    <div className="bg-gradient-to-r from-[#00B0CA] via-[#008b9f] to-[#00B0CA] text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJ3aGl0ZSIgZmlsbC1vcGFjaXR5PSIwLjMiLz48L3N2Zz4=')] animate-pulse" />
      </div>

      <div className="container mx-auto px-4">
        <div 
          className="flex items-center gap-4 py-3"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Bell icon */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Bell className="h-5 w-5 animate-swing" />
            <span className="font-bold text-sm hidden sm:inline">NIEUWS:</span>
          </div>

          {/* News content */}
          <div className="flex-1 overflow-hidden relative h-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center"
              >
                <Link 
                  href={currentItem.link}
                  className="flex items-center gap-3 hover:underline group"
                >
                  <span 
                    className="px-2 py-0.5 rounded-full text-xs font-bold uppercase"
                    style={{ backgroundColor: currentItem.badgeColor }}
                  >
                    {currentItem.badge}
                  </span>
                  <span className="text-sm md:text-base line-clamp-1">
                    {currentItem.text}
                  </span>
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicators */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {newsItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'bg-white w-4' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {/* Close button */}
          <button
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 p-1 hover:bg-white/20 rounded transition-colors"
            aria-label="Sluit nieuwsbalk"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-white/50"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 5, ease: "linear" }}
        key={currentIndex}
      />
    </div>
  );
}

// Compact version for inline use
export function NewsTickerCompact() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const currentItem = newsItems[currentIndex];

  return (
    <div className="flex items-center gap-3 overflow-hidden">
      <Sparkles className="h-4 w-4 text-[#00B0CA] flex-shrink-0" />
      <AnimatePresence mode="wait">
        <motion.span
          key={currentItem.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="text-sm text-gray-600 dark:text-gray-300 truncate"
        >
          {currentItem.text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
