"use client";

import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
    duration: duration * 1000,
  });

  const display = useTransform(spring, (current) => {
    return Math.round(current).toLocaleString("nl-NL");
  });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      spring.set(value);
      // Use requestAnimationFrame to defer setState
      requestAnimationFrame(() => {
        setHasAnimated(true);
      });
    }
  }, [isInView, value, spring, hasAnimated]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

// Stats grid component
interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  icon?: React.ReactNode;
  color: string;
}

interface StatsGridProps {
  stats: StatItem[];
  title?: string;
  subtitle?: string;
}

export function StatsGrid({ stats, title, subtitle }: StatsGridProps) {
  return (
    <section className="py-16 md:py-24 bg-medical-light">
      <div className="container mx-auto px-4">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-[#5a6872] max-w-2xl mx-auto">{subtitle}</p>
            )}
          </motion.div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative bg-white rounded-2xl p-6 md:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Background decoration */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(135deg, ${stat.color}05 0%, ${stat.color}10 100%)`,
                }}
              />

              {/* Icon */}
              {stat.icon && (
                <motion.div
                  className="relative mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${stat.color}15` }}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                >
                  <div style={{ color: stat.color }}>{stat.icon}</div>
                </motion.div>
              )}

              {/* Counter */}
              <div className="relative">
                <div className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                  />
                </div>
                <p className="text-sm text-[#5a6872]">{stat.label}</p>
              </div>

              {/* Decorative element */}
              <motion.div
                className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-50"
                style={{
                  background: `radial-gradient(circle, ${stat.color}20 0%, transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Achievement badges
interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface AchievementBadgesProps {
  achievements: Achievement[];
}

export function AchievementBadges({ achievements }: AchievementBadgesProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {achievements.map((achievement, index) => (
        <motion.div
          key={achievement.title}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
          whileHover={{ scale: 1.05, y: -4 }}
          className="flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-md border border-[#E6EEF3] cursor-pointer"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${achievement.color}15` }}
          >
            <div style={{ color: achievement.color }}>{achievement.icon}</div>
          </div>
          <div>
            <div className="font-semibold text-sm text-[#2F3A40]">
              {achievement.title}
            </div>
            <div className="text-xs text-[#5a6872]">{achievement.description}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
