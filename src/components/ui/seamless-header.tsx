"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  ShoppingBag,
  ChevronDown
} from "lucide-react";
import { AnimatedTextLogo } from "./animated-logo";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";

const navItems = [
  { name: "Producten", href: "/producten", hasDropdown: true },
  { name: "Oplossingen", href: "/oplossingen", hasDropdown: false },
  { name: "Over ons", href: "/over-ons", hasDropdown: false },
  { name: "Contact", href: "/contact", hasDropdown: false },
];

export function SeamlessHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [gradientOffset, setGradientOffset] = useState(0);
  const { scrollY } = useScroll();
  
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0.95)", "rgba(255, 255, 255, 0.98)"]
  );
  
  const headerShadow = useTransform(
    scrollY,
    [0, 100],
    ["0 0 0 rgba(0,0,0,0)", "0 4px 20px rgba(15, 76, 129, 0.1)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setGradientOffset(prev => (prev + 0.5) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top bar */}
      <motion.div 
        className="relative h-10 overflow-hidden"
        style={{
          background: `linear-gradient(90deg, 
            #0F4C81 0%, 
            #00A7A5 25%, 
            #6BC17E 50%, 
            #00A7A5 75%, 
            #0F4C81 100%
          )`,
          backgroundSize: "200% 100%",
          backgroundPosition: `${gradientOffset}% 0%`,
        }}
      >
        <div className="container mx-auto px-4 h-full flex items-center justify-between text-white text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+31000000000" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">+31 (0)00 000 00 00</span>
            </a>
            <a href="mailto:info@veenmediq.nl" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">info@veenmediq.nl</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
          </div>
        </div>
      </motion.div>

      {/* Main header */}
      <motion.header
        className="sticky top-0 z-50 backdrop-blur-lg border-b border-[#E6EEF3]/50"
        style={{ 
          backgroundColor: headerBg,
          boxShadow: headerShadow,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <AnimatedTextLogo />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-[#2F3A40] hover:text-[#0F4C81] font-medium transition-colors py-2"
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform" />
                    )}
                  </Link>
                  
                  {item.hasDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 w-64 py-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all"
                    >
                      <div className="bg-white rounded-xl shadow-lg border border-[#E6EEF3] p-4">
                        {["Bedaccessoires", "Zorgtextiel", "Positioneringskussens", "Zorgkasten"].map((subItem) => (
                          <Link
                            key={subItem}
                            href={`/producten/${subItem.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block py-2 px-3 text-[#5a6872] hover:text-[#0F4C81] hover:bg-[#F7FAFC] rounded-lg transition-colors"
                          >
                            {subItem}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              
              <Link href="/offerte" className="hidden sm:block">
                <Button className="btn-primary text-white font-medium">
                  Offerte aanvragen
                </Button>
              </Link>
              
              <button className="relative p-2 hover:bg-[#F7FAFC] rounded-lg transition-colors">
                <ShoppingBag className="h-5 w-5 text-[#2F3A40]" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#00A7A5] text-white text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-[#F7FAFC] rounded-lg transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 text-[#2F3A40]" />
                ) : (
                  <Menu className="h-5 w-5 text-[#2F3A40]" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <motion.div
          initial={false}
          animate={isMobileMenuOpen ? { height: "auto" } : { height: 0 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="container mx-auto px-4 py-4 border-t border-[#E6EEF3]">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="py-3 px-4 text-[#2F3A40] hover:text-[#0F4C81] hover:bg-[#F7FAFC] rounded-lg font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link href="/offerte" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full btn-primary text-white font-medium">
                    Offerte aanvragen
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        </motion.div>
      </motion.header>
    </>
  );
}
