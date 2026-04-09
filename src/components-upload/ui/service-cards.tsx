"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Truck, Shield, Clock, HeadphonesIcon, Package, Award, RefreshCw, CreditCard, ChevronDown, Settings } from "lucide-react";

const services = [
  { icon: Truck, title: "Snelle Levering", description: "3-5 werkdagen", color: "#00B0CA" },
  { icon: Shield, title: "Kwaliteit", description: "Gegarandeerd", color: "#008b9f" },
  { icon: Clock, title: "24/7 Support", description: "Altijd bereikbaar", color: "#00B0CA" },
  { icon: HeadphonesIcon, title: "Persoonlijk Advies", description: "Op maat", color: "#008b9f" },
  { icon: Package, title: "Volumelevering", description: "Speciale tarieven", color: "#00B0CA" },
  { icon: Award, title: "Gecertificeerd", description: "Alle normen", color: "#008b9f" },
  { icon: RefreshCw, title: "Retourneren", description: "14 dagen bedenktijd", color: "#00B0CA" },
  { icon: CreditCard, title: "Veilig Betalen", description: "iDEAL, factuur", color: "#008b9f" },
];

export function ServiceCards() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-6 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg border border-[#B8E6F5] overflow-hidden max-w-4xl mx-auto">
          {/* Header */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-[#E8F7FC]/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center">
                <Settings className="h-6 w-6 text-[#00B0CA]" />
              </div>
              <div className="text-left">
                <h3 className="text-lg md:text-xl font-bold text-[#2F3A40]">Onze Services</h3>
                <p className="text-sm text-[#5a6872]">VeenMediq staat voor kwaliteit en service</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 ml-4"
            >
              <ChevronDown className="h-5 w-5 text-[#00B0CA]" />
            </motion.div>
          </button>

          {/* Content */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0 border-t border-[#B8E6F5]/50">
                  <div className="pt-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {services.map((service, index) => (
                        <motion.div
                          key={service.title}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ y: -4 }}
                          className="group bg-[#E8F7FC]/50 rounded-xl p-4 text-center cursor-pointer"
                        >
                          <div
                            className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3"
                            style={{ backgroundColor: `${service.color}15` }}
                          >
                            <service.icon className="h-6 w-6" style={{ color: service.color }} />
                          </div>
                          <h3 className="font-semibold text-[#2F3A40] text-sm">{service.title}</h3>
                          <p className="text-xs text-[#5a6872]">{service.description}</p>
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
