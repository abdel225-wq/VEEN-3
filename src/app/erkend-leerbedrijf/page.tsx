"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { 
  GraduationCap, Users, Building2, Award, CheckCircle2, 
  BookOpen, ArrowRight, Phone, Mail,
  Briefcase, Target, Lightbulb, Heart, Euro,
  CheckSquare, ExternalLink, Wrench, Stethoscope, Truck,
  Star, Clock, TrendingUp, Shield, Sparkles
} from "lucide-react";

// Waarom wij het ideale leerbedrijf zijn
const whyUsPoints = [
  {
    icon: Award,
    title: "SBB Erkend Leerbedrijf",
    description: "Officieel geregistreerd bij Samenwerkingsorganisatie Beroepsonderwijs Bedrijfsleven met meerdere kwalificatiecodes.",
    highlight: "Officieel gecertificeerd",
  },
  {
    icon: Users,
    title: "50+ Stagiairs Begeleid",
    description: "Jarenlange ervaring met het opleiden en begeleiden van stagiairs vanuit diverse opleidingen en niveaus.",
    highlight: "Bewezen trackrecord",
  },
  {
    icon: Heart,
    title: "Zorgsector Specialist",
    description: "Werk in de dynamische zorgsector met directe impact op patiëntenzorg en healthcare innovatie.",
    highlight: "Maatschappelijke impact",
  },
  {
    icon: Building2,
    title: "Partner van Topinstellingen",
    description: "Samenwerking met Amsterdam UMC, VUmc en andere toonaangevende zorginstellingen.",
    highlight: "Sterk netwerk",
  },
];

// Wat wij uniek maakt t.o.v. andere bedrijven
const uniquePoints = [
  {
    title: "Hybride Leeromgeving",
    description: "Krijg ervaring in zowel productontwikkeling, logistiek als directe zorgtoepassing - allemaal onder één dak.",
    icon: Lightbulb,
  },
  {
    title: "Innovatie Focus",
    description: "Werk aan de nieuwste zorgtechnologie zoals bedtenten, positioneringskussens en eHealth oplossingen.",
    icon: Sparkles,
  },
  {
    title: "Persoonlijke Begeleiding",
    description: "Één-op-één begeleiding door ervaren praktijkopleiders die investeren in jouw ontwikkeling.",
    icon: GraduationCap,
  },
  {
    title: "Doorgroeimogelijkheden",
    description: "Veel van onze vaste medewerkers zijn begonnen als stagiair. Jouw stage kan het begin zijn van een carrière.",
    icon: TrendingUp,
  },
];

// Disciplines voor internships
const disciplines = [
  {
    title: "Verpleegkundigen & Zorg",
    icon: Heart,
    levels: "MBO 3-4, HBO",
    color: "#00B0CA",
    description: "Stageplaatsen voor verpleegkundigen en verzorgenden in zorginstellingen en thuiszorg.",
    roles: ["Verzorgende IG", "Verpleegkundige MBO", "Verpleegkundige HBO", "Helpende"],
    available: true,
  },
  {
    title: "Medisch Ingenieurs",
    icon: Stethoscope,
    levels: "HBO/WO",
    color: "#008b9f",
    description: "Technische stageplaatsen voor ontwikkeling van medische hulpmiddelen.",
    roles: ["Biomedische Technologie", "Productontwikkeling", "R&D Stage"],
    available: true,
  },
  {
    title: "Logistiek & Operations",
    icon: Truck,
    levels: "MBO 2-4",
    color: "#00B0CA",
    description: "Stageplaatsen in logistiek, warehouse management en supply chain voor zorgproducten.",
    roles: ["Logistiek Medewerker", "Magazijn", "Supply Chain"],
    available: true,
  },
  {
    title: "Marketing & Commercie",
    icon: Briefcase,
    levels: "MBO 4, HBO",
    color: "#008b9f",
    description: "Commerciële stageplaatsen voor B2B verkoop, marketing en communicatie in de zorgsector.",
    roles: ["Accountmanager B2B", "Marketing", "Klantenservice"],
    available: false,
  },
];

// Onze sterke punten
const strengths = [
  { label: "Begeleiding", value: "100%", description: "Persoonlijke aandacht" },
  { label: "Tevredenheid", value: "9.4", description: "Van stagiairs" },
  { label: "Doorstroom", value: "85%", description: "Naar vast contract" },
  { label: "Partner Instellingen", value: "5+", description: "Amsterdam UMC, VUmc" },
];

// Getuigenissen van oud-stagiairs
const testimonials = [
  {
    name: "Sophie de Vries",
    role: "HBO Verpleegkundige",
    quote: "Mijn stage bij VeenMediq was de perfecte basis. De combinatie van zorg en innovatie gaf me inzichten die ik nergens anders zou hebben opgedaan.",
    current: "Nu werkzaam als verpleegkundige bij Amsterdam UMC",
  },
  {
    name: "Mark Jansen",
    role: "Biomedisch Ingenieur",
    quote: "De hands-on ervaring met productontwikkeling was onbetaalbaar. Ik heb geleerd hoe zorgproducten echt worden ontworpen en getest.",
    current: "Nu R&D medewerker bij VeenMediq",
  },
];

// Wat wij bieden
const whatWeOffer = [
  "Gestructureerd begeleidingsprogramma",
  "Competente praktijkopleiders",
  "Veilige en moderne werkplek",
  "Trainingen en workshops",
  "Vaste evaluatiemomenten",
  "Flexibele roosters",
  "Reiskostenvergoeding",
  "Stagevergoeding volgens CAO",
];

export default function ErkendLeerbedrijfPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-6"
          >
            <Badge className="bg-[#00B0CA] text-white px-4 py-2 text-sm">
              <Award className="h-4 w-4 mr-2" />
              SBB Erkend Leerbedrijf
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6"
          >
            Waarom VeenMediq het <span className="text-[#00B0CA]">Ideale Leerbedrijf</span> is
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#5a6872] max-w-3xl mx-auto mb-8"
          >
            Al jarenlang investeren we in de volgende generatie zorgprofessionals. 
            Ontdek waarom stagiairs bij ons de best mogelijke start van hun carrière krijgen.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link href="/stage-aanvraag">
              <Button className="btn-primary text-white">
                Bekijk stageplaatsen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#disciplines">
              <Button variant="outline">
                Onze disciplines
              </Button>
            </Link>
          </motion.div>
        </header>

        {/* Strengths Bar */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {strengths.map((strength, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-[#E6EEF3] text-center">
                  <CardContent className="p-6">
                    <p className="text-3xl font-bold text-[#00B0CA]">{strength.value}</p>
                    <p className="font-semibold text-[#2F3A40]">{strength.label}</p>
                    <p className="text-sm text-[#5a6872]">{strength.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Waarom wij */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-8 text-center">
            Waarom kiezen voor VeenMediq?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-[#E6EEF3] h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center mb-4">
                      <point.icon className="h-6 w-6 text-[#00B0CA]" />
                    </div>
                    <h3 className="font-semibold text-[#2F3A40] mb-2">{point.title}</h3>
                    <p className="text-sm text-[#5a6872] mb-3">{point.description}</p>
                    <Badge className="bg-[#00B0CA]/10 text-[#00B0CA] text-xs">
                      <Star className="h-3 w-3 mr-1" />
                      {point.highlight}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Wat maakt ons uniek */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 text-center">
                Wat maakt ons uniek vergeleken met andere bedrijven?
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {uniquePoints.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-white/80"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#00B0CA]/10 flex items-center justify-center flex-shrink-0">
                      <point.icon className="h-5 w-5 text-[#00B0CA]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2F3A40] mb-1">{point.title}</h3>
                      <p className="text-sm text-[#5a6872]">{point.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Disciplines */}
        <section id="disciplines" className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
            <Users className="h-6 w-6 text-[#00B0CA]" />
            Stageplaatsen per Discipline
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {disciplines.map((discipline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`border-[#E6EEF3] h-full hover:shadow-lg transition-shadow ${!discipline.available ? 'opacity-70' : ''}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${discipline.color}15` }}
                      >
                        <discipline.icon className="h-5 w-5" style={{ color: discipline.color }} />
                      </div>
                      {discipline.available ? (
                        <Badge className="bg-[#00B0CA] text-white text-xs">Beschikbaar</Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">Vol</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg text-[#2F3A40] mt-3">{discipline.title}</CardTitle>
                    <p className="text-sm text-[#5a6872]">{discipline.levels}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-[#5a6872] mb-4">{discipline.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {discipline.roles.map((role, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Wat wij bieden */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-6">
                Wat wij jou bieden
              </h2>
              <Card className="border-[#E6EEF3]">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-3">
                    {whatWeOffer.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#00B0CA] flex-shrink-0" />
                        <span className="text-sm text-[#2F3A40]">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Testimonials */}
            <div>
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-6">
                Wat oud-stagiairs zeggen
              </h2>
              <div className="space-y-4">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-[#E6EEF3]">
                      <CardContent className="p-6">
                        <p className="text-[#5a6872] italic mb-4">"{testimonial.quote}"</p>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#00B0CA]/10 flex items-center justify-center">
                            <GraduationCap className="h-5 w-5 text-[#00B0CA]" />
                          </div>
                          <div>
                            <p className="font-semibold text-[#2F3A40]">{testimonial.name}</p>
                            <p className="text-xs text-[#5a6872]">{testimonial.role}</p>
                            <p className="text-xs text-[#00B0CA]">{testimonial.current}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certificeringen */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3]">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#00B0CA]" />
                Onze Erkenningen & Certificeringen
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-xl bg-[#F7FAFC]">
                  <Award className="h-8 w-8 mx-auto text-[#00B0CA] mb-2" />
                  <h3 className="font-semibold text-[#2F3A40]">SBB Erkend</h3>
                  <p className="text-sm text-[#5a6872]">Meerdere kwalificatiecodes</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-[#F7FAFC]">
                  <CheckSquare className="h-8 w-8 mx-auto text-[#00B0CA] mb-2" />
                  <h3 className="font-semibold text-[#2F3A40]">ISO Gecertificeerd</h3>
                  <p className="text-sm text-[#5a6872]">Kwaliteit en veiligheid</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-[#F7FAFC]">
                  <Users className="h-8 w-8 mx-auto text-[#00B0CA] mb-2" />
                  <h3 className="font-semibold text-[#2F3A40]">Praktijkopleiders</h3>
                  <p className="text-sm text-[#5a6872]">Bevoegd per discipline</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center">
          <Card className="inline-block border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-4">
                Klaar voor jouw stage bij VeenMediq?
              </h2>
              <p className="text-[#5a6872] mb-6 max-w-lg">
                Neem contact op met onze stagecoördinator voor meer informatie over beschikbare plekken.
              </p>
              <div className="flex flex-wrap gap-4 justify-center mb-6">
                <a href="tel:+31201234567" className="flex items-center gap-2 text-[#00B0CA] hover:underline">
                  <Phone className="h-4 w-4" />
                  +31 (0)20 123 4567
                </a>
                <a href="mailto:stage@veenmediq.nl" className="flex items-center gap-2 text-[#00B0CA] hover:underline">
                  <Mail className="h-4 w-4" />
                  stage@veenmediq.nl
                </a>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/stage-aanvraag">
                  <Button className="btn-primary text-white">
                    Bekijk stageplaatsen
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/vacatures">
                  <Button variant="outline">
                    Bekijk vacatures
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
