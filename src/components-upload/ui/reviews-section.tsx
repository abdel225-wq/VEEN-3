"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, ThumbsUp, ChevronDown, MessageSquare } from "lucide-react";

const reviews = [
  { id: 1, name: "Maria Jansen", role: "Inkoopmanager", company: "Zorggroep Amsterdam", content: "VeenMediq levert consequent hoogwaardige producten. De documentatie en datasheets zijn uitstekend.", rating: 5, helpful: 24 },
  { id: 2, name: "Peter de Vries", role: "Facilitair Manager", company: "MC Utrecht", content: "De Evario bedhekshoezen zijn van uitstekende kwaliteit. Snelle levering en goede ondersteuning.", rating: 5, helpful: 18 },
  { id: 3, name: "Sophie Bakker", role: "Thuiszorg Coördinator", company: "Thuiszorg Nederland", content: "Als thuiszorgorganisatie waarderen we de persoonlijke benadering en het advies op maat.", rating: 5, helpful: 31 },
  { id: 4, name: "Emma van den Berg", role: "Mantelzorger", company: "Particulier", content: "Via CareConnect kreeg ik perfect advies voor de thuissituatie van mijn vader.", rating: 5, helpful: 45 },
];

export function ReviewsSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isOpen]);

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
                <MessageSquare className="h-6 w-6 text-[#00B0CA]" />
              </div>
              <div className="text-left">
                <h3 className="text-lg md:text-xl font-bold text-[#2F3A40]">Klantbeoordelingen</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.round(avgRating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />
                    ))}
                  </div>
                  <span className="text-sm text-[#5a6872]">{avgRating.toFixed(1)} uit {reviews.length} reviews</span>
                </div>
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
                    {/* Active Review */}
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      className="bg-[#E8F7FC]/50 rounded-xl p-6"
                    >
                      <Quote className="h-6 w-6 text-[#00B0CA]/30 mb-3" />
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < reviews[activeIndex].rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />
                        ))}
                      </div>
                      <p className="text-[#2F3A40] mb-4 italic">"{reviews[activeIndex].content}"</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00B0CA] to-[#008b9f] flex items-center justify-center text-white font-bold text-sm">
                            {reviews[activeIndex].name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <div className="font-medium text-sm text-[#2F3A40]">{reviews[activeIndex].name}</div>
                            <div className="text-xs text-[#5a6872]">{reviews[activeIndex].role} • {reviews[activeIndex].company}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-[#00B0CA]">
                          <ThumbsUp className="h-4 w-4" /> {reviews[activeIndex].helpful}
                        </div>
                      </div>
                    </motion.div>

                    {/* Navigation */}
                    <div className="flex justify-center items-center gap-4 mt-4">
                      <button
                        onClick={() => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
                        className="w-8 h-8 rounded-full bg-[#E8F7FC] flex items-center justify-center hover:bg-[#00B0CA]/20 transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4 text-[#00B0CA]" />
                      </button>
                      <div className="flex gap-2">
                        {reviews.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`h-2 rounded-full transition-all ${i === activeIndex ? "w-6 bg-[#00B0CA]" : "w-2 bg-[#B8E6F5]"}`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => setActiveIndex((prev) => (prev + 1) % reviews.length)}
                        className="w-8 h-8 rounded-full bg-[#E8F7FC] flex items-center justify-center hover:bg-[#00B0CA]/20 transition-colors"
                      >
                        <ChevronRight className="h-4 w-4 text-[#00B0CA]" />
                      </button>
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
