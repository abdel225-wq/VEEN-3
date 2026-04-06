"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  ArrowRight,
  Heart
} from "lucide-react";
import { AnimatedLogo } from "./animated-logo";

const footerLinks = {
  products: [
    { name: "Bedaccessoires", href: "/producten/bedhekshoes" },
    { name: "Zorgtextiel", href: "/producten/zorgtextiel" },
    { name: "Positioneringskussens", href: "/producten/positioneringskussens" },
    { name: "Zorgkasten", href: "/producten/zorgkasten" },
  ],
  solutions: [
    { name: "Voor Instellingen", href: "/hospital" },
    { name: "Voor Thuis", href: "/caregivers" },
    { name: "CareConnect", href: "/veencare" },
    { name: "Zorggesprek", href: "/zorggesprek" },
  ],
  company: [
    { name: "Over VeenMediq", href: "/over-ons" },
    { name: "Documentatie", href: "/kwaliteit-compliance" },
    { name: "Vacatures", href: "/vacatures" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Algemene Voorwaarden", href: "/voorwaarden" },
    { name: "Cookiebeleid", href: "/cookies" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
];

export function SeamlessFooter() {
  const [gradientOffset, setGradientOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGradientOffset(prev => (prev + 0.3) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, 
            #0F4C81 0%, 
            #0a3459 25%, 
            #0F4C81 50%, 
            #007a78 75%, 
            #00A7A5 100%
          )`,
          backgroundSize: "400% 400%",
          backgroundPosition: `${gradientOffset}% ${gradientOffset}%`,
        }}
      />

      {/* Glow effects */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "rgba(0, 167, 165, 0.2)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl"
        style={{ background: "rgba(107, 193, 126, 0.2)" }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative">
        {/* Newsletter section */}
        <div className="border-b border-white/10">
          <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Blijf op de hoogte
                </h3>
                <p className="text-white/70">
                  Ontvang updates over nieuwe producten en zorginnovaties
                </p>
              </div>
              
              <form className="flex w-full md:w-auto gap-3">
                <input
                  type="email"
                  placeholder="Uw e-mailadres"
                  className="flex-1 md:w-80 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/40 backdrop-blur-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-xl bg-[#6BC17E] text-white font-medium hover:bg-[#5aad6d] transition-colors flex items-center gap-2"
                >
                  Aanmelden
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </form>
            </div>
          </div>
        </div>

        {/* Main footer content */}
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
            {/* Logo & description */}
            <div className="col-span-2">
              <AnimatedLogo size="md" className="mb-4" />
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                VeenMediq levert hoogwaardige zorgproducten voor instellingen en particulieren. 
                Procurement-ready met complete documentatie.
              </p>
              
              {/* Contact info */}
              <div className="space-y-3">
                <a 
                  href="tel:+31000000000" 
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#00A7A5]" />
                  <span className="text-sm">+31 (0)00 000 00 00</span>
                </a>
                <a 
                  href="mailto:info@veenmediq.nl" 
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00A7A5]" />
                  <span className="text-sm">info@veenmediq.nl</span>
                </a>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="h-4 w-4 text-[#00A7A5]" />
                  <span className="text-sm">Zorgstraat 123, 1234 AB Amsterdam</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors"
                      aria-label={social.label}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-semibold text-white mb-4">Producten</h4>
              <ul className="space-y-3">
                {footerLinks.products.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="font-semibold text-white mb-4">Oplossingen</h4>
              <ul className="space-y-3">
                {footerLinks.solutions.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-white mb-4">Bedrijf</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-white mb-4">Juridisch</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-white/60">
                © {new Date().getFullYear()} VeenMediq. Alle rechten voorbehouden.
              </p>
              
              <motion.p 
                className="flex items-center gap-2 text-sm text-white/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Gemaakt met <Heart className="h-4 w-4 text-red-400 fill-red-400" /> voor de zorg
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
