"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Hash,
  Sparkles,
  BedDouble,
  Heart,
  Move,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─────────────────────────────────────────────
// Category icon mapping
// ─────────────────────────────────────────────
const categoryIconMap: Record<string, LucideIcon> = {
  "lf-transfer": Move,
  "bed-bescherming": BedDouble,
  "kussens-positionering": Heart,
  "textiel-hygiene": Droplets,
  "zorginrichting": Wrench,
};

function getCategoryIcon(category: string): LucideIcon {
  return categoryIconMap[category] || Package;
}

const tagColors: Record<string, string> = {
  "B2B": "bg-slate-100 text-slate-700",
  "B2B/B2C": "bg-[#00B0CA]/10 text-[#008b9f]",
  "LF": "bg-amber-50 text-amber-700",
  "Bestseller": "bg-green-50 text-green-700",
  "AD": "bg-purple-50 text-purple-700",
  "Hygiëne": "bg-cyan-50 text-cyan-700",
  "Protect": "bg-rose-50 text-rose-700",
  "Project": "bg-[#D35400]/10 text-[#D35400]",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

// ─────────────────────────────────────────────
interface ProductDetailFallbackProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailFallback({
  product,
  relatedProducts,
}: ProductDetailFallbackProps) {
  const CategoryIcon = getCategoryIcon(product.category);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <motion.nav
          className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/" className="hover:text-[#00B0CA] transition-colors">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/producten" className="hover:text-[#00B0CA] transition-colors">
            Producten
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-foreground font-medium">{product.title}</span>
        </motion.nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl relative overflow-hidden group">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {/* Tag */}
              <div className="absolute top-6 left-6 z-10">
                <Badge
                  className={
                    tagColors[product.tag] || "bg-slate-100 text-slate-700"
                  }
                  variant="secondary"
                >
                  {product.tag}
                </Badge>
              </div>
              {/* Category icon */}
              <div className="absolute bottom-5 right-5 z-10">
                <motion.div
                  className="p-2.5 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <CategoryIcon className="h-5 w-5 text-[#00B0CA]" />
                </motion.div>
              </div>
              {/* Article number */}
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

          {/* Product Info */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Audience badges */}
            <motion.div className="flex flex-wrap gap-2" variants={itemVariants}>
              {product.audience.map((a) => (
                <Badge key={a} variant="outline" className="gap-1 border-[#00B0CA]/30 text-[#008b9f]">
                  {a === "B2B" ? (
                    <Building2 className="h-3 w-3" />
                  ) : (
                    <Home className="h-3 w-3" />
                  )}
                  {a}
                </Badge>
              ))}
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-3xl md:text-4xl font-bold"
              variants={itemVariants}
            >
              {product.title}
            </motion.h1>

            {/* Short description */}
            <motion.p className="text-lg text-muted-foreground" variants={itemVariants}>
              {product.short}
            </motion.p>

            {/* Description */}
            {product.description && (
              <motion.p className="text-foreground" variants={itemVariants}>
                {product.description}
              </motion.p>
            )}

            {/* Features */}
            {product.features && (
              <motion.div className="space-y-3" variants={itemVariants}>
                <h3 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#00B0CA]" />
                  Kenmerken
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-3 w-3 text-[#00B0CA] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Specifications Card */}
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Package className="h-4 w-4 text-[#00B0CA]" />
                    Specificaties
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between sm:block">
                        <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                        <dd className="text-sm font-medium">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <Link href="/offerte" className="flex-1">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-[#00B0CA] to-[#008b9f] text-white shadow-lg shadow-[#00B0CA]/20"
                >
                  Offerte aanvragen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/zorggesprek" className="flex-1">
                <Button size="lg" variant="outline" className="w-full border-[#00B0CA]/30 text-[#008b9f]">
                  Vraag over dit product
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Cleaning & Maintenance */}
        <motion.div
          className="mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Cleaning */}
                <motion.div variants={itemVariants}>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-[#00B0CA]/10">
                      <Droplets className="h-5 w-5 text-[#00B0CA]" />
                    </div>
                    Reiniging & Onderhoud
                  </h3>
                  <ul className="space-y-3">
                    {product.cleaning.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Shield className="h-4 w-4 text-[#00B0CA] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Downloads */}
                <motion.div variants={itemVariants}>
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
                          className="flex items-center gap-3 text-sm text-[#008b9f] hover:text-[#00B0CA] transition-colors group"
                        >
                          <div className="p-1.5 rounded-lg bg-slate-100 group-hover:bg-[#00B0CA]/10 transition-colors">
                            <Download className="h-3.5 w-3.5" />
                          </div>
                          <span>{download.label}</span>
                          <ArrowRight className="h-3 w-3 text-slate-300 ml-auto group-hover:text-[#00B0CA] transition-colors" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Applications */}
        {product.applications && (
          <motion.div
            className="mt-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-lg font-semibold mb-4">Toepassingen</h3>
            <div className="flex flex-wrap gap-2">
              {product.applications.map((app) => (
                <Badge key={app} variant="secondary" className="bg-white border border-slate-200 text-slate-700">
                  {app}
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            className="mt-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div
              className="flex items-center justify-between mb-6"
              variants={itemVariants}
            >
              <h2 className="text-2xl font-bold">Gerelateerde producten</h2>
              <Link href="/producten">
                <Button variant="ghost" className="text-[#008b9f] hover:text-[#00B0CA] hover:bg-[#00B0CA]/5">
                  Bekijk alle producten
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => {
                const RelCatIcon = getCategoryIcon(p.category);
                return (
                  <motion.div key={p.slug} variants={itemVariants}>
                    <Link href={`/product/${p.slug}`}>
                      <Card className="group hover:shadow-lg transition-all duration-300 hover:border-[#00B0CA]/30 overflow-hidden h-full">
                        <div className="aspect-[4/3] bg-gradient-to-br from-slate-50 to-slate-100 relative">
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                          <div className="absolute top-3 left-3 z-10">
                            <Badge
                              className={tagColors[p.tag] || "bg-slate-100 text-slate-700"}
                              variant="secondary"
                            >
                              {p.tag}
                            </Badge>
                          </div>
                          <div className="absolute top-3 right-3 z-10">
                            <div className="p-1.5 rounded-lg bg-white/90 backdrop-blur-sm shadow-sm">
                              <RelCatIcon className="h-3.5 w-3.5 text-[#00B0CA]" />
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium text-sm group-hover:text-[#00B0CA] transition-colors line-clamp-2">
                            {p.title}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                            {p.short}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Back link */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link href="/producten">
            <Button variant="ghost" className="text-slate-600 hover:text-[#00B0CA] hover:bg-[#00B0CA]/5">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Terug naar producten
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
