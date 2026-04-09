"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AccessibilitySettings {
  dyslexiaMode: boolean;
  adhdMode: boolean;
  highContrast: boolean;
  largerText: boolean;
  reducedMotion: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  toggleDyslexiaMode: () => void;
  toggleAdhdMode: () => void;
  toggleHighContrast: () => void;
  toggleLargerText: () => void;
  toggleReducedMotion: () => void;
  resetSettings: () => void;
}

const defaultSettings: AccessibilitySettings = {
  dyslexiaMode: false,
  adhdMode: false,
  highContrast: false,
  largerText: false,
  reducedMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);

  useEffect(() => {
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings({ ...defaultSettings, ...parsed });
      } catch (e) {
        // Invalid JSON, use defaults
      }
    }
  }, []);

  useEffect(() => {
    // Apply accessibility classes to document
    const root = document.documentElement;
    
    if (settings.dyslexiaMode) {
      root.classList.add('dyslexia-mode');
    } else {
      root.classList.remove('dyslexia-mode');
    }
    
    if (settings.adhdMode) {
      root.classList.add('adhd-mode');
    } else {
      root.classList.remove('adhd-mode');
    }
    
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    if (settings.largerText) {
      root.classList.add('larger-text');
    } else {
      root.classList.remove('larger-text');
    }
    
    if (settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    
    // Save to localStorage
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
  }, [settings]);

  const toggleDyslexiaMode = () => {
    setSettings(prev => ({ ...prev, dyslexiaMode: !prev.dyslexiaMode }));
  };

  const toggleAdhdMode = () => {
    setSettings(prev => ({ ...prev, adhdMode: !prev.adhdMode }));
  };

  const toggleHighContrast = () => {
    setSettings(prev => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const toggleLargerText = () => {
    setSettings(prev => ({ ...prev, largerText: !prev.largerText }));
  };

  const toggleReducedMotion = () => {
    setSettings(prev => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <AccessibilityContext.Provider value={{
      settings,
      toggleDyslexiaMode,
      toggleAdhdMode,
      toggleHighContrast,
      toggleLargerText,
      toggleReducedMotion,
      resetSettings,
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
