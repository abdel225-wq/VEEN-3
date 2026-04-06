"use client";

import { useState, useRef, useEffect } from "react";
import { Accessibility, X, Type, Contrast, Eye, Sparkles, RotateCcw } from "lucide-react";
import { useAccessibility } from "@/lib/accessibility";
import { motion, AnimatePresence } from "framer-motion";

export function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    settings,
    toggleDyslexiaMode,
    toggleAdhdMode,
    toggleHighContrast,
    toggleLargerText,
    toggleReducedMotion,
    resetSettings,
  } = useAccessibility();

  const activeCount = Object.values(settings).filter(Boolean).length;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 ${
          activeCount > 0 
            ? 'bg-[#00B0CA] text-white' 
            : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-white border border-gray-200 dark:border-slate-700'
        }`}
        aria-label="Accessibility settings"
      >
        <Accessibility className="h-6 w-6" />
        {activeCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#008b9f] text-white text-xs rounded-full flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -400, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-900 shadow-2xl z-50 overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center">
                    <Accessibility className="h-5 w-5 text-[#00B0CA]" />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900 dark:text-white">Toegankelijkheid</h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Pas de weergave aan</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              {/* Options */}
              <div className="p-4 space-y-3">
                {/* Dyslexia Mode */}
                <button
                  onClick={toggleDyslexiaMode}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                    settings.dyslexiaMode
                      ? 'border-[#00B0CA] bg-[#00B0CA]/5'
                      : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    settings.dyslexiaMode ? 'bg-[#00B0CA] text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-white'
                  }`}>
                    <Type className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Dyslexie Modus</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      OpenDyslexic lettertype, grotere regelafstand
                    </p>
                  </div>
                  {settings.dyslexiaMode && (
                    <div className="w-6 h-6 rounded-full bg-[#00B0CA] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>

                {/* ADHD Mode */}
                <button
                  onClick={toggleAdhdMode}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                    settings.adhdMode
                      ? 'border-[#00B0CA] bg-[#00B0CA]/5'
                      : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    settings.adhdMode ? 'bg-[#00B0CA] text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-white'
                  }`}>
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">ADHD Modus</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Minder afleiding, focus modus, minder animaties
                    </p>
                  </div>
                  {settings.adhdMode && (
                    <div className="w-6 h-6 rounded-full bg-[#00B0CA] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>

                {/* High Contrast */}
                <button
                  onClick={toggleHighContrast}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                    settings.highContrast
                      ? 'border-[#00B0CA] bg-[#00B0CA]/5'
                      : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    settings.highContrast ? 'bg-[#00B0CA] text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-white'
                  }`}>
                    <Contrast className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Hoog Contrast</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Verhoogd contrast voor betere leesbaarheid
                    </p>
                  </div>
                  {settings.highContrast && (
                    <div className="w-6 h-6 rounded-full bg-[#00B0CA] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>

                {/* Larger Text */}
                <button
                  onClick={toggleLargerText}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                    settings.largerText
                      ? 'border-[#00B0CA] bg-[#00B0CA]/5'
                      : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    settings.largerText ? 'bg-[#00B0CA] text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-white'
                  }`}>
                    <Eye className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Grotere Tekst</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Vergroot alle tekst 25%
                    </p>
                  </div>
                  {settings.largerText && (
                    <div className="w-6 h-6 rounded-full bg-[#00B0CA] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>

                {/* Reduced Motion */}
                <button
                  onClick={toggleReducedMotion}
                  className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                    settings.reducedMotion
                      ? 'border-[#00B0CA] bg-[#00B0CA]/5'
                      : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    settings.reducedMotion ? 'bg-[#00B0CA] text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-white'
                  }`}>
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728M5.636 18.364a9 9 0 010-12.728" />
                    </svg>
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Minder Animaties</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Verminder beweging op de pagina
                    </p>
                  </div>
                  {settings.reducedMotion && (
                    <div className="w-6 h-6 rounded-full bg-[#00B0CA] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>
              </div>

              {/* Reset Button */}
              <div className="p-4 border-t border-gray-200 dark:border-slate-700">
                <button
                  onClick={resetSettings}
                  className="w-full py-3 px-4 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset alle instellingen
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
