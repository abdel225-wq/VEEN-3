"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Jansen",
    role: "Inkoopmanager",
    company: "Zorggroep Amsterdam",
    content: "VeenMediq levert consequent hoogwaardige producten. De documentatie en datasheets zijn uitstekend, wat onze inkoopprocessen aanzienlijk vereenvoudigt.",
    rating: 5,
  },
  {
    id: 2,
    name: "Peter de Vries",
    role: "Facilitair Manager",
    company: "MC Utrecht",
    content: "De Evario bedhekshoezen zijn van uitstekende kwaliteit. Snelle levering en goede ondersteuning bij grotere bestellingen.",
    rating: 5,
  },
  {
    id: 3,
    name: "Sophie Bakker",
    role: "Thuiszorg Coördinator",
    company: "Thuiszorg Nederland",
    content: "Als thuiszorgorganisatie waarderen we de persoonlijke benadering en het advies op maat. Producten die echt werken in de praktijk.",
    rating: 5,
  },
  {
    id: 4,
    name: "Jan Smit",
    role: "Kwaliteitsmanager",
    company: "Zorgcentrum De Vliert",
    content: "De reinigingsinstructies en productdocumentatie zijn zeer compleet. Precies wat we nodig hebben voor onze kwaliteitssystemen.",
    rating: 4,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-5" />
      
      {/* Floating blur elements */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl bg-[#00A7A5]/10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl bg-[#0F4C81]/10"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
            Wat onze klanten zeggen
          </h2>
          <p className="text-[#5a6872] max-w-2xl mx-auto">
            Ontdek waarom zorginstellingen en particulieren kiezen voor VeenMediq
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main testimonial card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Glassmorphism card */}
                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-xl border border-white/50">
                  {/* Quote icon */}
                  <div className="absolute top-6 left-6 md:top-8 md:left-8">
                    <Quote className="h-10 w-10 text-[#00A7A5]/20" />
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonials[currentIndex].rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-lg md:text-xl text-[#2F3A40] text-center mb-8 leading-relaxed">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full hero-gradient flex items-center justify-center text-white font-bold text-xl mb-4">
                      {testimonials[currentIndex].name.charAt(0)}
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-[#2F3A40]">
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-sm text-[#5a6872]">
                        {testimonials[currentIndex].role}
                      </div>
                      <div className="text-sm text-[#00A7A5] font-medium">
                        {testimonials[currentIndex].company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border border-[#E6EEF3] hover:border-[#0F4C81] transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-[#2F3A40]" />
              </motion.button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentIndex(index);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-[#0F4C81]"
                        : "w-2 bg-[#E6EEF3] hover:bg-[#0F4C81]/30"
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border border-[#E6EEF3] hover:border-[#0F4C81] transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-[#2F3A40]" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
