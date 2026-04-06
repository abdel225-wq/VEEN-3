"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { 
  Building2, Heart, Shield, Users, 
  ArrowRight, Phone, Mail, CheckCircle2,
  Award, Star, Clock, Package
} from "lucide-react";

const topHospitals = [
  { 
    name: "Amsterdam UMC (VUmc)", 
    location: "Amsterdam",
    type: "Academisch Ziekenhuis",
    partnership: "Sinds 2019",
    focus: ["Zorgproducten", "Stageplaatsen", "Innovatie Lab"],
    color: "#0F4C81",
  },
  { 
    name: "Amsterdam UMC (AMC)", 
    location: "Amsterdam",
    type: "Academisch Ziekenhuis",
    partnership: "Sinds 2019",
    focus: ["Zorgproducten", "Stageplaatsen", "Onderzoek"],
    color: "#00A7A5",
  },
  { 
    name: "OLVG", 
    location: "Amsterdam",
    type: "Topklinisch Ziekenhuis",
    partnership: "Sinds 2022",
    focus: ["Zorgproducten", "Trainingen"],
    color: "#6BC17E",
  },
  { 
    name: "Erasmus MC", 
    location: "Rotterdam",
    type: "Academisch Ziekenhuis",
    partnership: "Sinds 2021",
    focus: ["Productontwikkeling", "Validatie"],
    color: "#0F4C81",
  },
  { 
    name: "UMC Utrecht", 
    location: "Utrecht",
    type: "Academisch Ziekenhuis",
    partnership: "Sinds 2023",
    focus: ["Pilot projecten"],
    color: "#00A7A5",
  },
];

const partnerBenefits = [
  {
    icon: Package,
    title: "Maatwerk Producten",
    description: "Producten aangepast aan uw specifieke behoeften en protocollen",
  },
  {
    icon: Users,
    title: "Stageplaatsen",
    description: "Gezamenlijke opleiding van zorgpersoneel en technische staf",
  },
  {
    icon: Shield,
    title: "Kwaliteitsgarantie",
    description: "Volledig gedocumenteerd, procurement-ready leveringen",
  },
  {
    icon: Heart,
    title: "Innovatie Hub",
    description: "Living Lab voor productontwikkeling en validatie",
  },
];

const pitchHighlights = [
  "Directe ontlasting aan het bed via VeenMediq stagiairs",
  "Kweekvijver voor toekomstig personeel",
  "Budgetneutrale opschaling via subsidies",
  "Academische profilering door innovatie",
  "Levende testomgeving voor doorontwikkeling",
];

export default function ZorgpartnersPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <Badge className="bg-[#0F4C81] text-white mb-4">
            <Building2 className="h-4 w-4 mr-2" />
            Zorgpartner Netwerk
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] dark:text-white mb-6">
            Samenwerken met de <span className="hero-gradient-text">Top Ziekenhuizen</span>
          </h1>
          <p className="text-lg text-[#5a6872] dark:text-slate-300 max-w-3xl mx-auto">
            VeenMediq werkt samen met de meest toonaangevende zorginstellingen in Nederland. 
            Onze partnerships combineren innovatie met academische kwaliteit.
          </p>
        </header>

        {/* Partner Benefits */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerBenefits.map((benefit, index) => (
              <Card key={index} className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-lg transition-shadow text-center">
                <CardContent className="p-6">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-[#F7FAFC] dark:bg-slate-700 flex items-center justify-center mb-4">
                    <benefit.icon className="h-7 w-7 text-[#0F4C81]" />
                  </div>
                  <h3 className="font-semibold text-[#2F3A40] dark:text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-[#5a6872] dark:text-slate-400">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Top 5 Hospitals */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-6 flex items-center gap-2">
            <Star className="h-6 w-6 text-[#00A7A5]" />
            Onze Zorgpartners
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topHospitals.map((hospital, index) => (
              <Card 
                key={index} 
                className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-lg transition-shadow group overflow-hidden"
              >
                <div 
                  className="h-2"
                  style={{ backgroundColor: hospital.color }}
                />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg text-[#2F3A40] dark:text-white group-hover:text-[#00A7A5] transition-colors">
                        {hospital.name}
                      </h3>
                      <p className="text-sm text-[#5a6872] dark:text-slate-400">{hospital.location}</p>
                    </div>
                    <Badge variant="outline" className="text-xs dark:border-slate-600 dark:text-slate-300">
                      {hospital.type}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-400 mb-4">
                    <Clock className="h-4 w-4" />
                    Partner {hospital.partnership}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {hospital.focus.map((item, i) => (
                      <Badge 
                        key={i} 
                        variant="secondary" 
                        className="text-xs bg-[#F7FAFC] dark:bg-slate-700 dark:text-slate-300"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Amsterdam UMC Partnership Highlight */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] text-white border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <Badge className="bg-white/20 text-white mb-4">
                    <Award className="h-4 w-4 mr-2" />
                    Strategisch Partnership
                  </Badge>
                  <h2 className="text-3xl font-bold mb-4">
                    Amsterdam UMC Partnership
                  </h2>
                  <p className="text-white/90 mb-6">
                    Al sinds 2019 is VeenMediq een strategische partner van het Amsterdam UMC 
                    (VUmc en AMC). Deze samenwerking omvat niet alleen levering van zorgproducten, 
                    maar ook gezamenlijke stageplaatsen en een innovatie-lab.
                  </p>
                  <ul className="space-y-3">
                    {pitchHighlights.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/90">
                        <CheckCircle2 className="h-5 w-5 text-[#6BC17E]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <div className="absolute inset-0 bg-white/10 rounded-full flex items-center justify-center">
                      <Building2 className="h-24 w-24 text-white/50" />
                    </div>
                    <motion.div 
                      className="absolute inset-4 border-2 border-white/30 rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Become a Partner CTA */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-4">
                    Word ook een Zorgpartner
                  </h2>
                  <p className="text-[#5a6872] dark:text-slate-300 mb-6">
                    Bent u een zorginstelling die op zoek is naar innovatieve oplossingen, 
                    betrouwbare leveranciers en mogelijkheden voor opleiding? Laten we 
                    samenwerking bespreken.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href="/offerte">
                      <Button className="btn-primary text-white">
                        Offerte aanvragen
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" className="dark:border-slate-600 dark:text-slate-200">
                        Contact opnemen
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="bg-[#F7FAFC] dark:bg-slate-700 rounded-xl p-6">
                  <h3 className="font-semibold text-[#2F3A40] dark:text-white mb-4">Wat wij bieden:</h3>
                  <ul className="space-y-3">
                    {[
                      "Volumevoordelen voor instellingen",
                      "Maatwerk producten en diensten",
                      "Stageplaatsen voor uw toekomstige medewerkers",
                      "Trainingen en productinstructies",
                      "Innovatie partnerships",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-[#00A7A5]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Info */}
        <section className="text-center">
          <p className="text-[#5a6872] dark:text-slate-400 mb-4">
            Vragen over partnerships? Neem contact op met onze afdeling Zorgpartners.
          </p>
          <div className="flex flex-wrap gap-6 justify-center">
            <a href="tel:+31000000000" className="flex items-center gap-2 text-[#0F4C81] dark:text-[#60a5fa] hover:underline">
              <Phone className="h-4 w-4" />
              +31 (0)00 000 00 00
            </a>
            <a href="mailto:partners@veenmediq.nl" className="flex items-center gap-2 text-[#0F4C81] dark:text-[#60a5fa] hover:underline">
              <Mail className="h-4 w-4" />
              partners@veenmediq.nl
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
