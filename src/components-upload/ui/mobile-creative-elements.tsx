"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { 
  MessageCircle, Phone, Mail, ChevronUp, 
  Heart, ShoppingCart, ArrowUp,
  Navigation
} from "lucide-react";

// ============================================
// 1. FLOATING QUICK ACTIONS BAR (Mobile Bottom)
// ============================================
export function FloatingQuickActions() {
  const [isVisible, setIsVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const actions = [
    { icon: Phone, label: "Bel ons", href: "tel:+31617713066", color: "#0F4C81" },
    { icon: MessageCircle, label: "Chat", href: "#chat", color: "#00A7A5" },
    { icon: Mail, label: "Mail", href: "mailto:info@veenmediq.nl", color: "#6BC17E" },
    { icon: ShoppingCart, label: "Winkelwagen", href: "/cart", color: "#D35400" },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-4 left-4 right-4 z-50 md:hidden"
        >
          <motion.div
            className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
            animate={{ height: expanded ? "auto" : "56px" }}
          >
            <div className="flex items-center justify-between p-2">
              <div className="flex gap-1">
                {actions.slice(0, 3).map((action, i) => (
                  <motion.a
                    key={i}
                    href={action.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${action.color}15` }}
                  >
                    <action.icon className="w-5 h-5" style={{ color: action.color }} />
                  </motion.a>
                ))}
              </div>
              <motion.button
                onClick={() => setExpanded(!expanded)}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-xl bg-gradient-to-r from-[#0F4C81] to-[#00A7A5] text-white"
              >
                <motion.div animate={{ rotate: expanded ? 180 : 0 }}>
                  <ChevronUp className="w-5 h-5" />
                </motion.div>
              </motion.button>
            </div>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-100 p-4"
                >
                  <div className="grid grid-cols-4 gap-3">
                    {actions.map((action, i) => (
                      <motion.a
                        key={i}
                        href={action.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50"
                      >
                        <div 
                          className="p-3 rounded-full"
                          style={{ backgroundColor: `${action.color}15` }}
                        >
                          <action.icon className="w-5 h-5" style={{ color: action.color }} />
                        </div>
                        <span className="text-xs font-medium text-gray-600">{action.label}</span>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================================
// 2. SCROLL TO TOP WITH PROGRESS RING
// ============================================
export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = (window.scrollY / scrollHeight) * 100;
      setProgress(scrollProgress);
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-4 z-40 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center md:hidden"
        >
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="24" cy="24" r="20" fill="none" stroke="#E6EEF3" strokeWidth="2" />
            <circle
              cx="24" cy="24" r="20" fill="none" stroke="#00A7A5" strokeWidth="2"
              strokeDasharray={125.6}
              strokeDashoffset={125.6 - (125.6 * progress) / 100}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="w-5 h-5 text-[#00A7A5]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ============================================
// 3. INTERACTIVE CATEGORY WHEEL (Mobile)
// ============================================
interface CategoryWheelItem {
  icon: React.ElementType;
  name: string;
  color: string;
  href: string;
}

export function CategoryWheel({ categories }: { categories: CategoryWheelItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.95 }}
        className="fixed left-4 bottom-32 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-[#0F4C81] to-[#00A7A5] shadow-lg flex items-center justify-center"
      >
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <Navigation className="w-6 h-6 text-white" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ scale: 0, opacity: 0, x: -50, y: 50 }}
              animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
              exit={{ scale: 0, opacity: 0, x: -50, y: 50 }}
              className="fixed left-4 bottom-52 z-40 w-48 h-48"
            >
              <div className="relative w-full h-full">
                {categories.map((cat, i) => {
                  const angle = (i * 60 - 90) * (Math.PI / 180);
                  const radius = 70;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  return (
                    <motion.a
                      key={cat.name}
                      href={cat.href}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      style={{
                        position: 'absolute',
                        left: `calc(50% + ${x}px - 24px)`,
                        top: `calc(50% + ${y}px - 24px)`,
                      }}
                      onClick={() => { setActiveIndex(i); setIsOpen(false); }}
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <div 
                        className="w-full h-full rounded-full flex items-center justify-center"
                        style={{ 
                          backgroundColor: activeIndex === i ? cat.color : 'white',
                          border: `2px solid ${cat.color}`
                        }}
                      >
                        <cat.icon className="w-5 h-5" style={{ color: activeIndex === i ? 'white' : cat.color }} />
                      </div>
                    </motion.a>
                  );
                })}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-xs font-medium text-gray-600 text-center px-2">
                    {categories[activeIndex]?.name}
                  </span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
