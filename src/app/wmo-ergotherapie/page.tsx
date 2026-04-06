"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Users, Heart, Building2, UserCheck, 
  CheckCircle2, Phone, Mail, MapPin, Clock,
  FileText, ClipboardList, Home, Settings,
  ChevronRight, ArrowRight, Shield, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WMOErgotherapiePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0F4C81] via-[#0a3356] to-[#00A7A5] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white/20 animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white/10" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-sm font-medium mb-6">
                <Home className="w-4 h-4" />
                WMO & Ergotherapie
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Woningaanpassingen & Hulpmiddelen
                <span className="block text-[#6BC17E]">met professionele begeleiding</span>
              </h1>
              <p className="text-lg text-white/90 mb-8 max-w-xl">
                VeenMediq ondersteunt cliënten en verwijzers bij Wmo-aanvragen en PGB-trajecten, 
                inclusief ergotherapeutische onderbouwing, offertevoorbereiding en afstemming met gemeente, 
                Wmo-loket en betrokken partijen.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#traject">
                  <Button className="bg-white text-[#0F4C81] hover:bg-white/90 px-8 py-6 text-lg">
                    Bekijk het traject
                  </Button>
                </Link>
                <Link href="/client-portaal">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
                    Client Portaal
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:block"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-4">Snelle navigatie</h3>
                <div className="space-y-3">
                  <a href="#voor-wie" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                    <Users className="w-5 h-5" />
                    <span>Voor wie is dit?</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </a>
                  <a href="#diensten" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                    <Settings className="w-5 h-5" />
                    <span>Onze diensten</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </a>
                  <a href="#traject" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                    <ClipboardList className="w-5 h-5" />
                    <span>Het traject</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </a>
                  <a href="#prijzen" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                    <FileText className="w-5 h-5" />
                    <span>Prijzen & vergoedingen</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Voor Wie Section */}
      <section id="voor-wie" className="py-20 bg-[#F7FAFC]">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F4C81]/10 text-[#0F4C81] text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              Voor wie?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
              Voor wie is deze dienst?
            </h2>
            <p className="text-[#5a6872] max-w-2xl mx-auto">
              Wij ondersteunen verschillende doelgroepen bij het realiseren van passende woningaanpassingen
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Particulieren",
                description: "Heeft u belemmeringen in uw woning? Wij helpen bij het in kaart brengen en realiseren van oplossingen.",
                items: ["Intake & inventarisatie", "Ergotherapeutisch advies", "Begeleiding aanvraag"],
                color: "#0F4C81"
              },
              {
                icon: Heart,
                title: "Mantelzorgers",
                description: "Ondersteuning bij het creëren van een veilige en toegankelijke woonsituatie voor uw naaste.",
                items: ["Ontzorging & advies", "Coördinatie zorgtraject", "Training & instructie"],
                color: "#00A7A5"
              },
              {
                icon: Building2,
                title: "Gemeenten",
                description: "Partner voor Wmo-uitvoering en woningaanpassingen in uw gemeente.",
                items: ["Wmo-uitvoering", "Rapportage & advies", "Contractering mogelijk"],
                color: "#6BC17E"
              },
              {
                icon: UserCheck,
                title: "Verwijzers",
                description: "Voor wijkteams, casemanagers en andere zorgprofessionals.",
                items: ["Eenvoudig verwijzen", "Statusoverzicht", "Samenwerking"],
                color: "#0F4C81"
              }
            ].map((card, index) => (
              <motion.div
                key={card.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${card.color}15` }}
                >
                  <card.icon className="w-7 h-7" style={{ color: card.color }} />
                </div>
                <h3 className="text-lg font-semibold text-[#2F3A40] mb-2">{card.title}</h3>
                <p className="text-sm text-[#5a6872] mb-4">{card.description}</p>
                <ul className="space-y-2">
                  {card.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[#5a6872]">
                      <CheckCircle2 className="w-4 h-4 text-[#6BC17E]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diensten Section - 3 Niveaus */}
      <section id="diensten" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F4C81]/10 text-[#0F4C81] text-sm font-medium mb-4">
              <Settings className="w-4 h-4" />
              Onze diensten
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
              Wat bieden wij?
            </h2>
            <p className="text-[#5a6872] max-w-2xl mx-auto">
              Een compleet aanbod van inventarisatie tot realisatie
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                niveau: "Niveau 1",
                title: "Advies",
                price: "€ 450",
                priceNote: "Vanaf",
                color: "#0F4C81",
                items: [
                  "Ergotherapeutisch onderzoek",
                  "Functioneel adviesrapport",
                  "Programma van eisen",
                  "Onderbouwde offerte"
                ]
              },
              {
                niveau: "Niveau 2",
                title: "Aanvraagondersteuning",
                price: "€ 750",
                priceNote: "Vanaf",
                color: "#00A7A5",
                items: [
                  "Alles van Niveau 1",
                  "Wmo-melding voorbereiden",
                  "PGB-traject begeleiding",
                  "Contact met gemeente"
                ]
              },
              {
                niveau: "Niveau 3",
                title: "Vertegenwoordiging",
                price: "Maatwerk",
                priceNote: "Op aanvraag",
                color: "#6BC17E",
                items: [
                  "Alles van Niveau 1 & 2",
                  "Met machtiging/optreding",
                  "PGB-administratie",
                  "Coördinatie uitvoering"
                ]
              }
            ].map((plan, index) => (
              <motion.div
                key={plan.niveau}
                className="relative bg-white rounded-2xl shadow-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div 
                  className="absolute -top-4 left-4 px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: plan.color }}
                >
                  {plan.niveau}
                </div>
                <div className="p-6 pt-8 border-b-2" style={{ borderColor: plan.color }}>
                  <h3 className="text-xl font-bold mb-4" style={{ color: plan.color }}>{plan.title}</h3>
                  <ul className="space-y-3">
                    {plan.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                        <span className="text-sm text-[#5a6872]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6">
                  <span className="text-sm text-[#5a6872]">{plan.priceNote}</span>
                  <span className="text-2xl font-bold block" style={{ color: plan.color }}>{plan.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Traject Timeline */}
      <section id="traject" className="py-20 bg-gradient-to-b from-[#F7FAFC] to-[#E6EEF3]">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F4C81]/10 text-[#0F4C81] text-sm font-medium mb-4">
              <ClipboardList className="w-4 h-4" />
              Het traject
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2F3A40] mb-4">
              Hoe werkt het?
            </h2>
            <p className="text-[#5a6872] max-w-2xl mx-auto">
              Een overzicht van de stappen in het Wmo-traject
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-3xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0F4C81] via-[#00A7A5] to-[#6BC17E]" />

            {[
              {
                step: 1,
                title: "Intake & Inventarisatie",
                description: "We brengen uw woon- en leefsituatie in kaart tijdens een huisbezoek.",
                items: ["Telefonische intake", "Huisbezoek ergotherapeut", "Inventarisatie belemmeringen"],
                color: "#0F4C81"
              },
              {
                step: 2,
                title: "Ergotherapeutisch Advies",
                description: "Een professioneel adviesrapport met functionele onderbouwing.",
                items: ["Functionele analyse", "Adviesrapport", "Programma van eisen"],
                color: "#0F4C81"
              },
              {
                step: 3,
                title: "Wmo Aanvraag",
                description: "Ondersteuning bij het indienen van de aanvraag bij het Wmo-loket.",
                items: ["Melding/Heronderzoek", "Keukentafelgesprek voorbereiden", "Stukken aanleveren"],
                color: "#00A7A5"
              },
              {
                step: 4,
                title: "Besluit & Uitvoering",
                description: "Na toekenning verzorgen wij de uitvoering en oplevering.",
                items: ["ZIN of PGB afhandeling", "Levering & montage", "Instructie & nazorg"],
                color: "#6BC17E"
              },
              {
                step: 5,
                title: "Evaluatie",
                description: "We evalueren of de oplossing naar wens functioneert.",
                items: ["Gebruiksinstructie", "Evaluatiegesprek", "Service & onderhoud"],
                color: "#6BC17E"
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className={`relative flex items-start mb-8 md:mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'} pl-12 md:pl-0`}>
                  <div className="bg-white rounded-2xl p-6 shadow-md inline-block">
                    <h3 className="font-bold text-lg mb-2" style={{ color: item.color }}>
                      {item.step}. {item.title}
                    </h3>
                    <p className="text-sm text-[#5a6872] mb-3">{item.description}</p>
                    <ul className="text-sm space-y-1">
                      {item.items.map((listItem, i) => (
                        <li key={i} className="text-[#5a6872]">• {listItem}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div 
                  className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-4 border-white shadow-lg"
                  style={{ backgroundColor: item.color }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amsterdam Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white" />
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Wmo in Amsterdam</h2>
                <p className="text-white/90 mb-6">
                  Voor cliënten in Amsterdam verloopt de Wmo-aanvraag via het Wmo-loket van het stadsdeel. 
                  Wij zijn bekend met de lokale procedures en werken samen met Argonaut Advies.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5" />
                    <span>Wmo Helpdesk: 0800 0643</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    <span>Beoordelingstermijn: 6 weken</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5" />
                    <span>Argonaut Advies beoordeelt</span>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <h3 className="font-semibold mb-4">Heeft u al een Wmo-dossier?</h3>
                <p className="text-sm text-white/90 mb-4">
                  Als u al hulpmiddelen heeft via leveranciers als Meyra of Vegro, is de drempel voor een nieuwe 
                  aanvraag vaak lager. U kunt een &quot;melding heronderzoek&quot; indienen voor nieuwe behoeften.
                </p>
                <Link href="/contact">
                  <Button className="bg-white text-[#0F4C81] hover:bg-white/90">
                    Plan een adviesgesprek
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#F7FAFC]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2F3A40] mb-4">
            Klaar om te beginnen?
          </h2>
          <p className="text-[#5a6872] mb-8 max-w-xl mx-auto">
            Neem contact op voor een vrijblijvend adviesgesprek. Wij helpen u graag bij het realiseren 
            van passende woningaanpassingen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/offerte">
              <Button className="bg-[#0F4C81] hover:bg-[#0F4C81]/90 text-white px-8 py-6 text-lg">
                Aanvraag starten
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:0617713066">
              <Button variant="outline" className="px-8 py-6 text-lg">
                <Phone className="mr-2 w-5 h-5" />
                Bel 06 1771 3066
              </Button>
            </a>
            <Link href="/client-portaal">
              <Button className="bg-[#00A7A5] hover:bg-[#00A7A5]/90 text-white px-8 py-6 text-lg">
                Naar Client Portaal
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
