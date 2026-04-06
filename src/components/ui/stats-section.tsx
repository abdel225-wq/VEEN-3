"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Package, Building2, Users, CheckCircle2, Award, TrendingUp, ChevronDown } from "lucide-react";
import { HandwritingReveal } from "@/components/ui/handwriting-text";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
}

function AnimatedCounter({ value, suffix = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplay(value);
          clearInterval(interval);
        } else {
          setDisplay(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }
  }, [isInView, value]);

  return <span ref={ref}>{display.toLocaleString("nl-NL")}{suffix}</span>;
}

const stats = [
  { value: 500, suffix: "+", label: "Producten", icon: Package, color: "#00B0CA" },
  { value: 150, suffix: "+", label: "Instellingen", icon: Building2, color: "#008b9f" },
  { value: 10000, suffix: "+", label: "Klanten", icon: Users, color: "#00B0CA" },
  { value: 99, suffix: "%", label: "Tevreden", icon: CheckCircle2, color: "#008b9f" },
];

const achievements = [
  { title: "ISO 9001", desc: "Gecertificeerd", icon: Award, color: "#00B0CA" },
  { title: "CE Keurmerk", desc: "Europees", icon: CheckCircle2, color: "#008b9f" },
  { title: "Erkend", desc: "Zorgsector", icon: TrendingUp, color: "#00B0CA" },
];

export function StatsSection() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-8 md:py-12 bg-[#E6F2F5]/30">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg border border-[#E6EEF3] overflow-hidden max-w-4xl mx-auto">
          {/* Header - Always visible */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-[#E6F2F5]/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-[#00B0CA]" />
              </div>
              <div className="text-left">
                <h2 className="text-lg md:text-xl font-bold text-[#2F3A40]">Cijfers die voor zich spreken</h2>
                <p className="text-sm text-[#5a6872]">Bekijk onze prestaties en certificeringen</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 ml-4"
            >
              <ChevronDown className="h-6 w-6 text-[#00B0CA]" />
            </motion.div>
          </button>

          {/* Content - Collapsible */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0 border-t border-[#E6EEF3]/50">
                  <div className="pt-4">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {stats.map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ y: -4, scale: 1.02 }}
                          className="bg-[#E6F2F5]/50 rounded-xl p-4 text-center"
                        >
                          <div 
                            className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3"
                            style={{ backgroundColor: `${stat.color}15` }}
                          >
                            <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                          </div>
                          <div className="text-2xl md:text-3xl font-bold text-[#2F3A40] mb-1">
                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                          </div>
                          <p className="text-xs text-[#5a6872]">{stat.label}</p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Achievements */}
                    <div className="flex flex-wrap justify-center gap-3">
                      {achievements.map((a, i) => (
                        <motion.div
                          key={a.title}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-[#E6EEF3]"
                        >
                          <div 
                            className="w-7 h-7 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${a.color}15` }}
                          >
                            <a.icon className="h-4 w-4" style={{ color: a.color }} />
                          </div>
                          <div>
                            <div className="font-semibold text-xs text-[#2F3A40]">{a.title}</div>
                            <div className="text-[10px] text-[#5a6872]">{a.desc}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
