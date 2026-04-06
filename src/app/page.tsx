"use client";

import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServiceCards } from "@/components/ui/service-cards";
import { StatsSection } from "@/components/ui/stats-section";
import { TeamSection } from "@/components/ui/team-section";
import { ReviewsSection } from "@/components/ui/reviews-section";
import { ContactForm } from "@/components/ui/contact-form";
import { SupportChat } from "@/components/ui/support-chat";
import { VideoBannerSlider } from "@/components/ui/video-banner-slider";
import { HealthcareGame } from "@/components/ui/healthcare-game";
import { CareConnectSection } from "@/components/ui/careconnect-section";
import { PartnersSection } from "@/components/ui/partners-section";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { HandwritingReveal, GlowingHandwriting } from "@/components/ui/handwriting-text";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Building2, Home, BedDouble, 
  FolderHeart, Pill, Package, Wrench, Stethoscope,
  Sparkles, ChevronDown, Gamepad2, TrendingUp, Plus,
  Award, Heart, Shield, Clock
} from "lucide-react";

const categories = [
  { icon: BedDouble, name: "Bedaccessoires", color: "#00B0CA", image: "/images/products/bedhekhoes-evario.png", number: "01" },
  { icon: FolderHeart, name: "Zorgtextiel", color: "#008b9f", image: "/images/products/lf-transferhoes.png", number: "02" },
  { icon: Pill, name: "Positioneringskussens", color: "#00B0CA", image: "/images/products/positioneringskussen-wig.png", number: "03" },
  { icon: Package, name: "Zorgkasten", color: "#008b9f", image: "/images/products/ad-matrassenkast.png", number: "04" },
  { icon: Wrench, name: "Zorgbouw", color: "#00B0CA", image: "/images/products/zitkussen-ad.png", number: "05" },
  { icon: Stethoscope, name: "Diagnose", color: "#008b9f", image: "/images/products/hoofdkussen-afwasbaar.png", number: "06" },
];

const productIcons: Record<string, React.ElementType> = {
  "bedhekhoes-evario": BedDouble,
  "bedhekhoes-universeel": BedDouble,
  "lf-transferhoes": FolderHeart,
  "positioneringskussen-wig": Pill,
  "zitkussen-ad-anti-decubitus": Package,
  "hoofdkussen-afwasbaar": Pill,
  "matrasbeschermer": Package,
  "ad-matrassenkast-opslag": Package,
};

// Flagship Products for Gallery
const flagshipProducts = [
  {
    id: 1,
    name: "Bedhekhoes Evario",
    subtitle: "Professionele bedhekbescherming",
    image: "/images/products/bedhekhoes-evario.png",
    badge: "Bestseller",
    color: "#00B0CA",
    number: "01",
  },
  {
    id: 2,
    name: "LF Transferhoes",
    subtitle: "Veilige transfers met lage wrijving",
    image: "/images/products/lf-transferhoes.png",
    badge: "Innovatief",
    color: "#008b9f",
    number: "02",
  },
  {
    id: 3,
    name: "Positioneringskussen Wig",
    subtitle: "Ergonomische positionering",
    image: "/images/products/positioneringskussen-wig.png",
    badge: "Nieuw",
    color: "#00B0CA",
    number: "03",
  },
  {
    id: 4,
    name: "AD Matrassenkast",
    subtitle: "Optimale opslag voor zorginstellingen",
    image: "/images/products/ad-matrassenkast.png",
    badge: "B2B",
    color: "#008b9f",
    number: "04",
  },
];

// Collapsible Section Component
function CollapsibleSectionComponent({
  title,
  subtitle,
  icon: Icon,
  color = "#00B0CA",
  badge,
  defaultOpen = false,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ElementType;
  color?: string;
  badge?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-[#E6EEF3] overflow-hidden max-w-4xl mx-auto">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-[#E6F2F5]/30 transition-colors"
      >
        <div className="flex items-center gap-4">
          {Icon && (
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${color}15` }}
            >
              <Icon className="h-6 w-6" style={{ color }} />
            </div>
          )}
          <div className="text-left">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg md:text-xl font-bold text-[#2F3A40]">{title}</h3>
              {badge && (
                <span 
                  className="text-xs px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: color }}
                >
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-sm text-[#5a6872] mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0 ml-4"
        >
          <ChevronDown className="h-5 w-5" style={{ color }} />
        </motion.div>
      </button>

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
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Category Card with Hero Effects
function CategoryCard({ cat, index }: { cat: typeof categories[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || typeof window === 'undefined') return;
    if (window.innerWidth <= 768) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    }
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative group rounded-2xl overflow-hidden cursor-pointer aspect-square service-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={cat.image}
          alt={cat.name}
          fill
          className={`object-cover transition-all duration-700 ${hovered ? 'scale-110 img-breathe' : 'scale-100'}`}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
        />
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      
      {/* Decorative circles */}
      <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/5" />
      
      {/* Number badge with glow */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: hovered ? 0 : 8 }}
        className="absolute top-4 left-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#00B0CA]/90 backdrop-blur-md text-white text-xs font-bold shadow-[0_0_15px_rgba(0,176,202,0.4)]"
      >
        {cat.number}
      </motion.span>

      {/* Hotspot pulse button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hotspot-pulse hover:bg-[#00B0CA] hover:text-white transition-colors z-20 shadow-lg opacity-0 group-hover:opacity-100"
      >
        <Plus className="w-5 h-5" />
      </motion.button>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-4 w-full z-10">
        {/* Icon */}
        <motion.div
          animate={{ y: hovered ? 0 : 8 }}
          className="w-10 h-10 rounded-full flex items-center justify-center mb-2 shadow-lg"
          style={{ backgroundColor: cat.color }}
        >
          <cat.icon className="h-5 w-5 text-white" />
        </motion.div>
        
        {/* Title with glow */}
        <motion.h3
          animate={{ y: hovered ? 0 : 8 }}
          className="text-white text-sm md:text-base font-bold title-glow-pulse uppercase tracking-wide"
        >
          {cat.name}
        </motion.h3>
        
        {/* Subtitle on hover */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          className="text-gray-300 text-xs mt-1"
        >
          Bekijk producten
        </motion.p>
      </div>
    </motion.div>
  );
}

// Flagship Product Card
function FlagshipCard({ product, index }: { product: typeof flagshipProducts[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || typeof window === 'undefined') return;
    if (window.innerWidth <= 768) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    }
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={`relative group rounded-2xl overflow-hidden cursor-pointer service-card ${
        index === 0 ? 'md:row-span-2 md:col-span-1' : ''
      }`}
      style={{ 
        transformStyle: 'preserve-3d',
        minHeight: index === 0 ? '400px' : '200px',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background with gradient */}
      <div 
        className="absolute inset-0"
        style={{ 
          background: `linear-gradient(135deg, ${product.color}40 0%, ${product.color}20 50%, transparent 100%)` 
        }}
      />
      
      {/* Badge */}
      <div 
        className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white z-10"
        style={{ backgroundColor: product.color }}
      >
        {product.badge}
      </div>

      {/* Number */}
      <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xs font-bold z-10">
        {product.number}
      </span>

      {/* Hotspot pulse */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: "spring" }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hotspot-pulse hover:bg-[#00B0CA] hover:text-white transition-colors z-20 shadow-xl opacity-0 group-hover:opacity-100"
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      {/* Product Image */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <motion.div
          animate={{ scale: hovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={index === 0 ? 200 : 120}
            height={index === 0 ? 200 : 120}
            className="object-contain drop-shadow-2xl"
          />
        </motion.div>
      </div>

      {/* Content at bottom */}
      <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full z-10">
        <motion.h3
          animate={{ y: hovered ? 0 : 8 }}
          className="text-white text-lg md:text-xl font-bold title-glow-pulse uppercase tracking-wide"
        >
          {product.name}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0.7 }}
          className="text-gray-200 text-sm"
        >
          {product.subtitle}
        </motion.p>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <VideoBannerSlider />

      {/* Flagship Products Gallery */}
      <section className="py-16 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#00B0CA] font-bold tracking-widest uppercase text-xs">
              Onze Topproducten
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-2 title-glow-pulse">
              FLAGSHIP PRODUCTS
            </h2>
            <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
              Ontdek onze meest gekozen zorgproducten voor professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flagshipProducts.map((product, i) => (
              <FlagshipCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {/* Trust Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm"
          >
            <div className="flex items-center gap-2 text-gray-400">
              <Award className="h-5 w-5 text-[#00B0CA]" />
              Erkende Innovatie
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Heart className="h-5 w-5 text-[#00B0CA]" />
              9.4 Cliënttevredenheid
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Shield className="h-5 w-5 text-[#00B0CA]" />
              ISO Gecertificeerd
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Clock className="h-5 w-5 text-[#00B0CA]" />
              24/7 Support
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories with Hero Effects */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#00B0CA] font-bold tracking-widest uppercase text-xs"
            >
              Volledig Assortiment
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2F3A40] mt-2"
            >
              Productcategorieën
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[#5a6872] max-w-2xl mx-auto mt-3"
            >
              Ontdek ons volledige assortiment zorgproducten
            </motion.p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <CategoryCard key={cat.name} cat={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products - Collapsible */}
      <section className="py-8 bg-[#F7FAFC]">
        <div className="container mx-auto px-4">
          <CollapsibleSectionComponent
            title="Populaire Producten"
            subtitle="Onze bestverkochte zorgproducten"
            icon={TrendingUp}
            color="#00B0CA"
            badge="Bestsellers"
            defaultOpen={false}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {products.map((product, i) => {
                const Icon = productIcons[product.slug] || Package;
                return (
                  <motion.div
                    key={product.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <ProductCard product={product} icon={Icon} />
                  </motion.div>
                );
              })}
            </div>
          </CollapsibleSectionComponent>
        </div>
      </section>

      {/* B2B / B2C - Compact */}
      <section className="py-12 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <HandwritingReveal color="#00B0CA" size="md">
              Voor Elke Situatie
            </HandwritingReveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl shadow-lg border border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="h-5 w-5 text-[#00B0CA]" />
                <Badge className="bg-[#00B0CA] text-white text-xs">Voor Instellingen</Badge>
              </div>
              <h3 className="text-xl font-bold text-[#2F3A40] mb-2">B2B & Ziekenhuizen</h3>
              <p className="text-[#5a6872] text-sm mb-4">Volumevoordelen voor zorginstellingen.</p>
              <Link href="/hospital">
                <Button className="btn-primary text-white text-sm py-2">Naar B2B portal</Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl shadow-lg border border-[#E6EEF3] bg-gradient-to-br from-[#008b9f]/5 to-transparent relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-3">
                <Home className="h-5 w-5 text-[#008b9f]" />
                <Badge className="bg-[#008b9f] text-white text-xs">Voor Thuis</Badge>
              </div>
              <h3 className="text-xl font-bold text-[#2F3A40] mb-2">Thuiszorg & Particulieren</h3>
              <p className="text-[#5a6872] text-sm mb-4">Kwalitatieve zorgproducten voor thuis.</p>
              <Link href="/caregivers">
                <Button className="btn-secondary text-white text-sm py-2">Bekijk voor thuis</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CareConnect - Collapsible */}
      <CareConnectSection />

      {/* Interactive Game - Collapsible */}
      <section className="py-8 bg-[#F7FAFC]">
        <div className="container mx-auto px-4">
          <CollapsibleSectionComponent
            title="Healthcare Challenge"
            subtitle="Test je kennis over zorgproducten"
            icon={Gamepad2}
            color="#00B0CA"
            badge="Interactief"
            defaultOpen={false}
          >
            <div className="max-w-md mx-auto">
              <HealthcareGame />
            </div>
          </CollapsibleSectionComponent>
        </div>
      </section>

      {/* Stats - Collapsible */}
      <StatsSection />

      {/* Service Cards */}
      <ServiceCards />

      {/* Team Section */}
      <TeamSection />

      {/* Partners Section */}
      <PartnersSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Contact Form */}
      <ContactForm />

      {/* Support Chat */}
      <SupportChat />
    </>
  );
}
