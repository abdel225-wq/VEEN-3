import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { 
  GraduationCap, Users, Clock, Euro, Calendar, 
  CheckCircle2, ArrowRight, Heart, BookOpen,
  Building2, User, Video, FileText, Award
} from "lucide-react";

export const metadata: Metadata = {
  title: "Trainingen & Cursussen | VeenMediq - Mantelzorg & Hulpmiddelen",
  description: "Professionele trainingen voor mantelzorgers, zorgverleners en patiënten. Mantelzorg training, hulpmiddelen cursussen, individueel en B2B. Praktijkgericht en erkend.",
  keywords: "mantelzorg training, hulpmiddelen cursus, zorg training, mantelzorg cursus, B2B zorgtraining, patiëntentraining, zorgverlener training",
};

const trainingCategories = [
  {
    title: "Mantelzorg Training",
    icon: Heart,
    color: "#6BC17E",
    description: "Trainingen specifiek voor mantelzorgers en familieleden",
    courses: [
      {
        name: "Basistraining Mantelzorg",
        duration: "4 bijeenkomsten",
        price: "€149",
        description: "Leer de basisvaardigheden voor het verzorgen van een naaste",
        target: "Nieuwe mantelzorgers",
      },
      {
        name: "Mantelzorg & Balans",
        duration: "3 bijeenkomsten",
        price: "€99",
        description: "Onderhoud je eigen welzijn terwijl je voor anderen zorgt",
        target: "Ervaren mantelzorgers",
      },
      {
        name: "Specifieke Aandoeningen",
        duration: "2 bijeenkomsten",
        price: "€79",
        description: "Trainingen voor dementie, parkinson, CVA en meer",
        target: "Mantelzorgers van patiënten met specifieke aandoeningen",
      },
    ],
  },
  {
    title: "Hulpmiddelen Cursussen",
    icon: GraduationCap,
    color: "#0F4C81",
    description: "Cursussen over het correct gebruik van zorghulpmiddelen",
    courses: [
      {
        name: "Transfertechnieken",
        duration: "1 dag",
        price: "€175",
        description: "Veilig tillen en verplaatsen met de juiste hulpmiddelen",
        target: "Zorgverleners & mantelzorgers",
      },
      {
        name: "Decubituspreventie",
        duration: "2 halve dagen",
        price: "€149",
        description: "Herken, voorkom en behandel doorligwonden",
        target: "Zorgverleners",
      },
      {
        name: "ADL Hulpmiddelen",
        duration: "1 dag",
        price: "€125",
        description: "Algemene dagelijkse levensverrichtingen met hulpmiddelen",
        target: "Patiënten & mantelzorgers",
      },
      {
        name: "Bedhekhoes Toepassing",
        duration: "2 uur",
        price: "€49",
        description: "Correct gebruik van bedhekhoezen en bedhekbescherming",
        target: "Zorgpersoneel",
      },
    ],
  },
  {
    title: "B2B Zorgtrainingen",
    icon: Building2,
    color: "#00A7A5",
    description: "Maatwerk trainingen voor zorginstellingen en organisaties",
    courses: [
      {
        name: "Incompany Basistraining",
        duration: "Op maat",
        price: "Op aanvraag",
        description: "Complete basistraining op locatie voor uw team",
        target: "Zorginstellingen",
      },
      {
        name: "Producttraining",
        duration: "2-4 uur",
        price: "Vanaf €295",
        description: "Specifieke training voor onze productlijn",
        target: "Zorginstellingen & thuiszorg",
      },
      {
        name: "Train de Trainer",
        duration: "2 dagen",
        price: "€495",
        description: "Leer collega's trainen in hulpmiddelengebruik",
        target: "Kwaliteitsmedewerkers",
      },
    ],
  },
  {
    title: "Individuele Trainingen",
    icon: User,
    color: "#6BC17E",
    description: "Persoonlijke trainingen afgestemd op uw situatie",
    courses: [
      {
        name: "1-op-1 Coaching",
        duration: "Per uur",
        price: "€85/uur",
        description: "Individuele begeleiding bij specifieke zorgsituaties",
        target: "Particulieren",
      },
      {
        name: "Thuisinstructie",
        duration: "1-2 uur",
        price: "Vanaf €95",
        description: "Instructie aan huis voor het gebruik van hulpmiddelen",
        target: "Patiënten & familie",
      },
    ],
  },
];

const features = [
  {
    icon: Award,
    title: "Gecertificeerd",
    description: "Alle trainingen worden afgesloten met een certificaat van deelname",
  },
  {
    icon: Users,
    title: "Kleine groepen",
    description: "Maximaal 12 deelnemers voor optimale persoonlijke aandacht",
  },
  {
    icon: Video,
    title: "Hybride opties",
    description: "Veel trainingen zijn ook online of blended te volgen",
  },
  {
    icon: FileText,
    title: "Cursusmateriaal",
    description: "Uitgebreid cursusmateriaal en naslagwerken inbegrepen",
  },
];

export default function TrainingenPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Badge className="bg-[#0F4C81] text-white px-4 py-2 text-sm">
              <GraduationCap className="h-4 w-4 mr-2" />
              Professionele Zorgtrainingen
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6">
            Trainingen & <span className="hero-gradient-text">Cursussen</span>
          </h1>
          <p className="text-lg text-[#5a6872] max-w-3xl mx-auto">
            Professionele trainingen voor mantelzorgers, zorgverleners en patiënten. 
            Van basisvaardigheden tot gespecialiseerde cursussen over hulpmiddelen.
          </p>
        </header>

        {/* Features */}
        <section className="mb-16">
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#F7FAFC] flex items-center justify-center mb-3">
                  <feature.icon className="h-6 w-6 text-[#0F4C81]" />
                </div>
                <h3 className="font-semibold text-[#2F3A40] text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-[#5a6872]">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Training Categories */}
        {trainingCategories.map((category, catIndex) => (
          <section key={catIndex} className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${category.color}15` }}
              >
                <category.icon className="h-5 w-5" style={{ color: category.color }} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#2F3A40]">{category.title}</h2>
                <p className="text-sm text-[#5a6872]">{category.description}</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {category.courses.map((course, courseIndex) => (
                <Card key={courseIndex} className="border-[#E6EEF3] hover:shadow-lg transition-shadow group">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg text-[#2F3A40] group-hover:text-[#00A7A5] transition-colors">
                      {course.name}
                    </CardTitle>
                    <div className="flex flex-wrap gap-3 text-sm text-[#5a6872]">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Euro className="h-4 w-4" />
                        {course.price}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <p className="text-sm text-[#5a6872] mb-2">{course.description}</p>
                    <Badge variant="outline" className="text-xs">
                      <Users className="h-3 w-3 mr-1" />
                      {course.target}
                    </Badge>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="w-full btn-turquoise text-white" size="sm">
                      Inschrijven
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {/* B2B CTA */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] text-white border-0">
            <CardContent className="p-8 text-center">
              <Building2 className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl font-bold mb-4">
                Maatwerk voor uw organisatie?
              </h2>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Wij ontwikkelen op maat gemaakte trainingen voor zorginstellingen, 
                thuiszorgorganisaties en gemeenten. Neem contact op voor een vrijblijvend gesprek.
              </p>
              <Link href="/offerte">
                <Button className="bg-white text-[#0F4C81] hover:bg-white/90">
                  Vraag een offerte aan
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* Schedule */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3]">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-[#2F3A40] mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#0F4C81]" />
                Aanstaande trainingen
              </h2>
              <div className="space-y-4">
                {[
                  { name: "Basistraining Mantelzorg", date: "15 januari 2025", location: "Amsterdam", spots: 4 },
                  { name: "Transfertechnieken", date: "22 januari 2025", location: "Utrecht", spots: 8 },
                  { name: "Decubituspreventie", date: "5 februari 2025", location: "Rotterdam", spots: 6 },
                ].map((training, index) => (
                  <div key={index} className="flex flex-wrap items-center justify-between p-4 rounded-lg bg-[#F7FAFC] gap-4">
                    <div>
                      <p className="font-medium text-[#2F3A40]">{training.name}</p>
                      <p className="text-sm text-[#5a6872]">{training.date} • {training.location}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className="text-[#6BC17E] border-[#6BC17E]">
                        {training.spots} plekken
                      </Badge>
                      <Button size="sm" className="btn-primary text-white">
                        Inschrijven
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact CTA */}
        <section className="text-center">
          <p className="text-[#5a6872] mb-4">
            Vragen over onze trainingen? Bel ons of stuur een e-mail.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact">
              <Button className="btn-primary text-white">
                Contact opnemen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/offerte">
              <Button variant="outline">
                Offerte aanvragen
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
