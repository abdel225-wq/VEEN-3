"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Shield, Award, Heart, Users,
  BookOpen, Lightbulb, Target, Globe,
  FileCheck, UserCheck, Building2, Phone,
  Calendar, MessageSquare, CheckCircle2, Sparkles, BadgeCheck,
  ChevronDown
} from "lucide-react";
import { HandwritingReveal } from "@/components/ui/handwriting-text";

// ============================================
// STAT NUMBER - Schoon en professioneel
// ============================================
function StatNumber({ 
  value, 
  suffix = "", 
  label,
  delay = 0
}: { 
  value: number; 
  suffix?: string;
  label: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="text-center">
      <motion.div 
        className="alarm-clock-display inline-block mb-3"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: delay * 0.1 }}
      >
        <div className="flex items-center justify-center gap-0.5">
          <span className="digital-led led-blue text-4xl md:text-5xl lg:text-6xl font-bold">
            {String(value).padStart(2, '0')}
          </span>
          {suffix && (
            <span className="digital-led led-blue text-2xl md:text-3xl font-bold">
              {suffix}
            </span>
          )}
        </div>
      </motion.div>
      <p className="text-sm md:text-base text-[#5a6872] font-medium">{label}</p>
    </div>
  );
}

// ============================================
// COLLAPSIBLE SECTION
// ============================================
function CollapsibleBlock({
  title,
  icon: Icon,
  color = "#00B0CA",
  defaultOpen = false,
  children,
}: {
  title: string;
  icon?: React.ElementType;
  color?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-[#B8E6F5] rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#E8F7FC]/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          {Icon && (
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${color}15` }}
            >
              <Icon className="h-4 w-4" style={{ color }} />
            </div>
          )}
          <span className="font-semibold text-[#2F3A40] text-sm md:text-base">{title}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-5 w-5" style={{ color }} />
        </motion.div>
      </button>
      
      <motion.div
        initial={defaultOpen ? { height: "auto" } : { height: 0 }}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="p-4 border-t border-[#B8E6F5]/50">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

const accreditationPillars = [
  {
    id: 1,
    title: "Erkend Zorgreferent",
    description: "Officieel erkend door de Nederlandse overheid als betrouwbare zorgreferent.",
    icon: Award,
    color: "#00B0CA",
    benefits: ["Geregistreerd bij RIVM", "Voldoet aan alle kwaliteitseisen", "Jaarlijkse herbeoordeling"],
  },
  {
    id: 2,
    title: "Kwaliteitsstandaarden",
    description: "Wij hanteren de hoogste kwaliteitsstandaarden voor alle onze zorgproducten.",
    icon: Shield,
    color: "#4FC3F7",
    benefits: ["ISO 9001 gecertificeerd", "CE keurmerk producten", "GMP waar van toepassing"],
  },
  {
    id: 3,
    title: "Deskundigheid",
    description: "Ons team bestaat uit ervaren zorgprofessionals met specialistische kennis.",
    icon: BookOpen,
    color: "#4CAF50",
    benefits: ["Erkende zorgdeskundigen", "Continue bijscholing", "Vakgerichte achtergrond"],
  },
  {
    id: 4,
    title: "Onafhankelijk Advies",
    description: "Wij geven eerlijk, onafhankelijk advies afgestemd op uw zorgsituatie.",
    icon: Lightbulb,
    color: "#0D47A1",
    benefits: ["Geen verplichtingen", "Objectieve vergelijking", "Persoonlijk adviesgesprek"],
  },
  {
    id: 5,
    title: "Toegankelijkheid",
    description: "Altijd bereikbaar voor vragen en ondersteuning.",
    icon: Globe,
    color: "#00838F",
    benefits: ["Online ondersteuning", "Telefonische bereikbaarheid", "Huisbezoek mogelijk"],
  },
  {
    id: 6,
    title: "Transparantie",
    description: "Duidelijke informatie over producten en prijzen.",
    icon: Target,
    color: "#006064",
    benefits: ["Duidelijke prijzen", "Productspecificaties", "Leveringsstatus tracking"],
  },
];

const certifications = [
  { name: "ISO 9001:2015", icon: FileCheck, description: "Kwaliteitsmanagementsysteem" },
  { name: "CE Keurmerk", icon: BadgeCheck, description: "Europese conformiteit" },
  { name: "RIVM Erkend", icon: Building2, description: "Referentiefunctie zorg" },
  { name: "Erkend Leverancier", icon: UserCheck, description: "Voor zorginstellingen" },
];

const steps = [
  { number: "01", title: "Intakegesprek", description: "Vrijblijvend gesprek over uw zorgsituatie.", icon: MessageSquare },
  { number: "02", title: "Advies op Maat", description: "Persoonlijk advies met passende producten.", icon: Lightbulb },
  { number: "03", title: "Ondersteuning", description: "Begeleiding bij vergoedingen en levering.", icon: Users },
  { number: "04", title: "Opvolging", description: "Regelmatige check-ins voor nazorg.", icon: Heart },
];

export function CareConnectSection() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-white via-[#E8F7FC]/30 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#00B0CA]/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#4CAF50]/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header with Handwriting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <Badge className="bg-[#00B0CA]/10 text-[#00B0CA] mb-4">
            <Sparkles className="h-3 w-3 mr-1" /> CareConnect
          </Badge>
          <HandwritingReveal color="#00B0CA" size="lg">
            Erkend Zorgreferent
          </HandwritingReveal>
          <p className="text-[#5a6872] max-w-2xl mx-auto text-lg mt-4">
            VeenMediq is een officieel erkend referentiepunt voor zorgproducten.
          </p>
        </motion.div>

        {/* Collapsible Sections */}
        <div className="max-w-4xl mx-auto space-y-4">
          
          {/* Certifications - Collapsible */}
          <CollapsibleBlock title="Certificeringen" icon={BadgeCheck} color="#4FC3F7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#E8F7FC]/50 rounded-xl p-4 text-center"
                >
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#00A8E8]/10 flex items-center justify-center mb-2">
                    <cert.icon className="h-5 w-5 text-[#00A8E8]" />
                  </div>
                  <h3 className="font-bold text-[#2F3A40] text-xs">{cert.name}</h3>
                  <p className="text-xs text-[#5a6872] mt-1">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </CollapsibleBlock>

          {/* How It Works - Collapsible */}
          <CollapsibleBlock title="Hoe CareConnect Werkt" icon={Heart} color="#4CAF50">
            <div className="bg-gradient-to-r from-[#00A8E8] to-[#4CAF50] rounded-xl p-4 md:p-6 text-white">
              <div className="grid md:grid-cols-4 gap-4">
                {steps.map((step) => (
                  <div key={step.number} className="text-center">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 flex items-center justify-center mb-3">
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-xs font-bold text-white/60 mb-1">STAP {step.number}</div>
                    <h4 className="font-bold text-sm mb-1">{step.title}</h4>
                    <p className="text-xs text-white/80">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleBlock>

          {/* Pillars - Collapsible */}
          <CollapsibleBlock title="Onze Erkenning Pillars" icon={Award} color="#0D47A1">
            <div className="grid md:grid-cols-2 gap-4 py-2">
              {accreditationPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-[#E8F7FC]/30 rounded-xl p-4"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${pillar.color}15` }}
                    >
                      <pillar.icon className="h-5 w-5" style={{ color: pillar.color }} />
                    </div>
                    <h4 className="font-bold text-[#2F3A40] text-sm">{pillar.title}</h4>
                  </div>
                  <p className="text-xs text-[#5a6872] mb-2 ml-13">{pillar.description}</p>
                  <ul className="space-y-1 ml-13">
                    {pillar.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[#5a6872]">
                        <CheckCircle2 className="h-3 w-3 flex-shrink-0" style={{ color: pillar.color }} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </CollapsibleBlock>

          {/* CTA - Always visible */}
          <div className="text-center mt-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#B8E6F5] max-w-xl mx-auto">
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-[#00B0CA] to-[#008b9f] flex items-center justify-center mb-4">
                <Heart className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[#2F3A40] mb-3">
                Klaar voor professionele zorgondersteuning?
              </h3>
              <p className="text-[#5a6872] text-sm mb-4">
                Plan een vrijblijvend intakegesprek met een van onze erkende zorgadviseurs.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/zorggesprek">
                  <Button className="btn-primary text-white px-5 py-3 font-medium text-sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Plan Gesprek
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-[#00B0CA] text-[#00B0CA] px-5 py-3 font-medium text-sm">
                    <Phone className="mr-2 h-4 w-4" />
                    Bel Ons
                  </Button>
                </Link>
              </div>
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-[#5a6872]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-[#4CAF50]" />
                  Vrijblijvend
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-[#4CAF50]" />
                  Erkend
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
