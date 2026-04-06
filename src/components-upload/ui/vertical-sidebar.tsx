"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Home, Package, Building2, HeartHandshake, FileText, Phone, ChevronLeft } from "lucide-react";

const sections = [
  { id: "hero", label: "Home", icon: Home },
  { id: "products", label: "Producten", icon: Package },
  { id: "solutions", label: "Oplossingen", icon: Building2 },
  { id: "team", label: "Team", icon: HeartHandshake },
  { id: "reviews", label: "Reviews", icon: FileText },
  { id: "contact", label: "Contact", icon: Phone },
];

export function VerticalSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ x: -80 }}
      animate={{ x: isExpanded ? 0 : -60 }}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
    >
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-6 h-12 bg-white rounded-r-lg shadow flex items-center justify-center border border-l-0"
        >
          <ChevronLeft className={`h-4 w-4 text-[#5a6872] transition-transform ${isExpanded ? "" : "rotate-180"}`} />
        </motion.button>

        <div className="bg-white/95 backdrop-blur-sm rounded-r-xl shadow-lg overflow-hidden">
          <nav className="py-4">
            {sections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <motion.button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`relative flex items-center gap-3 w-full px-4 py-3 transition-colors ${
                    isActive ? "text-[#0F4C81] bg-[#0F4C81]/5" : "text-[#5a6872] hover:text-[#0F4C81] hover:bg-[#F7FAFC]"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  {isActive && <motion.div layoutId="sidebar-active" className="absolute left-0 top-0 bottom-0 w-1 hero-gradient" />}
                  <section.icon className="h-5 w-5 flex-shrink-0" />
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: isExpanded ? 1 : 0, width: isExpanded ? "auto" : 0 }}
                    className="text-sm font-medium whitespace-nowrap overflow-hidden"
                  >
                    {section.label}
                  </motion.span>
                </motion.button>
              );
            })}
          </nav>
        </div>
      </div>
    </motion.div>
  );
}
