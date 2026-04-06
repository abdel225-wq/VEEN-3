"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  HeartHandshake, 
  Users, 
  FileText, 
  Globe,
  CheckCircle2,
  Building2,
  ClipboardList,
  UserCheck,
  Shield,
  Award,
  Medal,
  Star,
  BookOpen,
  Scale,
  Lock,
  ExternalLink,
  Sparkles,
  CheckCircle,
  Clock,
  TrendingUp
} from "lucide-react";

// Accreditation pillars
const accreditationPillars = [
  {
    icon: Shield,
    title: "Erkend Referent",
    subtitle: "IND Vereisten",
    description: "CareConnect voldoet aan alle IND-vereisten voor erkende referent-status, essentieel voor internationale familieondersteuning.",
    features: ["IND-registratie", "Juridische zorgvuldigheid", "Documentatie standaarden"],
    color: "#0F4C81",
    status: "In ontwikkeling"
  },
  {
    icon: Award,
    title: "AGB Geregistreerd",
    subtitle: "Zorgverleners",
    description: "Onze zorgverleners zijn AGB-geregistreerd, wat essentieel is voor vergoedingen en kwaliteitsborging.",
    features: ["AGB-code actief", "Verplichte nascholing", "Kwaliteitsregistratie"],
    color: "#00A7A5",
    status: "Actief"
  },
  {
    icon: Scale,
    title: "WMO/WLZ Compliant",
    subtitle: "Wet- en regelgeving",
    description: "Volledige naleving van WMO, WLZ en relevante zorgwetgeving voor professionele zorgverlening.",
    features: ["WMO-contracten", "WLZ-toelating", "Kwaliteitsframework"],
    color: "#6BC17E",
    status: "Actief"
  },
  {
    icon: BookOpen,
    title: "HKZ Certificering",
    subtitle: "Kwaliteitsmanagementsysteem",
    description: "Werken volgens HKZ-normen voor continue kwaliteitsverbetering en patiëntveiligheid.",
    features: ["Procesoptimalisatie", "Risicomanagement", "Patiëntveiligheid"],
    color: "#0F4C81",
    status: "In ontwikkeling"
  }
];

// Benefits of accreditation
const benefits = [
  {
    icon: Lock,
    title: "Juridische Bescherming",
    description: "Volledige juridische onderbouwing en bescherming voor alle partijen"
  },
  {
    icon: TrendingUp,
    title: "Kwaliteitsgarantie",
    description: "Continue verbetering en kwaliteitsborging volgens nationale standaarden"
  },
  {
    icon: Users,
    title: "Erkend Door De Overheid",
    description: "Officieel erkend als betrouwbare zorgaanbieder"
  },
  {
    icon: Clock,
    title: "Snelle Verwerking",
    description: "Versnelde procedures door officiële erkenning"
  }
];

// Core activities
const coreActivities = [
  {
    icon: FileText,
    title: "PGB-begeleiding",
    description: "Complete ondersteuning bij PGB-aanvragen en administratie",
    stats: "500+ dossiers"
  },
  {
    icon: HeartHandshake,
    title: "Mantelzorg-integratie",
    description: "Professionele ondersteuning voor mantelzorgers",
    stats: "24/7 bereikbaar"
  },
  {
    icon: Globe,
    title: "Internationale Coördinatie",
    description: "Zorgcoördinatie over landsgrenzen heen",
    stats: "50+ landen"
  },
  {
    icon: Building2,
    title: "Gemeente Partnerschap",
    description: "Procurement-ready samenwerking met gemeenten",
    stats: "30+ partners"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function VeenCarePage() {
  return (
    <div className="py-0">
      {/* Hero Section with Animation */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4C81] via-[#0a3356] to-[#00A7A5] text-white">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%),
                               radial-gradient(circle at 80% 20%, rgba(107, 193, 126, 0.3) 0%, transparent 50%)`
            }}
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          
          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-white/20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <Badge className="mb-6 bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                <Sparkles className="h-4 w-4 mr-2" />
                CareConnect — Divisie van VeenMediq
              </Badge>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Zorg met{" "}
              <motion.span
                className="inline-block"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                ❤️
              </motion.span>
              <br />
              <span className="text-[#6BC17E]">Stabiliteit</span> &{" "}
              <span className="text-[#00c4c1]">Verbinding</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl leading-relaxed">
              Gespecialiseerde zorgdivisie voor complexe mantelzorgsituaties, 
              internationale familieondersteuning en PGB-structuren.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/zorggesprek">
                  <Button size="lg" className="bg-white text-[#0F4C81] hover:bg-white/90 px-8 py-6 text-lg">
                    Plan een zorggesprek
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/kwaliteit-compliance">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg">
                    Kwaliteit & Compliance
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Accreditation Pillars Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#0F4C81]/10 text-[#0F4C81]">
              <Medal className="h-3 w-3 mr-1" />
              Accreditaties & Erkenningen
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
              Onze Kwaliteitsgaranties
            </h2>
            <p className="text-[#5a6872] max-w-2xl mx-auto">
              CareConnect werkt volgens de hoogste kwaliteitsstandaarden en is actief bezig 
              met alle relevante accreditaties voor professionele zorgverlening.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {accreditationPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                variants={item}
                whileHover={{ y: -5, scale: 1.01 }}
                className="relative bg-white rounded-2xl border border-[#E6EEF3] overflow-hidden shadow-lg"
              >
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  <Badge className={`${pillar.status === "Actief" ? "bg-[#6BC17E]" : "bg-[#00A7A5]"} text-white`}>
                    {pillar.status}
                  </Badge>
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${pillar.color}15` }}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <pillar.icon className="h-7 w-7" style={{ color: pillar.color }} />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-[#2F3A40]">{pillar.title}</h3>
                      <p className="text-sm text-[#5a6872]">{pillar.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-[#5a6872] mb-4">{pillar.description}</p>

                  <div className="space-y-2">
                    {pillar.features.map((feature, i) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#6BC17E]" />
                        <span className="text-sm text-[#2F3A40]">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-[#F7FAFC]">
                  <motion.div
                    className="h-full"
                    style={{ backgroundColor: pillar.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: pillar.status === "Actief" ? "100%" : "60%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-b from-[#F7FAFC] to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#2F3A40] mb-4">
              Waarom Erkende Zorg?
            </h2>
            <p className="text-[#5a6872]">
              De voordelen van samenwerken met een geaccrediteerde zorgaanbieder
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                variants={item}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl p-6 text-center shadow-lg border border-[#E6EEF3]"
              >
                <motion.div
                  className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] flex items-center justify-center mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <benefit.icon className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="font-bold text-[#2F3A40] mb-2">{benefit.title}</h3>
                <p className="text-sm text-[#5a6872]">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Activities */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-[#00A7A5]/10 text-[#00A7A5]">
              <ClipboardList className="h-3 w-3 mr-1" />
              Kernactiviteiten
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
              Onze Diensten
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {coreActivities.map((activity, index) => (
              <motion.div
                key={activity.title}
                variants={item}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-[#F7FAFC] to-white rounded-2xl p-6 border border-[#E6EEF3] hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0F4C81]/10 flex items-center justify-center mb-4">
                  <activity.icon className="h-6 w-6 text-[#0F4C81]" />
                </div>
                <h3 className="font-bold text-[#2F3A40] mb-2">{activity.title}</h3>
                <p className="text-sm text-[#5a6872] mb-4">{activity.description}</p>
                <Badge variant="outline" className="text-[#00A7A5] border-[#00A7A5]/30">
                  {activity.stats}
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* For Municipalities CTA */}
      <section className="py-16 bg-gradient-to-r from-[#0F4C81] to-[#00A7A5] text-white relative overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"]
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "30px 30px"
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Building2 className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Voor Gemeenten
              </h2>
              <p className="text-lg text-white/80 mb-8">
                CareConnect is inzetbaar bij complexe casuïstiek waarin stabiliteit, 
                continuïteit en juridische zorgvuldigheid essentieel zijn. We werken 
                procurement-ready met duidelijke documentatie.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/zorggesprek">
                    <Button size="lg" className="bg-white text-[#0F4C81] hover:bg-white/90 px-8">
                      Plan kennismaking
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8">
                    Download leveranciersprofiel
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Star className="w-12 h-12 mx-auto mb-4 text-[#00A7A5]" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#2F3A40] mb-4">
              Meer weten over CareConnect?
            </h2>
            <p className="text-[#5a6872] mb-8 max-w-xl mx-auto">
              Neem contact op voor een kennismaking of vragen over onze dienstverlening.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/zorggesprek">
                <Button size="lg" className="btn-primary text-white px-8 py-6">
                  Plan een zorggesprek
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
