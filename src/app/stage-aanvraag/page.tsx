import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  GraduationCap, CheckCircle2, Building2, Users, 
  Shield, FileText, Clock, Euro, Award, ClipboardCheck,
  ArrowRight, Phone, Mail, Calendar, ExternalLink,
  Wrench, Heart, Briefcase, BookOpen, Target
} from "lucide-react";

export const metadata: Metadata = {
  title: "Stage Aanvragen | VeenMediq - SBB Erkend Leerbedrijf Portal",
  description: "Stage aanvragen bij VeenMediq? Gebruik onze interactieve checklist voor SBB-erkenning, ECABO vereisten en stageplaatsen voor verpleegkundigen, medisch ingenieurs en logistiek.",
  keywords: "stage aanvragen, SBB erkenning, ECABO, stageplaatsen zorg, MBO stage, HBO stage, verpleegkunde stage, medisch ingenieur stage",
};

const sbbCodes = [
  { code: "25655", name: "Mbo-Verpleegkundige", level: "Niveau 4", category: "Zorg" },
  { code: "25656", name: "Verzorgende-IG", level: "Niveau 3", category: "Zorg" },
  { code: "25498", name: "Helpende Zorg en Welzijn", level: "Niveau 2", category: "Zorg" },
  { code: "25895", name: "Allround medewerker productietechniek", level: "Niveau 3", category: "Techniek" },
  { code: "25148", name: "Medewerker marketing en communicatie", level: "Niveau 4", category: "Commercie" },
  { code: "25150", name: "Medewerker business support", level: "Niveau 3", category: "Support" },
];

const checklists = {
  zorg: {
    title: "Zorg & Verpleegkunde",
    icon: Heart,
    color: "#6BC17E",
    items: [
      { id: "rie", title: "RI&E (Risico Inventarisatie & Evaluatie)", description: "Aantoonbaar veilige werkplek voor zorgstudenten", required: true },
      { id: "praktijkopleider", title: "Praktijkopleider aangewezen", description: "Ervaren medewerker met SBB-praktijkopleider certificaat", required: true },
      { id: "vog", title: "VOG-registratie proces", description: "Protocol voor Verklaring Omtrent Gedrag bij PGB/cliënten", required: true },
      { id: "veilige_omgeving", title: "Veilige leeromgeving", description: "Academische setting (VUmc/AMC) met professionele standaarden", required: true },
      { id: "begeleidingsplan", title: "Begeleidingsplan", description: "Individueel leerplan per student", required: true },
      { id: "portfolio", title: "Digitale compliance portfolio", description: "Veiligheidsinstructies en protocol-checks", required: false },
    ],
  },
  techniek: {
    title: "Techniek & Productontwikkeling",
    icon: Wrench,
    color: "#0F4C81",
    items: [
      { id: "werkplek", title: "Geschikte werkplek", description: "Werkbank/montageruimte voor medische tenten", required: true },
      { id: "gereedschap", title: "Veilig gereedschap & PBM", description: "Persoonlijke beschermingsmiddelen beschikbaar", required: true },
      { id: "technisch_begeleider", title: "Technisch begeleider", description: "Ervaring in productietechniek en materialen", required: true },
      { id: "materiaal_kennis", title: "Materiaalkennis training", description: "Werken met waterwerende stoffen en frames", required: false },
      { id: "kwaliteit_controle", title: "Kwaliteitscontrole protocol", description: "Checklist voor eindproduct inspectie", required: true },
    ],
  },
  commercie: {
    title: "Commercie & Support",
    icon: Briefcase,
    color: "#00A7A5",
    items: [
      { id: "werkplek_commercie", title: "Kantoorwerkplek", description: "PC met toegang tot CRM en systemen", required: true },
      { id: "b2b_training", title: "B2B productkennis", description: "Training zorgproducten en doelgroepen", required: true },
      { id: "begeleider_commercie", title: "Commercieel begeleider", description: "Ervaring in B2B sales en klantenservice", required: true },
      { id: "telefonie", title: "Telefonie training", description: "Omgaan met zorgvragen en offertes", required: false },
      { id: "rapportage", title: "Rapportage structuur", description: "Wekelijkse voortgangsgesprekken", required: true },
    ],
  },
};

const subsidies = [
  { name: "Praktijkleren (RVO)", amount: "€2.700/jaar", target: "MBO BBL & HBO Techniek", deadline: "17 sept 2026" },
  { name: "Stagefonds Zorg (DUS-I)", amount: "€3.000/plaats", target: "MBO/HBO Zorg", deadline: "1 okt 2026" },
  { name: "MIT Haalbaarheid", amount: "€20.000", target: "Innovatie projecten", deadline: "7 april 2026" },
  { name: "SLIM-regeling", amount: "€24.999", target: "Opleiding & Ontwikkeling", deadline: "Mrt/Sept 2026" },
];

const stages = [
  {
    title: "Verpleegkundige Stage",
    type: "MBO niveau 3-4",
    location: "VUmc/AMC & Diemen",
    duration: "6-12 maanden",
    spots: 4,
    description: "Stage in de zorg met unieke combinatie van MKB-innovatie en academische standaarden.",
  },
  {
    title: "Medisch Ingenieur (HBO)",
    type: "HBO Bachelor",
    location: "Diemen + Veldwerk",
    duration: "6-12 maanden",
    spots: 2,
    description: "Onderzoek en doorontwikkeling van medische bedtenten en innovatieve hulpmiddelen.",
  },
  {
    title: "Techniek & Productie",
    type: "MBO niveau 2-3",
    location: "Diemen",
    duration: "6-12 maanden",
    spots: 2,
    description: "Bouw en assemblage van unieke medische tenten met hoogwaardige materialen.",
  },
  {
    title: "Marketing & Communicatie",
    type: "MBO/HBO",
    location: "Hybride",
    duration: "5-6 maanden",
    spots: 1,
    description: "Content creatie, B2B marketing en social media voor de zorgsector.",
  },
];

export default function StageAanvraagPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <div className="flex justify-center gap-2 mb-6">
            <Badge className="bg-[#0F4C81] text-white px-4 py-2 text-sm">
              <Award className="h-4 w-4 mr-2" />
              SBB Erkend Leerbedrijf
            </Badge>
            <Badge className="bg-[#00A7A5] text-white px-4 py-2 text-sm">
              <GraduationCap className="h-4 w-4 mr-2" />
              ECABO Partner
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6">
            Stage <span className="hero-gradient-text">Aanvraag Portal</span>
          </h1>
          <p className="text-lg text-[#5a6872] max-w-3xl mx-auto">
            Welkom bij het VeenMediq Stageportaal. Hier vind je alle informatie over onze 
            SBB-erkenning, vereisten per discipline en kun je direct je stage aanvragen.
          </p>
        </header>

        {/* Quick Stats */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="border-[#E6EEF3] text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-[#0F4C81] mb-1">6</div>
                <p className="text-sm text-[#5a6872]">SBB Kwalificaties</p>
              </CardContent>
            </Card>
            <Card className="border-[#E6EEF3] text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-[#00A7A5] mb-1">10+</div>
                <p className="text-sm text-[#5a6872]">Stageplekken</p>
              </CardContent>
            </Card>
            <Card className="border-[#E6EEF3] text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-[#6BC17E] mb-1">2</div>
                <p className="text-sm text-[#5a6872]">Academische Partners</p>
              </CardContent>
            </Card>
            <Card className="border-[#E6EEF3] text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-[#0F4C81] mb-1">5+</div>
                <p className="text-sm text-[#5a6872]">Jaar Ervaring</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* SBB Kwalificatiecodes */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
            <FileText className="h-6 w-6 text-[#0F4C81]" />
            Onze SBB Kwalificatiecodes
          </h2>
          <Card className="border-[#E6EEF3]">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F7FAFC]">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#2F3A40]">Code</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#2F3A40]">Opleiding</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#2F3A40]">Niveau</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#2F3A40]">Categorie</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sbbCodes.map((code, index) => (
                      <tr key={code.code} className={index % 2 === 0 ? "bg-white" : "bg-[#F7FAFC]/50"}>
                        <td className="px-4 py-3 text-sm font-mono text-[#0F4C81] font-medium">{code.code}</td>
                        <td className="px-4 py-3 text-sm text-[#2F3A40]">{code.name}</td>
                        <td className="px-4 py-3 text-sm text-[#5a6872]">{code.level}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={
                            code.category === "Zorg" ? "border-[#6BC17E] text-[#6BC17E]" :
                            code.category === "Techniek" ? "border-[#0F4C81] text-[#0F4C81]" :
                            code.category === "Commercie" ? "border-[#00A7A5] text-[#00A7A5]" :
                            "border-[#5a6872] text-[#5a6872]"
                          }>
                            {code.category}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Checklists per Discipline */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
            <ClipboardCheck className="h-6 w-6 text-[#00A7A5]" />
            Checklist per Discipline
          </h2>
          <p className="text-[#5a6872] mb-8">
            Gebruik deze interactieve checklists om te verifiëren of je aan alle vereisten voldoet 
            voor je specifieke stage.
          </p>
          <div className="grid lg:grid-cols-3 gap-6">
            {Object.entries(checklists).map(([key, checklist]) => (
              <Card key={key} className="border-[#E6EEF3]">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${checklist.color}15` }}
                    >
                      <checklist.icon className="h-4 w-4" style={{ color: checklist.color }} />
                    </div>
                    {checklist.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {checklist.items.map((item) => (
                      <li key={item.id} className="flex items-start gap-2">
                        <div className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                          item.required 
                            ? "border-[#00A7A5] bg-[#00A7A5]/10" 
                            : "border-[#E6EEF3]"
                        }`}>
                          {item.required && <CheckCircle2 className="h-3 w-3 text-[#00A7A5]" />}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#2F3A40]">
                            {item.title}
                            {item.required && <span className="text-[#dc2626] ml-1">*</span>}
                          </p>
                          <p className="text-xs text-[#5a6872]">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-[#5a6872] mt-4">
            * = Verplicht voor SBB-erkenning
          </p>
        </section>

        {/* Beschikbare Stageplaatsen */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-[#6BC17E]" />
            Beschikbare Stageplaatsen
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {stages.map((stage, index) => (
              <Card key={index} className="border-[#E6EEF3] hover:shadow-lg transition-shadow group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-[#2F3A40] group-hover:text-[#00A7A5] transition-colors">
                        {stage.title}
                      </h3>
                      <Badge variant="outline" className="mt-1">{stage.type}</Badge>
                    </div>
                    <Badge className="bg-[#6BC17E] text-white">{stage.spots} plekken</Badge>
                  </div>
                  <p className="text-sm text-[#5a6872] mb-4">{stage.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-[#5a6872] mb-4">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      {stage.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {stage.duration}
                    </span>
                  </div>
                  <Button className="w-full btn-primary text-white">
                    Solliciteren
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Subsidiemogelijkheden */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
            <Euro className="h-6 w-6 text-[#0F4C81]" />
            Subsidiemogelijkheden 2026
          </h2>
          <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#F7FAFC] to-white">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E6EEF3]">
                      <th className="pb-3 text-left text-sm font-semibold text-[#2F3A40]">Regeling</th>
                      <th className="pb-3 text-left text-sm font-semibold text-[#2F3A40]">Bedrag</th>
                      <th className="pb-3 text-left text-sm font-semibold text-[#2F3A40]">Doelgroep</th>
                      <th className="pb-3 text-left text-sm font-semibold text-[#2F3A40]">Deadline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsidies.map((sub, index) => (
                      <tr key={index} className="border-b border-[#E6EEF3]/50 last:border-0">
                        <td className="py-3 text-sm text-[#2F3A40] font-medium">{sub.name}</td>
                        <td className="py-3 text-sm text-[#00A7A5] font-semibold">{sub.amount}</td>
                        <td className="py-3 text-sm text-[#5a6872]">{sub.target}</td>
                        <td className="py-3">
                          <Badge variant="outline" className="text-xs">{sub.deadline}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Triple-Threat Certificaat */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] text-white border-0">
            <CardContent className="p-8 md:p-12 text-center">
              <Award className="h-16 w-16 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                VeenMediq Academy Certificaat
              </h2>
              <p className="text-white/90 max-w-2xl mx-auto mb-6">
                Elke stagiair ontvangt een officieel certificaat na afloop van de stage, 
                inclusief trainingen zoals "Communicatie in de Academische Zorg" en 
                "Veilig werken met Medische Hulpmiddelen".
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="bg-white/20 rounded-lg px-4 py-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 inline mr-2" />
                  Stageverklaring
                </div>
                <div className="bg-white/20 rounded-lg px-4 py-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 inline mr-2" />
                  VeenMediq Certificaat
                </div>
                <div className="bg-white/20 rounded-lg px-4 py-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 inline mr-2" />
                  Referentiebrief
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* VUmc/AMC Expeditie */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 flex items-center gap-2">
            <Building2 className="h-6 w-6 text-[#0F4C81]" />
            De Academische Link
          </h2>
          <Card className="border-[#E6EEF3]">
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-[#2F3A40] mb-4">Rotatie-Stage Model</h3>
                  <p className="text-[#5a6872] mb-4">
                    Een unieke stagevorm waarbij je 4 dagen werkt bij VeenMediq (Diemen/kantoor) 
                    en 1 dag per week meegaat "het veld in" naar VUmc of AMC voor installatie, 
                    onderhoud of zorg-afstemming.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Directe blootstelling aan academische zorgprotocollen",
                      "Ervaring bij innovatief MKB én topziekenhuis",
                      "CV-boost: 'Stage in samenwerking met Amsterdam UMC'",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#5a6872]">
                        <CheckCircle2 className="h-4 w-4 text-[#6BC17E]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2F3A40] mb-4">Dubbele Begeleiding</h3>
                  <p className="text-[#5a6872] mb-4">
                    Als stagiair leer je niet alleen van VeenMediq, maar word je ook blootgesteld 
                    aan de protocollen van een academisch ziekenhuis.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "VeenMediq praktijkopleider (eerste lijn)",
                      "AMC/VUmc contactpersoon (tweede lijn)",
                      "Maandelijkse driehoeksoverleg met school",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#5a6872]">
                        <Users className="h-4 w-4 text-[#00A7A5]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center">
          <Card className="inline-block border-[#E6EEF3]">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-4">
                Klaar om je stage aan te vragen?
              </h2>
              <p className="text-[#5a6872] mb-6">
                Neem contact op met onze stagecoördinator voor persoonlijke begeleiding.
              </p>
              <div className="flex flex-wrap gap-4 justify-center mb-6">
                <a href="tel:+31000000000" className="flex items-center gap-2 text-[#0F4C81] hover:underline">
                  <Phone className="h-4 w-4" />
                  +31 (0)00 000 00 00
                </a>
                <a href="mailto:stage@veenmediq.nl" className="flex items-center gap-2 text-[#0F4C81] hover:underline">
                  <Mail className="h-4 w-4" />
                  stage@veenmediq.nl
                </a>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/vacatures">
                  <Button className="btn-primary text-white">
                    Bekijk alle stages
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href="https://www.stagemarkt.nl" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Stagemarkt.nl
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
