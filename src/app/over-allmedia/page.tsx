import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Building2, ArrowRight, Calendar, Users, 
  Lightbulb, Heart, TrendingUp, Sparkles,
  ExternalLink
} from "lucide-react";

export const metadata: Metadata = {
  title: "Over AllMedia | VeenMediq - Onze Geschiedenis",
  description: "VeenMediq is een merk van AllMedia. Lees het verhaal over hoe VeenMediq is ontstaan en de toekomst van AllMedia.",
  keywords: "AllMedia, VeenMediq geschiedenis, zorgmerk, subsidiary, healthcare brand",
};

const timeline = [
  {
    year: "2015",
    title: "Oprichting AllMedia",
    description: "AllMedia wordt opgericht als digitaal mediabureau met focus op zorg en technologie.",
  },
  {
    year: "2018",
    title: "Eerste zorgproducten",
    description: "Start van de ontwikkeling van zorgproducten als antwoord op marktbehoefte.",
  },
  {
    year: "2020",
    title: "VeenMediq wordt geboren",
    description: "VeenMediq lanceert als apart merk binnen AllMedia voor professionele zorgproducten.",
  },
  {
    year: "2022",
    title: "Zelfstandige groei",
    description: "VeenMediq groeit uit tot een zelfstandig opererend merk met eigen team en strategie.",
  },
  {
    year: "2024",
    title: "Voorbereiding herstructurering",
    description: "AllMedia bereidt zich voor op herleving als zelfstandige entiteit.",
  },
  {
    year: "2025",
    title: "Nieuwe toekomst",
    description: "AllMedia hervat als zelfstandig mediabureau terwijl VeenMediq doorgroeit.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Zorg in de kern",
    description: "Onze roots liggen in de zorg. Die passie dragen we met ons mee.",
  },
  {
    icon: Lightbulb,
    title: "Innovatie",
    description: "Continu zoeken naar betere oplossingen voor zorgvraagstukken.",
  },
  {
    icon: Users,
    title: "Samenwerking",
    description: "Sterker samen: partnerships die waarde creëren voor alle partijen.",
  },
  {
    icon: TrendingUp,
    title: "Groei",
    description: "Duurzame groei met oog voor kwaliteit en impact.",
  },
];

export default function OverAllMediaPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <Badge className="bg-[#0F4C81]/10 text-[#0F4C81] mb-4">
            <Building2 className="h-4 w-4 mr-2" />
            Onze geschiedenis
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6">
            VeenMediq & <span className="hero-gradient-text">AllMedia</span>
          </h1>
          <p className="text-lg text-[#5a6872] max-w-3xl mx-auto">
            VeenMediq is een merk van AllMedia. Dit is het verhaal van hoe ons zorgmerk 
            zijn eigen leven is gaan leiden.
          </p>
        </header>

        {/* Main Story */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#F7FAFC] to-white">
            <CardContent className="p-8 md:p-12">
              <div className="prose prose-lg max-w-none text-[#5a6872]">
                <p className="text-xl leading-relaxed mb-6">
                  <strong className="text-[#2F3A40]">VeenMediq begon als een initiatief binnen AllMedia</strong> — 
                  een digitaal mediabureau dat zich specialiseerde in zorggerelde projecten. 
                  Wat begon als een nevenactiviteit, groeide uit tot een volwaardig merk met 
                  een eigen identiteit, team en strategie.
                </p>
                <p className="leading-relaxed mb-6">
                  In de afgelopen jaren heeft VeenMediq zich ontwikkeld tot een erkende 
                  zorgleverancier met een groeiend productassortiment, de CareConnect-dienst 
                  voor mantelzorgcoördinatie, en een netwerk van partners in de zorgsector. 
                  De focus op kwaliteit, innovatie en persoonlijke service heeft ons 
                  onderscheiden in de markt.
                </p>
                <p className="leading-relaxed mb-6">
                  <strong className="text-[#2F3A40]">AllMedia bereidt zich momenteel voor op een herstructurering.</strong> 
                  Na een periode waarin VeenMediq als enige actieve merk binnen AllMedia 
                  operationeel was, staat het moederbedrijf op het punt om opnieuw als 
                  zelfstandig mediabureau te herleven. Dit betekent dat AllMedia zijn 
                  oorspronkelijke diensten zal hervatten, terwijl VeenMediq doorgroeit 
                  als zelfstandige entiteit binnen de groep.
                </p>
                <p className="leading-relaxed">
                  Deze ontwikkeling biedt kansen voor beide merken: VeenMediq kan zich 
                  verder specialiseren in zorgproducten en -diensten, terwijl AllMedia 
                  zijn expertise op het gebied van media, marketing en technologie 
                  opnieuw inzet. Samen blijven we innoveren en groeien.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-8 text-center">
            Onze tijdlijn
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#E6EEF3] transform md:-translate-x-1/2" />
            
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center gap-6 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#0F4C81] transform -translate-x-1/2 z-10" />
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <Badge className="bg-[#0F4C81] text-white mb-2">{item.year}</Badge>
                    <h3 className="font-semibold text-[#2F3A40] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#5a6872]">{item.description}</p>
                  </div>
                  
                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-8 text-center">
            Onze waarden
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-[#E6EEF3] hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#0F4C81]/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-[#0F4C81]" />
                  </div>
                  <h3 className="font-semibold text-[#2F3A40] mb-2">{value.title}</h3>
                  <p className="text-sm text-[#5a6872]">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Future */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-[#0F4C81] via-[#00A7A5] to-[#6BC17E] text-white border-0">
            <CardContent className="p-8 md:p-12 text-center">
              <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                De toekomst
              </h2>
              <p className="text-white/90 max-w-2xl mx-auto mb-6">
                Met de herleving van AllMedia als zelfstandig mediabureau ontstaan er nieuwe 
                mogelijkheden voor synergie tussen media en zorg. Wij kijken uit naar de 
                volgende fase van onze reis.
              </p>
              <p className="text-sm text-white/70">
                Binnenkort meer informatie over AllMedia's hernieuwde diensten.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Links */}
        <section className="text-center">
          <p className="text-[#5a6872] mb-4">
            Meer weten? Bekijk ook:
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/nieuws">
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Laatste nieuws
              </Button>
            </Link>
            <Link href="/over-ons">
              <Button className="btn-primary text-white">
                Over VeenMediq
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
