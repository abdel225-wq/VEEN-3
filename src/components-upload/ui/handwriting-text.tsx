"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface HandwritingTextProps {
  children: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  delay?: number;
}

export function HandwritingText({
  children,
  color = "#006B6F",
  size = "lg",
  className = "",
  delay = 0,
}: HandwritingTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShouldAnimate(true), delay * 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, delay]);

  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl lg:text-6xl",
    xl: "text-5xl md:text-6xl lg:text-7xl",
  };

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      {/* Background text (fully visible) */}
      <h2
        className={`${sizeClasses[size]} font-bold tracking-tight handwriting relative`}
        style={{ color }}
      >
        {children}
      </h2>
      
      {/* Animated overlay that reveals the text */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
        style={{ 
          backgroundSize: "200% 100%",
          backgroundPosition: shouldAnimate ? "200% 0" : "0% 0",
        }}
        initial={{ backgroundPosition: "0% 0" }}
        animate={shouldAnimate ? { backgroundPosition: "200% 0" } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      
      {/* Underline animation */}
      <motion.svg
        className="w-full h-2 mt-1"
        viewBox="0 0 300 8"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 4 Q 75 1, 150 4 T 300 4"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={shouldAnimate ? { pathLength: 1, opacity: 0.4 } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        />
      </motion.svg>
    </div>
  );
}

// Animated letter-by-letter reveal
export function HandwritingReveal({
  children,
  color = "#006B6F",
  size = "lg",
  className = "",
  delay = 0,
}: HandwritingTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const letters = children.split("");

  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl lg:text-6xl",
    xl: "text-5xl md:text-6xl lg:text-7xl",
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <h2 className={`${sizeClasses[size]} font-bold tracking-tight handwriting flex flex-wrap justify-center`}>
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            style={{ color }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.1,
              delay: delay + index * 0.03,
              ease: "easeOut",
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </h2>
      
      {/* Decorative underline */}
      <motion.div
        className="h-1 mt-2 rounded-full mx-auto"
        style={{ backgroundColor: color, maxWidth: "80%" }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: delay + letters.length * 0.03 + 0.2 }}
      />
    </div>
  );
}

// Glowing text effect
export function GlowingHandwriting({
  children,
  color = "#006B6F",
  size = "lg",
  className = "",
}: Omit<HandwritingTextProps, "delay">) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl lg:text-6xl",
    xl: "text-5xl md:text-6xl lg:text-7xl",
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.h2
        className={`${sizeClasses[size]} font-bold tracking-tight handwriting relative`}
        style={{ 
          color,
          textShadow: isInView ? `0 0 20px ${color}40` : "none",
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {children}
      </motion.h2>
      
      {/* Animated glow underline */}
      <motion.div
        className="h-0.5 mt-2 rounded-full mx-auto"
        style={{ 
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          maxWidth: "60%",
        }}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      />
    </div>
  );
}
