"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, ChevronRight, ShoppingBag, GraduationCap, Building2, Heart, Sparkles, Sun, Moon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageSwitcher } from "@/components/ui/language-switcher";

const navigation = [
  { name: "Producten", href: "/producten" },
  { name: "Oplossingen", href: "#", children: [
    { name: "Voor Ziekenhuizen", href: "/hospital", icon: Building2 },
    { name: "Voor Thuiszorg", href: "/caregivers", icon: Heart },
    { name: "WMO & Ergotherapie", href: "/wmo-ergotherapie", icon: Heart },
    { name: "CareConnect", href: "/veencare", icon: Heart },
    { name: "Zorgpartners", href: "/zorgpartners", icon: Building2 },
    { name: "TaylorMade", href: "/taylormade", icon: Sparkles },
  ]},
  { name: "Team", href: "/team" },
  { name: "Trainingen", href: "/trainingen" },
  { name: "Vacatures", href: "/vacatures" },
  { name: "Contact", href: "/contact" },
];

// Video Logo Component - autoplay met 6s pauze
function VideoLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-10 h-10", md: "w-12 h-12", lg: "w-14 h-14" };
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let timeout: NodeJS.Timeout;

    const handleEnded = () => {
      // 6 seconden pauze na afspelen, dan opnieuw
      timeout = setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, 6000);
    };

    video.addEventListener("ended", handleEnded);
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("ended", handleEnded);
      if (timeout) clearTimeout(timeout);
    };
  }, []);

  return (
    <div className={`${sizes[size]} relative flex-shrink-0 overflow-hidden rounded-lg`}>
      <video
        ref={videoRef}
        src="/logo-animation.mp4"
        autoPlay
        muted
        playsInline
        className="w-full h-full object-contain"
      />
    </div>
  );
}

// Text Logo Component
function TextLogo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-col">
      <span 
        className="text-xl md:text-2xl font-bold tracking-widest uppercase"
        style={{ color: "#00B0CA" }}
      >
        VeenMediq
      </span>
      <div 
        className="h-0.5 rounded-full mt-0.5"
        style={{
          background: "linear-gradient(90deg, #00B0CA, #008b9f)",
        }}
      />
    </div>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const toggleSubMenu = (name: string) => {
    setExpandedMenu(expandedMenu === name ? null : name);
  };

  return (
    <>
      <header className="sticky top-0 z-50 glass-header dark:bg-slate-900/90 dark:backdrop-blur-xl">
        {/* Top bar */}
        <div className="h-10 bg-[#00B0CA] text-white text-xs md:text-sm font-semibold flex justify-center items-center px-4">
          <span className="italic underline cursor-pointer">Belangrijke informatie over onze innovatieve zorgoplossingen</span>
        </div>

        {/* Main navigation */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button - LEFT side */}
            <button 
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu className="h-6 w-6 text-gray-700 dark:text-white" />
            </button>

            {/* Left nav - Desktop */}
            <nav className="hidden lg:flex items-center gap-5 flex-1">
              {navigation.slice(0, 2).map((item) =>
                item.children ? (
                  <DropdownMenu key={item.name}>
                    <DropdownMenuTrigger asChild>
                      <button className="flex items-center gap-1 text-sm font-medium text-gray-900 dark:text-white hover:text-[#00B0CA] transition-colors">
                        {item.name}
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52 dark:bg-slate-800 dark:border-slate-700">
                      {item.children.map((child) => (
                        <DropdownMenuItem key={child.name} asChild>
                          <Link href={child.href} className="w-full cursor-pointer flex items-center gap-2 dark:text-white dark:hover:bg-slate-700">
                            {child.icon && <child.icon className="h-4 w-4 text-[#00B0CA]" />}
                            {child.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link key={item.name} href={item.href} className="text-sm font-medium text-gray-900 dark:text-white hover:text-[#00B0CA] transition-colors">
                    {item.name}
                  </Link>
                )
              )}
            </nav>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-3">
              <VideoLogo />
              <div className="hidden sm:block">
                <TextLogo />
              </div>
            </Link>

            {/* Right nav */}
            <div className="flex items-center gap-2 md:gap-4 flex-1 justify-end">
              <nav className="hidden lg:flex items-center gap-5">
                {navigation.slice(2).map((item) => (
                  <Link 
                    key={item.name} 
                    href={item.href} 
                    className="text-sm font-medium text-gray-700 dark:text-white hover:text-[#00B0CA] transition-colors flex items-center gap-1.5"
                  >
                    {item.icon && <item.icon className="h-4 w-4" />}
                    {item.name}
                  </Link>
                ))}
              </nav>
              
              {/* Language Switcher */}
              <LanguageSwitcher />
              
              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode}
                className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                {isDark ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-600 dark:text-white" />
                )}
              </button>
              
              <Link href="/offerte" className="hidden sm:block">
                <Button 
                  className="bg-[#00B0CA] hover:bg-[#008b9f] text-white font-semibold rounded-full shadow-lg shadow-[#00B0CA]/30"
                >
                  Offerte
                </Button>
              </Link>
              
              <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                <ShoppingBag className="h-5 w-5 text-gray-700 dark:text-white" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Menu from LEFT */}
      <div 
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Overlay */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* Menu Panel - slides from LEFT */}
        <div 
          className={`absolute left-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <VideoLogo size="sm" />
                <TextLogo />
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)} 
                className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <X className="h-6 w-6 text-gray-700 dark:text-white" />
              </button>
            </div>
            
            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleSubMenu(item.name)}
                        className="w-full flex items-center justify-between px-6 py-3 text-left hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="font-medium text-gray-900 dark:text-white">{item.name}</span>
                        <ChevronDown 
                          className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${expandedMenu === item.name ? 'rotate-180' : ''}`} 
                        />
                      </button>
                      <div 
                        className={`overflow-hidden transition-all duration-300 ${expandedMenu === item.name ? 'max-h-96' : 'max-h-0'}`}
                      >
                        <div className="pl-6 pr-6 pb-2">
                          {item.children.map((child) => (
                            <Link 
                              key={child.name} 
                              href={child.href} 
                              className="flex items-center gap-3 py-2 px-4 text-gray-700 dark:text-gray-300 hover:text-[#00B0CA] dark:hover:text-[#00B0CA] rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {child.icon && <child.icon className="h-4 w-4 text-[#00B0CA]" />}
                              {child.name}
                              <ChevronRight className="h-4 w-4 ml-auto text-gray-400" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link 
                      href={item.href} 
                      className="flex items-center justify-between px-6 py-3 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="font-medium text-gray-900 dark:text-white">{item.name}</span>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </Link>
                  )}
                </div>
              ))}
            </nav>
            
            {/* Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-slate-700 space-y-3">
              <Link href="/erkend-leerbedrijf" onClick={() => setIsMenuOpen(false)}>
                <Button variant="outline" className="w-full dark:border-slate-600 dark:text-white dark:hover:bg-slate-800">
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Stage Portal
                </Button>
              </Link>
              <Link href="/offerte" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-[#00B0CA] hover:bg-[#008b9f] text-white rounded-full">
                  Offerte aanvragen
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
