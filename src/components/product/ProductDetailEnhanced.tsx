"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Shield,
  Droplets,
  FileText,
  CheckCircle2,
  Building2,
  Home,
  Package,
  Layers,
  Gauge,
  Ruler,
  WashingMachine,
  Clock,
  ShieldCheck,
  Activity,
  Thermometer,
  Move,
  BedDouble,
  Heart,
  Wrench,
  Sparkles,
  BadgeCheck,
  Hash,
  Wind,
  ArrowRightLeft,
  Maximize,
  Weight,
  Hospital,
  Stethoscope,
  UserCog,
  RotateCcw,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─────────────────────────────────────────────
// Icon mapping
// ─────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  Layers,
  Gauge,
  Ruler,
  WashingMachine,
  Clock,
  ShieldCheck,
  Activity,
  Thermometer,
  CheckCircle2,
  Droplets,
  Wind,
  ArrowRightLeft,
  Maximize,
  Weight,
  Hospital,
  Stethoscope,
  UserCog,
  RotateCcw,
  Zap,
  Move,
  BedDouble,
  Heart,
  Wrench,
  Shield,
  FileText,
  Building2,
  Home,
  Package,
  Sparkles,
  BadgeCheck,
  Hash,
};

function getIcon(name: string): LucideIcon {
  return iconMap[name] || Package;
}

// ─────────────────────────────────────────────
// Custom hooks
// ─────────────────────────────────────────────
function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, isInView]);

  return { count, ref };
}

// ─────────────────────────────────────────────
// Animation variants
// ─────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

// ─────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────
interface ProductDetailEnhancedProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailEnhanced({
  product,
  relatedProducts,
}: ProductDetailEnhancedProps) {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* ── Breadcrumb ── */}
      <nav className="bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-[#00B0CA] transition-colors">
                Home
              </Link>
            </li>
            <li className="text-slate-300">/</li>
            <li>
              <Link href="/producten" className="hover:text-[#00B0CA] transition-colors">
                Producten
              </Link>
            </li>
            <li className="text-slate-300">/</li>
            <li className="text-foreground font-medium truncate max-w-[200px]">
              {product.title}
            </li>
          </ol>
        </div>
      </nav>

      {/* ══════════════════════════════════════════
          A. HERO SECTION
      ══════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-[#f0fdfa] via-[#ecfeff] to-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Hero Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="relative aspect-square bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl overflow-hidden group">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />

                {/* Pulse ring border effect on hover */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#00B0CA]/30 transition-all duration-500" />
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-[#00B0CA]/20 pointer-events-none"
                  initial={false}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(0,176,202,0.1)",
                      "0 0 0 12px rgba(0,176,202,0)",
                    ],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                />

                {/* Tag badge */}
                <div className="absolute top-5 left-5 z-10">
                  <Badge className="bg-gradient-to-r from-[#00B0CA] to-[#008b9f] text-white text-xs font-semibold px-3 py-1">
                    <Sparkles className="h-3 w-3 mr-1" />
                    {product.tag}
                  </Badge>
                </div>

                {/* Article number badge */}
                {product.articleNumber && (
                  <div className="absolute bottom-5 left-5 z-10">
                    <Badge className="bg-white/90 backdrop-blur-sm text-slate-700 text-xs border border-slate-200">
                      <Hash className="h-3 w-3 mr-1" />
                      {product.articleNumber}
                    </Badge>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Hero Info */}
            <motion.div
              className="space-y-5"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              {/* Audience badges */}
              <motion.div className="flex flex-wrap gap-2" variants={itemVariants}>
                {product.audience.map((a) => (
                  <Badge
                    key={a}
                    variant="outline"
                    className="gap-1 border-[#00B0CA]/30 text-[#008b9f]"
                  >
                    {a === "B2B" ? (
                      <Building2 className="h-3 w-3" />
                    ) : (
                      <Home className="h-3 w-3" />
                    )}
                    {a}
                  </Badge>
                ))}
                {product.category && (
                  <Badge className="bg-[#00B0CA]/10 text-[#008b9f] text-xs">
                    {(() => {
                      const CatIcon = getIcon(getCategoryIcon(product.category));
                      return <CatIcon className="h-3 w-3 mr-1" />;
                    })()}
                    {getCategoryLabel(product.category)}
                  </Badge>
                )}
              </motion.div>

              {/* Title */}
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight"
                variants={itemVariants}
              >
                {product.title}
              </motion.h1>

              {/* Short description */}
              <motion.p
                className="text-lg text-slate-600 leading-relaxed"
                variants={itemVariants}
              >
                {product.short}
              </motion.p>

              {/* Full description */}
              {product.description && (
                <motion.p className="text-slate-500 leading-relaxed" variants={itemVariants}>
                  {product.description}
                </motion.p>
              )}

              {/* Registration number & certifications */}
              <motion.div
                className="flex flex-wrap gap-3 items-center"
                variants={itemVariants}
              >
                {product.registrationNumber && (
                  <div className="flex items-center gap-2 bg-[#00B0CA]/5 border border-[#00B0CA]/20 rounded-lg px-3 py-2">
                    <BadgeCheck className="h-4 w-4 text-[#00B0CA]" />
                    <div>
                      <p className="text-xs text-slate-500">Registratienummer</p>
                      <p className="text-sm font-semibold text-[#008b9f] font-mono">
                        {product.registrationNumber}
                      </p>
                    </div>
                  </div>
                )}
                {product.articleNumber && (
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                    <Hash className="h-4 w-4 text-slate-500" />
                    <div>
                      <p className="text-xs text-slate-500">Artikelnummer</p>
                      <p className="text-sm font-semibold text-slate-700 font-mono">
                        {product.articleNumber}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Certification badges */}
              {product.certifications && product.certifications.length > 0 && (
                <motion.div className="flex flex-wrap gap-2" variants={itemVariants}>
                  {product.certifications.map((cert) => (
                    <Badge
                      key={cert}
                      className="bg-emerald-50 text-emerald-700 text-xs border border-emerald-100"
                      variant="secondary"
                    >
                      <ShieldCheck className="h-3 w-3 mr-1" />
                      {cert}
                    </Badge>
                  ))}
                </motion.div>
              )}

              {/* Floating delivery badge */}
              <motion.div
                className="inline-block"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 bg-gradient-to-r from-[#D35400]/10 to-[#D35400]/5 border border-[#D35400]/20 rounded-full px-4 py-2">
                  <Building2 className="h-4 w-4 text-[#D35400]" />
                  <span className="text-sm font-medium text-[#D35400]">
                    Geleverd aan Amsterdam UMC
                  </span>
                  <BadgeCheck className="h-4 w-4 text-[#D35400]" />
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-3 pt-2"
                variants={itemVariants}
              >
                <Link href="/offerte" className="flex-1">
                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#00B0CA] to-[#008b9f] hover:from-[#008b9f] hover:to-[#006d80] text-white shadow-lg shadow-[#00B0CA]/20 transition-all duration-300"
                  >
                    Offerte aanvragen
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </motion.span>
                  </Button>
                </Link>
                <Link href="/zorggesprek" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full border-[#00B0CA]/30 text-[#008b9f] hover:bg-[#00B0CA]/5">
                    Vraag over dit product
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          C. PERFORMANCE METRICS DASHBOARD
      ══════════════════════════════════════════ */}
      {product.performanceMetrics && product.performanceMetrics.length > 0 && (
        <section className="bg-slate-50 border-y border-slate-100">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <motion.div
              className="text-center mb-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Badge className="bg-[#00B0CA]/10 text-[#008b9f] text-xs mb-3">
                <Gauge className="h-3 w-3 mr-1" />
                Prestatie-indicatoren
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Technische prestaties
              </h2>
              <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
                Objectief gemeten waarden die de kwaliteit en prestaties van dit product aantonen
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {product.performanceMetrics.map((metric) => (
                <MetricCard key={metric.label} metric={metric} />
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════
          B. ANIMATED SPECIFICATION GROUPS
      ══════════════════════════════════════════ */}
      {product.specGroups && product.specGroups.length > 0 && (
        <section className="py-10 md:py-14">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center mb-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Badge className="bg-[#00B0CA]/10 text-[#008b9f] text-xs mb-3">
                <Layers className="h-3 w-3 mr-1" />
                Specificaties
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Gedetailleerde productspecificaties
              </h2>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {product.specGroups.map((group) => (
                <SpecGroupCard key={group.title} group={group} />
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════
          D. FEATURE SHOWCASE SECTION
      ══════════════════════════════════════════ */}
      <FeatureShowcase product={product} />

      {/* ══════════════════════════════════════════
          CLEANING & DOWNLOADS
      ══════════════════════════════════════════ */}
      <section className="py-10 md:py-14 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-[#00B0CA]/10">
                      <Droplets className="h-5 w-5 text-[#00B0CA]" />
                    </div>
                    Reiniging & Onderhoud
                  </h3>
                  <ul className="space-y-3">
                    {product.cleaning.map((item, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={itemVariants}
                      >
                        <Shield className="h-4 w-4 text-[#00B0CA] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-600">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-[#D35400]/10">
                      <FileText className="h-5 w-5 text-[#D35400]" />
                    </div>
                    Downloads
                  </h3>
                  <ul className="space-y-3">
                    {product.downloads.map((download) => (
                      <li key={download.label}>
                        <a
                          href={download.href}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                        >
                          <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-[#D35400]/10 transition-colors">
                            <Download className="h-4 w-4 text-slate-500 group-hover:text-[#D35400] transition-colors" />
                          </div>
                          <span className="text-sm font-medium text-slate-700 group-hover:text-[#D35400] transition-colors">
                            {download.label}
                          </span>
                          <ArrowRight className="h-3 w-3 text-slate-300 ml-auto group-hover:text-[#D35400] group-hover:translate-x-1 transition-all" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          E. APPLICATIONS & CERTIFICATIONS
      ══════════════════════════════════════════ */}
      {product.applications && product.applications.length > 0 && (
        <section className="py-10 md:py-14">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center mb-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <Badge className="bg-[#D35400]/10 text-[#D35400] text-xs mb-3">
                <Hospital className="h-3 w-3 mr-1" />
                Toepassingen
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Waar wordt dit product gebruikt?
              </h2>
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-center gap-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {product.applications.map((app) => (
                <motion.div
                  key={app}
                  whileHover={{ scale: 1.05, y: -2 }}
                  variants={itemVariants}
                >
                  <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2.5 shadow-sm hover:shadow-md hover:border-[#00B0CA]/30 transition-all duration-300">
                    <Stethoscope className="h-3.5 w-3.5 text-[#00B0CA]" />
                    <span className="text-sm font-medium text-slate-700">{app}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Registration number display */}
            {product.registrationNumber && (
              <motion.div
                className="flex justify-center mt-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
              >
                <div className="bg-gradient-to-r from-[#00B0CA] to-[#008b9f] rounded-2xl px-8 py-4 text-white text-center shadow-lg shadow-[#00B0CA]/20">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <BadgeCheck className="h-5 w-5" />
                    <span className="text-sm font-medium opacity-90">Geregistreerd product</span>
                  </div>
                  <p className="text-lg font-bold font-mono tracking-wider">
                    {product.registrationNumber}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════
          G. RELATED PRODUCTS
      ══════════════════════════════════════════ */}
      {relatedProducts.length > 0 && (
        <section className="py-10 md:py-14 bg-slate-50 border-t border-slate-100">
          <div className="container mx-auto px-4">
            <motion.div
              className="flex items-center justify-between mb-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <div>
                <Badge className="bg-[#00B0CA]/10 text-[#008b9f] text-xs mb-2">
                  <Package className="h-3 w-3 mr-1" />
                  Vergelijkbare producten
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Gerelateerde producten
                </h2>
              </div>
              <Link href="/producten" className="hidden md:block">
                <Button variant="ghost" className="text-[#008b9f] hover:text-[#00B0CA] hover:bg-[#00B0CA]/5">
                  Bekijk alle producten
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {relatedProducts.map((p) => (
                <motion.div key={p.slug} variants={itemVariants}>
                  <Link href={`/product/${p.slug}`}>
                    <Card className="group hover:shadow-xl transition-all duration-300 hover:border-[#00B0CA]/30 overflow-hidden cursor-pointer h-full">
                      <div className="aspect-[4/3] bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                        <div className="absolute top-3 left-3 z-10">
                          <Badge className="bg-white/90 backdrop-blur-sm text-slate-700 text-xs border border-slate-200">
                            {p.tag}
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3 z-10">
                          <div className="p-1.5 rounded-lg bg-white/90 backdrop-blur-sm">
                            {(() => {
                              const CatIcon = getCategoryIconComponent(p.category);
                              return <CatIcon className="h-3.5 w-3.5 text-[#00B0CA]" />;
                            })()}
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-medium text-sm group-hover:text-[#00B0CA] transition-colors line-clamp-2">
                          {p.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">{p.short}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex justify-center mt-6 md:hidden">
              <Link href="/producten">
                <Button variant="ghost" className="text-[#008b9f]">
                  Bekijk alle producten
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Back link */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Link href="/producten">
            <Button variant="ghost" className="text-slate-600 hover:text-[#00B0CA] hover:bg-[#00B0CA]/5">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Terug naar producten
            </Button>
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          F. STICKY CTA BAR (mobile)
      ══════════════════════════════════════════ */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="container mx-auto px-4 py-3 flex gap-3">
              <Link href="/offerte" className="flex-1">
                <Button className="w-full bg-gradient-to-r from-[#00B0CA] to-[#008b9f] text-white shadow-md">
                  Offerte aanvragen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/zorggesprek" className="flex-1">
                <Button variant="outline" className="w-full border-[#00B0CA]/30 text-[#008b9f]">
                  Vraag stellen
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function MetricCard({ metric }: { metric: import("@/lib/catalog").PerformanceMetric }) {
  const Icon = getIcon(metric.icon);
  const numericValue = parseFloat(metric.value);
  const isDecimal = metric.value.includes(".");
  const { count, ref } = useCountUp(
    isDecimal ? Math.round(numericValue * 100) : Math.round(numericValue),
    2000
  );
  const displayValue = isDecimal ? (count / 100).toFixed(2) : count;

  return (
    <motion.div variants={itemVariants}>
      <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center p-4 h-full">
        <div ref={ref} className="flex flex-col items-center gap-3">
          {/* Icon */}
          <div
            className="p-3 rounded-2xl transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${metric.color}15` }}
          >
            <Icon className="h-6 w-6" style={{ color: metric.color }} />
          </div>

          {/* Value */}
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-bold text-slate-900">
              {displayValue}
              <span className="text-sm font-medium text-slate-400 ml-1">{metric.unit}</span>
            </p>
            <p className="text-xs text-slate-500 font-medium">{metric.label}</p>
          </div>

          {/* Progress bar */}
          {metric.max !== undefined && (
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: metric.color }}
                initial={{ width: 0 }}
                whileInView={{ width: `${metric.max}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
              />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

function SpecGroupCard({ group }: { group: import("@/lib/catalog").SpecGroup }) {
  const Icon = getIcon(group.icon);

  return (
    <motion.div variants={itemVariants}>
      <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
        <CardContent className="p-5">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-[#00B0CA]/10 text-[#00B0CA] group-hover:bg-[#00B0CA] group-hover:text-white transition-all duration-300">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{group.title}</h3>
              <div className="h-0.5 bg-gradient-to-r from-[#00B0CA] to-transparent mt-1 w-12 rounded-full group-hover:w-16 transition-all duration-500" />
            </div>
          </div>

          {/* Spec items */}
          <div className="space-y-2.5">
            {group.items.map((item, idx) => (
              <motion.div
                key={item.label}
                className="flex items-start gap-2"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#00B0CA] mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500">{item.label}</p>
                  {item.highlight ? (
                    <span className="inline-block text-sm font-medium text-[#008b9f] bg-[#00B0CA]/10 px-2 py-0.5 rounded-md mt-0.5">
                      {item.value}
                    </span>
                  ) : (
                    <p className="text-sm font-medium text-slate-700 mt-0.5">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function FeatureShowcase({ product }: { product: Product }) {
  const featureGroups = [
    {
      title: "Hygiëne & Infectiepreventie",
      icon: ShieldCheck,
      color: "#00B0CA",
      bgGradient: "from-[#00B0CA]/5 to-[#00B0CA]/0",
      borderColor: "border-[#00B0CA]/20",
      features: [
        "Vloeistofdicht en urinebestendig",
        "RF-gelaste naden (lekvrij)",
      ],
    },
    {
      title: "Functionele Prestaties",
      icon: Activity,
      color: "#6BC17E",
      bgGradient: "from-[#6BC17E]/5 to-[#6BC17E]/0",
      borderColor: "border-[#6BC17E]/20",
      features: [
        "Vermindert fysieke belasting van zorgpersoneel",
        "Ondersteunt repositionering, transfer en mobilisatie",
        "Compatibel met wisseldruk- en ICU-matrassen",
      ],
    },
    {
      title: "Comfort & Microklimaat",
      icon: Thermometer,
      color: "#D35400",
      bgGradient: "from-[#D35400]/5 to-[#D35400]/0",
      borderColor: "border-[#D35400]/20",
      features: [
        "Ademend (vocht- en warmteregulatie)",
        "Ondersteunt huidintegriteit",
        "Stil en comfortabel",
        "Vrij van ftalaten en schadelijke stoffen",
      ],
    },
  ];

  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
        >
          <Badge className="bg-[#6BC17E]/10 text-[#6BC17E] text-xs mb-3">
            <Activity className="h-3 w-3 mr-1" />
            Waarom dit product?
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Productvoordelen op een rij
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {featureGroups.map((group) => (
            <motion.div key={group.title} variants={itemVariants}>
              <Card
                className={`group h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border ${group.borderColor} overflow-hidden`}
              >
                <div className={`h-1.5 bg-gradient-to-r ${group.bgGradient}`} />
                <CardContent className="p-6">
                  {/* Icon + Title */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{ backgroundColor: `${group.color}15` }}
                    >
                      <group.icon className="h-6 w-6" style={{ color: group.color }} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{group.title}</h3>
                  </div>

                  {/* Features list */}
                  <ul className="space-y-3">
                    {group.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-2.5"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.08 }}
                      >
                        <CheckCircle2
                          className="h-4 w-4 mt-0.5 flex-shrink-0"
                          style={{ color: group.color }}
                        />
                        <span className="text-sm text-slate-600 leading-relaxed">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Helper functions
// ─────────────────────────────────────────────

const categoryIconMap: Record<string, string> = {
  "lf-transfer": "Move",
  "bed-bescherming": "BedDouble",
  "kussens-positionering": "Heart",
  "textiel-hygiene": "Droplets",
  "zorginrichting": "Wrench",
};

const categoryLabelMap: Record<string, string> = {
  "lf-transfer": "Low Friction & Transfer",
  "bed-bescherming": "Bedbescherming",
  "kussens-positionering": "Kussens & Positionering",
  "textiel-hygiene": "Textiel & Hygiëne",
  "zorginrichting": "Zorginrichting",
};

function getCategoryIcon(category: string): string {
  return categoryIconMap[category] || "Package";
}

function getCategoryLabel(category: string): string {
  return categoryLabelMap[category] || category;
}

function getCategoryIconComponent(category: string): LucideIcon {
  return getIcon(getCategoryIcon(category));
}
