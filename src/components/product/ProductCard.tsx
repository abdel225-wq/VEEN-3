"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
  index?: number;
  icon?: LucideIcon;
}

const tagColors: Record<string, string> = {
  "B2B": "bg-slate-100 text-slate-700",
  "B2B/B2C": "bg-[#1ABC9C]/10 text-[#16A085]",
  "LF": "bg-amber-50 text-amber-700",
  "Bestseller": "bg-[#2ECC71]/10 text-[#27AE60]",
  "AD": "bg-purple-50 text-purple-700",
  "Hygiëne": "bg-cyan-50 text-cyan-700",
  "Protect": "bg-rose-50 text-rose-700",
  "Project": "bg-[#D35400]/10 text-[#D35400]",
};

export function ProductCard({ product, index = 0, icon: Icon }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:border-[#1ABC9C]/30 overflow-hidden cursor-pointer">
          {/* Product image */}
          <div className="aspect-[4/3] bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
            
            {/* Product Icon Overlay */}
            {Icon && (
              <motion.div 
                className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Icon className="h-5 w-5 text-[#1ABC9C]" />
              </motion.div>
            )}
            
            {/* Tag badges */}
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              <Badge className={tagColors[product.tag] || "bg-slate-100 text-slate-700"} variant="secondary">
                {product.tag}
              </Badge>
              {/* Tailor-made badge */}
              <Badge className="bg-gradient-to-r from-[#0F4C81] to-[#00A7A5] text-white text-xs" variant="secondary">
                <Sparkles className="h-3 w-3 mr-1" />
                Op Maat
              </Badge>
            </div>
            
            {/* Hover overlay */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-t from-[#1ABC9C]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
            />
          </div>
          
          <CardContent className="p-5">
            <h3 className="font-semibold text-lg mb-2 group-hover:text-[#1ABC9C] transition-colors line-clamp-2">
              {product.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {product.short}
            </p>
            
            {/* Key specs preview */}
            <div className="flex flex-wrap gap-2 mb-4">
              {product.specs.slice(0, 2).map((spec) => (
                <span key={spec.label} className="text-xs bg-[#e0f7fa] px-2 py-1 rounded text-[#16A085]">
                  {spec.value}
                </span>
              ))}
            </div>
            
            {/* Differentiation message */}
            <p className="text-xs text-[#6BC17E] mb-3 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Gemaakt naar uw specifieke wensen
            </p>
            
            {/* Audience badges */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {product.audience.map((a) => (
                  <Badge key={a} variant="outline" className="text-xs border-[#1ABC9C]/30 text-[#16A085]">
                    {a}
                  </Badge>
                ))}
              </div>
              <motion.div
                animate={{ x: 0 }}
                whileHover={{ x: 4 }}
              >
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#D35400] transition-colors" />
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  );
}

export function ProductCardCompact({ product, index = 0, icon: Icon }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`}>
      <motion.div 
        className="group flex items-center gap-4 p-4 rounded-xl hover:bg-[#e0f7fa]/50 transition-colors"
        whileHover={{ x: 4 }}
      >
        <div className="w-16 h-16 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden relative">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="64px"
          />
          {Icon && (
            <div className="absolute bottom-1 right-1 p-1 rounded bg-white/80">
              <Icon className="h-3 w-3 text-[#1ABC9C]" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-sm group-hover:text-[#1ABC9C] transition-colors truncate">
              {product.title}
            </h4>
            <Badge className={tagColors[product.tag] || "bg-slate-100 text-slate-700"} variant="secondary">
              {product.tag}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {product.short}
          </p>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#D35400] transition-colors flex-shrink-0" />
      </motion.div>
    </Link>
  );
}
