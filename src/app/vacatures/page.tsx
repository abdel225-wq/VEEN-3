import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { 
  Briefcase, MapPin, Clock, Euro, Users, 
  ArrowRight, Heart, Building2, GraduationCap,
  CheckCircle2, FileText, Mail, Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "Vacatures & Stageplaatsen | VeenMediq - Werken in de Zorg",
  description: "Werken bij VeenMediq? Bekijk onze vacatures en stageplaatsen. Zorgmedewerkers, verkopers, administratie en meer. Groei met ons mee!",
  keywords: "vacatures zorg, stageplaatsen, werken in zorg, zorg vacatures, MBO stage, HBO stage, zorgmedewerker gezocht",
};

const vacancies = [
  {
    title: "Zorgadviseur B2B",
    type: "Voltijd",
    location: "Hybride (kantoor Amsterdam)",
    salary: "€3.200 - €4.200",
    department: "Verkoop",
    description: "Adviseert zorginstellingen over onze productlijn en ondersteunt bij inkooptrajecten.",
    requirements: [
      "HBO werk- en denkniveau",
      "Affiniteit met zorgsector",
      "Ervaring in B2B verkoop",
      "Goede communicatieve vaardigheden",
    ],
    new: true,
  },
  {
    title: "Klantenservice Medewerker",
    type: "Partijd (24-32 uur)",
    location: "Amsterdam",
    salary: "€2.400 - €2.900",
    department: "Klantenservice",
    description: "Beantwoordt vragen van klanten en ondersteunt bij bestellingen en after-sales.",
    requirements: [
      "MBO niveau 4",
      "Klantvriendelijke houding",
      "Ervaring met klantenservice",
      "Goede beheersing Nederlands en Engels",
    ],
    new: true,
  },
  {
    title: "Logistiek Medewerker",
    type: "Voltijd",
    location: "Amsterdam",
    salary: "€2.400 - €2.800",
    department: "Logistiek",
    description: "Verantwoordelijk voor het ontvangen, controleren en verzenden van zorgproducten.",
    requirements: [
      "MBO niveau 2-3",
      "Ervaring in logistiek",
      "Nauwkeurig en betrouwbaar",
      "Vrachtwagenrijbewijs is een pre",
    ],
    new: false,
  },
  {
    title: "Marketing & Content Specialist",
    type: "Voltijd",
    location: "Hybride",
    salary: "€3.000 - €3.800",
    department: "Marketing",
    description: "Ontwikkelt content voor website, social media en marketingcampagnes.",
    requirements: [
      "HBO Marketing of Communicatie",
      "Ervaring met content creatie",
      "Kennis van SEO/SEA",
      "Creatief en proactief",
    ],
    new: false,
  },
];

const internships = [
  {
    title: "Stagiair Marketing",
    level: "HBO",
    duration: "5-6 maanden",
    description: "Ondersteun het marketingteam bij content, social media en campagneontwikkeling.",
    spots: 1,
  },
  {
    title: "Stagiair Binnendienst",
    level: "MBO Niveau 4",
    duration: "6-12 maanden",
    description: "Leer alles over klantenservice, orderverwerking en administratie.",
    spots: 2,
  },
  {
    title: "Stagiair Zorg & Welzijn",
    level: "MBO Niveau 3-4",
    duration: "6-12 maanden",
    description: "Stage in de zorg: ondersteuning, advies en praktijkervaring opdoen.",
    spots: 2,
  },
];

const benefits = [
  { icon: Euro, title: "Concurrerend salaris" },
  { icon: Clock, title: "Flexibele werktijden" },
  { icon: Building2, title: "Hybride werken" },
  { icon: Heart, title: "Goede pensioenregeling" },
  { icon: GraduationCap, title: "Persoonlijke ontwikkeling" },
  { icon: Users, title: "Informele werksfeer" },
  { icon: Sparkles, title: "Vers fruit en koffie" },
  { icon: Briefcase, title: "Teamuitjes" },
];

export default function VacaturesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient Background */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81] via-[#00A7A5] to-[#6BC17E]">
          {/* Animated pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          {/* Decorative circles */}
          <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-white/5" />
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <Badge className="bg-white/20 text-white border-white/30 mb-4 backdrop-blur-sm">
              <Briefcase className="h-4 w-4 mr-2" />
              Werken bij VeenMediq
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
              Vacatures & <span className="text-[#6BC17E]">Stageplaatsen</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
              Wil je werken in de zorgsector? Bekijk onze vacatures en stages. 
              Groei met ons mee en maak het verschil.
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent" />
      </section>

      <div className="container mx-auto px-4 max-w-6xl -mt-12 relative z-10">
        {/* Benefits */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 shadow-xl">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#2F3A40] dark:text-white mb-6 text-center">
                Waarom werken bij VeenMediq?
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <benefit.icon className="h-4 w-4 text-[#00A7A5] flex-shrink-0" />
                    <span className="text-[#2F3A40] dark:text-slate-200">{benefit.title}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Vacancies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-6 flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-[#0F4C81] dark:text-[#60a5fa]" />
            Open Vacatures
          </h2>
          <div className="grid gap-6">
            {vacancies.map((vacancy, index) => (
              <Card key={index} className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-xl text-[#2F3A40] dark:text-white flex items-center gap-2">
                        {vacancy.title}
                        {vacancy.new && (
                          <Badge className="bg-[#6BC17E] text-white text-xs">Nieuw</Badge>
                        )}
                      </CardTitle>
                      <Badge variant="outline" className="mt-2 dark:border-slate-600 dark:text-slate-300">{vacancy.department}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm text-[#5a6872] dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {vacancy.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {vacancy.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Euro className="h-4 w-4" />
                        {vacancy.salary}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-[#5a6872] dark:text-slate-300 mb-4">{vacancy.description}</p>
                  <div>
                    <p className="text-sm font-medium text-[#2F3A40] dark:text-white mb-2">Wat vragen wij:</p>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {vacancy.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-[#00A7A5]" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="btn-primary text-white">
                    Solliciteren
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Internships */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] dark:text-white mb-6 flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-[#00A7A5]" />
            Stageplaatsen
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {internships.map((internship, index) => (
              <Card key={index} className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg text-[#2F3A40] dark:text-white">{internship.title}</CardTitle>
                  <div className="flex gap-3 text-sm text-[#5a6872] dark:text-slate-400">
                    <span>{internship.level}</span>
                    <span>•</span>
                    <span>{internship.duration}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#5a6872] dark:text-slate-300 mb-4">{internship.description}</p>
                  <Badge variant="outline" className="text-[#0F4C81] dark:text-[#60a5fa] border-[#0F4C81] dark:border-[#60a5fa]">
                    {internship.spots} plek{internship.spots > 1 ? 'ken' : ''} beschikbaar
                  </Badge>
                </CardContent>
                <CardFooter>
                  <Link href="/erkend-leerbedrijf" className="w-full">
                    <Button variant="outline" className="w-full dark:border-slate-600 dark:text-slate-200">
                      Stage portal
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Open Application */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] text-white border-0">
            <CardContent className="p-8 text-center">
              <Heart className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl font-bold mb-4">
                Geen passende vacature gevonden?
              </h2>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Stuur een open sollicitatie! Wij zijn altijd op zoek naar gemotiveerd talent. 
                Laat je achtergrond en motivatie weten en wie weet word je onderdeel van ons team.
              </p>
              <a href="mailto:werken@veenmediq.nl">
                <Button className="bg-white text-[#0F4C81] hover:bg-white/90">
                  <Mail className="mr-2 h-4 w-4" />
                  Open sollicitatie sturen
                </Button>
              </a>
            </CardContent>
          </Card>
        </section>

        {/* Contact */}
        <section className="text-center pb-12">
          <Card className="inline-block border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-[#2F3A40] dark:text-white mb-4">
                Vragen over werken bij VeenMediq?
              </h2>
              <p className="text-[#5a6872] dark:text-slate-300 mb-4">
                Neem contact op met onze HR afdeling.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="mailto:werken@veenmediq.nl" className="text-[#0F4C81] dark:text-[#60a5fa] hover:underline flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  werken@veenmediq.nl
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
