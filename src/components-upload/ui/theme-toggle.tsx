"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { Sun, Moon, Monitor, Check } from "lucide-react";

type ThemeMode = "light" | "dark" | "system";

const themes: { mode: ThemeMode; icon: React.ElementType; label: string }[] = [
  { mode: "light", icon: Sun, label: "Licht" },
  { mode: "dark", icon: Moon, label: "Donker" },
  { mode: "system", icon: Monitor, label: "Systeem" },
];

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const effectiveTheme = mode === "system" ? getSystemTheme() : mode;
  
  root.classList.remove("light", "dark");
  root.classList.add(effectiveTheme);
}

// Helper for localStorage with useSyncExternalStore
function getThemeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "system";
  const stored = localStorage.getItem("veenmediq-theme") as ThemeMode;
  return stored && ["light", "dark", "system"].includes(stored) ? stored : "system";
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

// Helper for client-side check
function getClientSnapshot(): boolean {
  return true;
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribeToClient(callback: () => void) {
  // No-op for client check
  return () => {};
}

export function ThemeToggle() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Check if we're on client
  const isClient = useSyncExternalStore(
    subscribeToClient,
    getClientSnapshot,
    getServerSnapshot
  );
  
  // Use useSyncExternalStore for localStorage access
  const currentTheme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    () => "system" // Server snapshot
  );

  // Apply theme on client
  useEffect(() => {
    if (isClient) {
      applyTheme(currentTheme);
    }
  }, [isClient, currentTheme]);

  // Listen for system theme changes
  useEffect(() => {
    if (!isClient) return;
    
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    
    const handleChange = () => {
      if (currentTheme === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [isClient, currentTheme]);

  const handleThemeChange = useCallback((mode: ThemeMode) => {
    localStorage.setItem("veenmediq-theme", mode);
    window.dispatchEvent(new Event("storage"));
    applyTheme(mode);
    setIsOpen(false);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".theme-toggle-container")) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isOpen]);

  // Don't render until on client to avoid hydration mismatch
  if (!isClient) {
    return (
      <div className="w-9 h-9 rounded-lg bg-[#F7FAFC] animate-pulse" />
    );
  }

  const currentThemeData = themes.find(t => t.mode === currentTheme) || themes[0];
  const effectiveTheme = currentTheme === "system" ? getSystemTheme() : currentTheme;

  return (
    <div className="relative theme-toggle-container">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
          effectiveTheme === "dark" 
            ? "bg-slate-700 hover:bg-slate-600 text-yellow-300" 
            : "bg-[#F7FAFC] hover:bg-[#E6EEF3] text-[#2F3A40]"
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Huidig thema: ${currentThemeData.label}`}
      >
        <currentThemeData.icon className="h-5 w-5" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className={`absolute top-full right-0 mt-2 w-40 rounded-xl shadow-xl border p-2 z-50 ${
                effectiveTheme === "dark" 
                  ? "bg-slate-800 border-slate-700" 
                  : "bg-white border-[#E6EEF3]"
              }`}
            >
              {themes.map((theme) => {
                const isActive = currentTheme === theme.mode;
                return (
                  <motion.button
                    key={theme.mode}
                    onClick={() => handleThemeChange(theme.mode)}
                    whileHover={{ x: 4 }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? effectiveTheme === "dark"
                          ? "bg-[#00A7A5]/20 text-[#00A7A5]"
                          : "bg-[#0F4C81]/10 text-[#0F4C81]"
                        : effectiveTheme === "dark"
                          ? "hover:bg-slate-700 text-slate-200"
                          : "hover:bg-[#F7FAFC] text-[#2F3A40]"
                    }`}
                  >
                    <theme.icon className={`h-4 w-4 ${
                      isActive 
                        ? effectiveTheme === "dark" ? "text-[#00A7A5]" : "text-[#0F4C81]"
                        : effectiveTheme === "dark" ? "text-slate-400" : "text-[#5a6872]"
                    }`} />
                    <span className="text-sm font-medium flex-1 text-left">{theme.label}</span>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        <Check className={`h-4 w-4 ${
                          effectiveTheme === "dark" ? "text-[#00A7A5]" : "text-[#0F4C81]"
                        }`} />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
              
              {/* System theme indicator */}
              {currentTheme === "system" && (
                <div className={`mt-2 pt-2 border-t text-center text-xs ${
                  effectiveTheme === "dark" 
                    ? "border-slate-700 text-slate-500" 
                    : "border-[#E6EEF3] text-[#5a6872]"
                }`}>
                  Systeem: {effectiveTheme === "dark" ? "Donker" : "Licht"}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
