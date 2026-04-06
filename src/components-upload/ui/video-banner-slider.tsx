"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, Plus, Award, Building2, Hospital, Microscope, Laptop, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Slide {
  id: number;
  type: "image" | "video";
  src: string;
  title: string;
  subtitle: string;
  cta?: string;
  ctaLink?: string;
  badge?: string;
  number: string;
  icon?: React.ElementType;
  gradient?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    type: "image",
    src: "https://images.unsplash.com/photo-1551076805-e18690c5e53b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "ZORG & STRATEGIE",
    subtitle: "Bouw een toekomstbestendig fundament voor uw zorginstelling met onze inzichten.",
    cta: "Ontdek meer",
    ctaLink: "/hospital",
    badge: "Kernexpertise",
    number: "01",
    icon: Hospital,
  },
  {
    id: 2,
    type: "image",
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "MEDISCHE INNOVATIE",
    subtitle: "Grensverleggende technieken voor de zorg van morgen.",
    cta: "Bekijk details",
    ctaLink: "/producten",
    number: "02",
    icon: Microscope,
  },
  {
    id: 3,
    type: "image",
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "DIGITALE ZORG",
    subtitle: "eHealth platformen die patiënt en arts verbinden.",
    cta: "Ontdek eHealth",
    ctaLink: "/caregivers",
    badge: "Toekomst",
    number: "03",
    icon: Laptop,
  },
  {
    id: 4,
    type: "image",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "IT & ARCHITECTUUR",
    subtitle: "Robuuste software en veilige data-opslag voor medische dossiers.",
    cta: "Meer informatie",
    ctaLink: "/contact",
    badge: "Infrastructuur",
    number: "04",
    icon: Server,
  },
  {
    id: 5,
    type: "video",
    src: "/videos/logo-animation.mp4",
    title: "VeenMediq",
    subtitle: "Innovatie. Zorg. Vooruit.",
    cta: "Ontdek ons",
    ctaLink: "/producten",
    number: "",
  },
];

export function VideoBannerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // First slide (video) stays longer
  const getSlideDuration = (slideIndex: number) => {
    return slideIndex === 4 ? 10000 : 6000; // 10 seconds for video, 6 for others
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying) {
      const currentDuration = getSlideDuration(currentSlide);
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            nextSlide();
            return 0;
          }
          return prev + (100 / (currentDuration / 100));
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isPlaying, currentSlide]);

  useEffect(() => {
    if (videoRef.current && slides[currentSlide].type === "video") {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, currentSlide]);

  // 3D Tilt Effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || typeof window === 'undefined') return;
    if (window.innerWidth <= 768) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    }
    setHoveredCard(false);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-[#0a0a0a]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          {currentSlideData.type === "video" ? (
            /* Video Slide */
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#00B0CA] via-[#008b9f] to-[#00B0CA]">
              <video
                ref={videoRef}
                src={currentSlideData.src}
                className="w-full h-full object-contain"
                autoPlay
                muted
                loop
                playsInline
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
            </div>
          ) : (
            /* Image Slide with Ken Burns Effect */
            <div 
              ref={cardRef}
              className="w-full h-full relative service-card cursor-pointer"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHoveredCard(true)}
              onMouseLeave={handleMouseLeave}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image with Ken Burns (img-breathe) animation */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={currentSlideData.src}
                  alt={currentSlideData.title}
                  className="w-full h-full object-cover img-breathe"
                  style={{ 
                    animationDelay: `${-currentSlide * 3}s`,
                  }}
                />
              </div>
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              
              {/* Decorative circles */}
              <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white/5" />
              <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-white/5" />

              {/* Badge */}
              {currentSlideData.badge && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-gray-900 shadow-sm z-10"
                >
                  {currentSlideData.badge}
                </motion.div>
              )}

              {/* Hotspot pulse button */}
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full flex items-center justify-center text-black hotspot-pulse hover:bg-[#00B0CA] hover:text-white transition-colors z-20 shadow-xl"
              >
                <Plus className="w-6 h-6" />
              </motion.button>

              {/* Content card */}
              <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full z-10">
                <div className="max-w-2xl">
                  {/* Number badge with glow */}
                  {currentSlideData.number && (
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: hoveredCard ? 0 : 16 }}
                      transition={{ delay: 0.2 }}
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#00B0CA]/90 backdrop-blur-md text-white text-sm font-bold mb-4 shadow-[0_0_15px_rgba(0,176,202,0.4)]"
                    >
                      {currentSlideData.number}
                    </motion.span>
                  )}

                  {/* Title with glow pulse animation */}
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: hoveredCard ? 0 : 16 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 title-glow-pulse uppercase tracking-wide"
                  >
                    {currentSlideData.title}
                  </motion.h2>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard ? 1 : 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-200 text-sm md:text-base mb-5 max-w-xl"
                  >
                    {currentSlideData.subtitle}
                  </motion.p>

                  {/* CTA Button */}
                  {currentSlideData.cta && currentSlideData.ctaLink && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: hoveredCard ? 0 : 16 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Link href={currentSlideData.ctaLink}>
                        <Button className="bg-[#00B0CA] hover:bg-[#008b9f] text-white font-medium px-6 md:px-8 py-4 md:py-6 text-sm md:text-base shadow-lg shadow-[#00B0CA]/30 rounded-full">
                          {currentSlideData.cta}
                        </Button>
                      </Link>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Progress indicators */}
      <div className="absolute bottom-6 md:bottom-8 left-0 right-0 z-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-2 flex-1">
              {slides.map((slide, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden group"
                >
                  <motion.div
                    className="h-full bg-white rounded-full group-hover:bg-white/90 transition-colors"
                    animate={{ width: index === currentSlide ? `${progress}%` : index < currentSlide ? "100%" : "0%" }}
                  />
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors ml-4 md:ml-6"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-20"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-20"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Slide counter */}
      <div className="absolute top-6 right-6 z-20 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
        <span className="text-white text-sm font-bold">
          {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
