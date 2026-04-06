"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface HandwritingTextProps {
  text: string;
  className?: string;
  color?: string;
  delay?: number;
  size?: "sm" | "md" | "lg" | "xl";
}

export function HandwritingText({ 
  text, 
  className = "", 
  color = "#0F4C81",
  delay = 0,
  size = "lg"
}: HandwritingTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl lg:text-6xl",
    xl: "text-5xl md:text-6xl lg:text-7xl"
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <span 
        className={`${sizeClasses[size]} font-[family-name:var(--font-caveat)] opacity-20`}
        style={{ color }}
      >
        {text}
      </span>
      <motion.span
        className={`absolute inset-0 ${sizeClasses[size]} font-[family-name:var(--font-caveat)]`}
        style={{ color }}
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
        transition={{ duration: 1.5, delay, ease: "easeOut" }}
      >
        {text}
      </motion.span>
    </div>
  );
}

interface HandwritingHeaderProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export function HandwritingHeader({ 
  children, 
  className = "", 
  color = "#0F4C81" 
}: HandwritingHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative py-4">
      <h2 
        className={`
          text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold
          tracking-tight leading-tight font-[family-name:var(--font-caveat)]
          ${className}
        `}
        style={{ color }}
      >
        <span className="opacity-20">{children}</span>
        <motion.span
          className="absolute inset-0"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {children}
        </motion.span>
      </h2>
    </div>
  );
}

interface HandwritingDividerProps { 
  text: string; 
  color?: string; 
}

export function HandwritingDivider({ text, color = "#00A7A5" }: HandwritingDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="relative py-6 md:py-10 overflow-hidden">
      <div className="flex items-center justify-center gap-4">
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:block h-px w-16 md:w-24 origin-left"
          style={{ backgroundColor: `${color}40` }}
        />
        <div className="relative">
          <h3 
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center font-[family-name:var(--font-caveat)] opacity-20"
            style={{ color }}
          >
            {text}
          </h3>
          <motion.h3
            className="absolute inset-0 text-2xl sm:text-3xl md:text-4xl font-semibold text-center font-[family-name:var(--font-caveat)]"
            style={{ color }}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {text}
          </motion.h3>
        </div>
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:block h-px w-16 md:w-24 origin-right"
          style={{ backgroundColor: `${color}40` }}
        />
      </div>
    </div>
  );
}

// Number Reveal with handwriting style
interface NumberRevealProps {
  number: string;
  label: string;
  color?: string;
  delay?: number;
}

export function NumberReveal({ 
  number, 
  label, 
  color = "#00A7A5",
  delay = 0 
}: NumberRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <div ref={ref} className="text-center">
      <div className="relative inline-block">
        <span 
          className="text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-caveat)] opacity-20"
          style={{ color }}
        >
          {number}
        </span>
        <motion.span
          className="absolute inset-0 text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-caveat)]"
          style={{ color }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        >
          {number}
        </motion.span>
      </div>
      <p className="text-sm md:text-base text-[#5a6872] mt-2 font-medium">{label}</p>
    </div>
  );
}

// Animated counter that counts up
interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  color?: string;
  delay?: number;
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  label,
  color = "#0F4C81",
  delay = 0
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <div ref={ref} className="text-center">
      <div className="relative inline-block">
        <motion.span 
          className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-caveat)]"
          style={{ color }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay }}
        >
          {isInView ? (
            <CountUp target={target} suffix={suffix} prefix={prefix} delay={delay} />
          ) : (
            `${prefix}0${suffix}`
          )}
        </motion.span>
      </div>
      <p className="text-sm md:text-base text-[#5a6872] mt-2">{label}</p>
    </div>
  );
}

// Helper component for counting
function CountUp({ target, suffix, prefix, delay }: { target: number; suffix: string; prefix: string; delay: number }) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(interval);
    }, delay * 1000);
    
    return () => clearTimeout(timeout);
  }, [target, delay]);

  return <>{prefix}{count}{suffix}</>;
}

import React from "react";
