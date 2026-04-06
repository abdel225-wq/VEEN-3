"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { 
  Package, CheckCircle2, ArrowRight, Ruler, 
  Sparkles, Clock, Heart, Users, Shield,
  Star, Zap, Award
} from "lucide-react";

const differentiators = [
  {
    icon: Ruler,
    title: "Op Maat Gemaakt",
    description: "Elke zorgsituatie is uniek. Wij passen onze producten aan uw specifieke behoeften aan.",
    color: "#0F4C81",
  },
  {
    icon: Clock,
    title: "Snelle Levering",
    description: "Dankzij onze eigen productie kunnen we snel leveren, ook bij maatwerk.",
    color: "#00A7A5",
  },
  {
    icon: Sparkles,
    title: "Innovatief Design",
    description: "Continue verbetering en innovatie van onze producten op basis van praktijkervaring.",
    color: "#6BC17E",
  },
  {
    icon: Shield,
    title: "Kwaliteitsgarantie",
    description: "Alle producten voldoen aan strenge kwaliteitsnormen en zijn CE-gecertificeerd.",
    color: "#0F4C81",
  },
  {
    icon: Users,
    title: "Persoonlijk Advies",
    description: "Onze zorgadviseurs denken mee over de beste oplossing voor uw situatie.",
    color: "#00A7A5",
  },
  {
    icon: Heart,
    title: "Zorg in de Kern",
    description: "Wij begrijpen de zorgsector en ontwerpen met de eindgebruiker in gedachten.",
    color: "#6BC17E",
  },
];

const taylorMadeProducts = [
  {
    title: "Medische Bedtent",
    description: "Unieke, op maat gemaakte bedtenten voor isolatie en privacy in zorginstellingen. Waterwerend coating en modulair frame.",
    features: ["Maatwerk afmetingen", "Waterwerende coating", "Modulair frame", "Snelle installatie"],
    highlight: true,
  },
  {
    title: "Bedhekbescherming",
    description: "Gepersonaliseerde bedhekhoezen voor elk type bed. Bescherming tegen verwondingen en een zachtere uitstraling.",
    features: ["Alle bedtypes", "Eigen ontwerp mogelijk", "Hygiënisch materiaal", "Eenvoudig te reinigen"],
    highlight: false,
  },
  {
    title: "Positioneringskussens",
    description: "Speciaal gevormde kussens voor optimale ligging en decubituspreventie. Op maat voor elke patiënt.",
    features: ["Individuele aanpassing", "Anti-decubitus", "Wasmachinebestendig", "Allergie-vrij"],
    highlight: false,
  },
];

const process = [
  { step: 1, title: "Intake gesprek", description: "Wij bespreken uw wensen en eisen" },
  { step: 2, title: "Maatwerk ontwerp", description: "Ons team ontwerpt de perfecte oplossing" },
  { step: 3, title: "Productie", description: "Vervaardiging in onze eigen werkplaats" },
  { step: 4, title: "Levering & Installatie", description: "Wij installeren alles voor u klaar" },
  { step: 5, title: "Nazorg", description: "Wij blijven beschikbaar voor vragen en service" },
];

const testimonials = [
  {
    quote: "De bedtent die VeenMediq voor ons maakte was precies wat we nodig hadden. Perfect op maat en van hoge kwaliteit.",
    author: "Zorgcoördinator",
    organization: "Academisch Ziekenhuis",
  },
  {
    quote: "Het persoonlijke advies en de snelle levering maken VeenMediq een betrouwbare partner voor onze zorgproducten.",
    author: "Inkoper",
    organization: "Verpleeghuis",
  },
  {
    quote: "Eindelijk een leverancier die echt luistert naar wat we nodig hebben en meedenkt over oplossingen.",
    author: "Teamleider",
    organization: "Thuiszorg Organisatie",
  },
];

export default function TaylorMadePage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Badge className="bg-[#00A7A5]/10 text-[#00A7A5] px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 mr-2" />
              TaylorMade by VeenMediq
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] dark:text-white mb-6">
            Op Maat Gemaakt voor <span className="hero-gradient-text">Uw Zorgsituatie</span>
          </h1>
          <p className="text-lg text-[#5a6872] dark:text-slate-300 max-w-3xl mx-auto mb-8">
            Waar anderen standaardoplossingen bieden, levert VeenMediq maatwerk. 
            Wij geloven dat elke zorgsituatie uniek is en verdient een oplossing die perfect past.
          </p>
        </header>

        {/* What makes us different */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-8 text-center">
            Waarom TaylorMade?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      <item.icon className="h-7 w-7" style={{ color: item.color }} />
                    </div>
                    <h3 className="font-semibold text-[#2F3A40] dark:text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-[#5a6872] dark:text-slate-400">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TaylorMade Products */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-8 text-center">
            Onze TaylorMade Producten
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {taylorMadeProducts.map((product, index) => (
              <Card 
                key={index} 
                className={`border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-lg transition-shadow ${
                  product.highlight ? 'ring-2 ring-[#00A7A5]/50' : ''
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-[#2F3A40] dark:text-white">{product.title}</CardTitle>
                    {product.highlight && (
                      <Badge className="bg-[#00A7A5] text-white text-xs">Bestseller</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#5a6872] dark:text-slate-300 mb-4">{product.description}</p>
                  <ul className="space-y-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-[#6BC17E]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                {/* Standard */}
                <div className="p-8 bg-[#F7FAFC] dark:bg-slate-700">
                  <h3 className="text-xl font-bold text-[#2F3A40] dark:text-white mb-4 flex items-center gap-2">
                    <Package className="h-5 w-5 text-[#5a6872]" />
                    Standaard Oplossingen
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-[#5a6872] dark:text-slate-300">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>One-size-fits-all benadering</span>
                    </li>
                    <li className="flex items-start gap-2 text-[#5a6872] dark:text-slate-300">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Beperkte aanpassingsmogelijkheden</span>
                    </li>
                    <li className="flex items-start gap-2 text-[#5a6872] dark:text-slate-300">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Standaard maten die niet altijd passen</span>
                    </li>
                    <li className="flex items-start gap-2 text-[#5a6872] dark:text-slate-300">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>Geen persoonlijk contact of advies</span>
                    </li>
                  </ul>
                </div>
                
                {/* TaylorMade */}
                <div className="p-8 bg-gradient-to-br from-[#00A7A5]/5 to-[#6BC17E]/5 dark:from-[#00A7A5]/10 dark:to-[#6BC17E]/10">
                  <h3 className="text-xl font-bold text-[#2F3A40] dark:text-white mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[#00A7A5]" />
                    VeenMediq TaylorMade
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-[#2F3A40] dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-[#6BC17E] mt-1 flex-shrink-0" />
                      <span>Oplossingen afgestemd op uw situatie</span>
                    </li>
                    <li className="flex items-start gap-2 text-[#2F3A40] dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-[#6BC17E] mt-1 flex-shrink-0" />
                      <span>Volledige maatwerk mogelijkheden</span>
                    </li>
                    <li className="flex items-start gap-2 text-[#2F3A40] dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-[#6BC17E] mt-1 flex-shrink-0" />
                      <span>Perfecte pasvorm gegarandeerd</span>
                    </li>
                    <li className="flex items-start gap-2 text-[#2F3A40] dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-[#6BC17E] mt-1 flex-shrink-0" />
                      <span>Persoonlijk advies van zorgexperts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Process */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-8 text-center">
            Ons TaylorMade Proces
          </h2>
          <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                {process.map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex-1 text-center"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] flex items-center justify-center mb-3">
                      <span className="text-white font-bold">{step.step}</span>
                    </div>
                    <h4 className="font-semibold text-[#2F3A40] dark:text-white mb-1">{step.title}</h4>
                    <p className="text-xs text-[#5a6872] dark:text-slate-400">{step.description}</p>
                    {index < process.length - 1 && (
                      <ArrowRight className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-[#00A7A5]" />
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Testimonials */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-8 text-center">
            Wat onze klanten zeggen
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-[#6BC17E] fill-[#6BC17E]" />
                    ))}
                  </div>
                  <p className="text-[#5a6872] dark:text-slate-300 italic mb-4">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-medium text-[#2F3A40] dark:text-white text-sm">{testimonial.author}</p>
                    <p className="text-xs text-[#5a6872] dark:text-slate-400">{testimonial.organization}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <Card className="bg-gradient-to-br from-[#0F4C81] via-[#00A7A5] to-[#6BC17E] text-white border-0">
            <CardContent className="p-8 md:p-12">
              <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Op maat gemaakt voor úw situatie?
              </h2>
              <p className="text-white/90 max-w-2xl mx-auto mb-6">
                Neem contact op met onze adviseurs. Wij denken graag mee over de 
                beste oplossing voor uw specifieke zorgsituatie.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/offerte">
                  <Button className="bg-white text-[#0F4C81] hover:bg-white/90">
                    Offerte aanvragen
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10">
                    Contact opnemen
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
