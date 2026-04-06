"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  Settings, 
  Sun, 
  Moon, 
  Monitor, 
  Eye,
  X,
  Type
} from "lucide-react";

type Theme = "light" | "dark" | "system";

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "system";
    return (localStorage.getItem("veenmediq-theme") as Theme) || "system";
  });
  const [dyslexiaMode, setDyslexiaMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("veenmediq-dyslexia") === "true";
  });

  // Apply theme function
  const applyTheme = useCallback((newTheme: Theme) => {
    const root = document.documentElement;
    
    if (newTheme === "system") {
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", systemDark);
    } else {
      root.classList.toggle("dark", newTheme === "dark");
    }
  }, []);

  // Apply initial theme and dyslexia mode on mount
  useEffect(() => {
    applyTheme(theme);
    
    if (dyslexiaMode) {
      document.documentElement.classList.add("dyslexia-mode");
    }
  }, []);

  const handleThemeChange = useCallback((newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("veenmediq-theme", newTheme);
    applyTheme(newTheme);
  }, [applyTheme]);

  const handleDyslexiaToggle = useCallback(() => {
    const newMode = !dyslexiaMode;
    setDyslexiaMode(newMode);
    localStorage.setItem("veenmediq-dyslexia", String(newMode));
    
    if (newMode) {
      document.documentElement.classList.add("dyslexia-mode");
    } else {
      document.documentElement.classList.remove("dyslexia-mode");
    }
  }, [dyslexiaMode]);

  // Listen for system theme changes
  useEffect(() => {
    if (theme !== "system") return;
    
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyTheme("system");
    
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme, applyTheme]);

  return (
    <>
      {/* Settings Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/90 dark:bg-slate-800/90 shadow-lg border border-gray-200 dark:border-slate-700 hover:shadow-xl transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open instellingen"
      >
        <Settings className="h-5 w-5 text-[#1ABC9C]" />
      </motion.button>

      {/* Settings Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 dark:bg-black/40 z-50"
            />
            
            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 z-50 settings-panel shadow-2xl border-l border-gray-200 dark:border-slate-700"
            >
              <div className="p-6 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#1ABC9C]" />
                    Instellingen
                  </h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                {/* Theme Section */}
                <div className="space-y-4 mb-8">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <Sun className="h-4 w-4" />
                    Weergave
                  </h3>
                  
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: "light" as Theme, icon: Sun, label: "Licht" },
                      { value: "dark" as Theme, icon: Moon, label: "Donker" },
                      { value: "system" as Theme, icon: Monitor, label: "Systeem" },
                    ].map((option) => (
                      <motion.button
                        key={option.value}
                        onClick={() => handleThemeChange(option.value)}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                          theme === option.value
                            ? "border-[#1ABC9C] bg-[#1ABC9C]/10"
                            : "border-gray-200 dark:border-slate-700 hover:border-[#1ABC9C]/50"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <option.icon className={`h-5 w-5 ${
                          theme === option.value ? "text-[#1ABC9C]" : "text-gray-500"
                        }`} />
                        <span className={`text-xs font-medium ${
                          theme === option.value ? "text-[#1ABC9C]" : "text-gray-600 dark:text-gray-400"
                        }`}>
                          {option.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Accessibility Section */}
                <div className="space-y-4 mb-8">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Toegankelijkheid
                  </h3>
                  
                  {/* Dyslexia Toggle */}
                  <motion.button
                    onClick={handleDyslexiaToggle}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      dyslexiaMode
                        ? "border-[#E91E63] bg-[#E91E63]/10"
                        : "border-gray-200 dark:border-slate-700 hover:border-[#E91E63]/50"
                    }`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-center gap-3">
                      <Type className={`h-5 w-5 ${
                        dyslexiaMode ? "text-[#E91E63]" : "text-gray-500"
                      }`} />
                      <div className="text-left">
                        <div className={`font-medium ${
                          dyslexiaMode ? "text-[#E91E63]" : "text-gray-900 dark:text-white"
                        }`}>
                          Dyslexie modus
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Aangepast lettertype voor betere leesbaarheid
                        </div>
                      </div>
                    </div>
                    
                    {/* Toggle */}
                    <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      dyslexiaMode ? "bg-[#E91E63]" : "bg-gray-300 dark:bg-slate-600"
                    }`}>
                      <motion.div
                        className="w-4 h-4 rounded-full bg-white shadow"
                        animate={{ x: dyslexiaMode ? 24 : 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    </div>
                  </motion.button>
                </div>

                {/* Info */}
                <div className="mt-auto pt-6 border-t border-gray-200 dark:border-slate-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    Instellingen worden automatisch opgeslagen
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
