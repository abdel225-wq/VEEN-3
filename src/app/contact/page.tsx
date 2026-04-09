import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/ui/contact-form";
import { 
  Phone, Mail, MapPin, Clock, Send, 
  Building2, Users, Heart, MessageSquare,
  ArrowRight, Linkedin, Twitter, Instagram
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | VeenMediq - Neem Contact Op",
  description: "Neem contact op met VeenMediq voor zorgproducten, CareConnect diensten, trainingen of stageplaatsen. Wij helpen u graag verder.",
  keywords: "contact VeenMediq, zorgproducten contact, CareConnect, zorgvraag, offerte aanvragen",
};

const contactOptions = [
  {
    icon: Phone,
    title: "Bel ons direct",
    description: "Voor directe vragen en spoed",
    value: "+31 (0)20 123 4567",
    action: "tel:+31201234567",
    color: "#00B0CA",
  },
  {
    icon: Mail,
    title: "E-mail",
    description: "Voor offertes en uitgebreide vragen",
    value: "info@veenmediq.nl",
    action: "mailto:info@veenmediq.nl",
    color: "#008b9f",
  },
  {
    icon: MapPin,
    title: "Bezoek ons",
    description: "Ons hoofdkantoor",
    value: "Diemen, Nederland",
    action: "#map",
    color: "#00B0CA",
  },
  {
    icon: Clock,
    title: "Openingstijden",
    description: "Wanneer zijn we bereikbaar?",
    value: "Ma-Vr 8:30 - 17:00",
    action: null,
    color: "#008b9f",
  },
];

const departments = [
  { name: "Algemeen", email: "info@veenmediq.nl" },
  { name: "Verkoop & Offertes", email: "verkoop@veenmediq.nl" },
  { name: "CareConnect", email: "careconnect@veenmediq.nl" },
  { name: "Trainingen", email: "trainingen@veenmediq.nl" },
  { name: "Stages", email: "stage@veenmediq.nl" },
  { name: "HR & Vacatures", email: "werken@veenmediq.nl" },
];

const locations = [
  {
    name: "Hoofdkantoor VeenMediq",
    address: "Industrieweg 42",
    city: "1118 AM Diemen",
    type: "Kantoor, Magazijn & Trainingscentrum",
    main: true,
    phone: "+31 (0)20 123 4567",
  },
  {
    name: "Levering Amsterdam UMC",
    address: "De Boelelaan 1117",
    city: "1081 HV Amsterdam",
    type: "Zorgleveringen & Projecten",
    main: false,
    phone: "+31 (0)20 123 4567",
  },
  {
    name: "Levering VUmc",
    address: "De Boelelaan 1118",
    city: "1081 HZ Amsterdam",
    type: "Zorgleveringen & Stage",
    main: false,
    phone: "+31 (0)20 123 4567",
  },
];

export default function ContactPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <Badge className="bg-[#00B0CA]/10 text-[#00B0CA] mb-4">
            <MessageSquare className="h-4 w-4 mr-2" />
            Neem contact op
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6">
            Hoe kunnen wij <span className="text-[#00B0CA]">u helpen?</span>
          </h1>
          <p className="text-lg text-[#5a6872] max-w-3xl mx-auto">
            Wij staan klaar om uw vragen te beantwoorden over onze zorgproducten, 
            CareConnect diensten, trainingen of stageplaatsen.
          </p>
        </header>

        {/* Contact Options Grid */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactOptions.map((option, index) => (
              <Card key={index} className="border-[#E6EEF3] hover:shadow-lg transition-shadow group">
                <CardContent className="p-6 text-center">
                  <div 
                    className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${option.color}15` }}
                  >
                    <option.icon className="h-7 w-7" style={{ color: option.color }} />
                  </div>
                  <h3 className="font-semibold text-[#2F3A40] mb-1">{option.title}</h3>
                  <p className="text-sm text-[#5a6872] mb-3">{option.description}</p>
                  {option.action ? (
                    <a 
                      href={option.action} 
                      className="text-sm font-medium hover:underline"
                      style={{ color: option.color }}
                    >
                      {option.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[#2F3A40]">{option.value}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Main Content: Form + Map */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-6">
                Stuur ons een bericht
              </h2>
              <Card className="border-[#E6EEF3]">
                <CardContent className="p-6">
                  <ContactForm />
                </CardContent>
              </Card>
            </div>

            {/* Google Maps */}
            <div id="map">
              <h2 className="text-2xl font-bold text-[#2F3A40] mb-6">
                Onze locatie
              </h2>
              <Card className="border-[#E6EEF3] overflow-hidden">
                <div className="h-[300px] md:h-[400px] relative bg-[#F7FAFC]">
                  {/* Embedded Google Maps - Diemen */}
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2436.5!2d4.9667!3d52.3333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDE5JzU2LjAiTiA0wrA1OCcwMC4wIkU!5e0!3m2!1snl!2snl!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="VeenMediq Locatie Diemen"
                    className="absolute inset-0"
                  />
                  {/* Overlay with location marker */}
                  <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#00B0CA] flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#2F3A40]">VeenMediq HQ</p>
                        <p className="text-xs text-[#5a6872]">Diemen, Nederland</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Location Cards */}
              <div className="grid gap-4 mt-6">
                {locations.map((loc, index) => (
                  <Card 
                    key={index} 
                    className={`border-[#E6EEF3] ${loc.main ? 'ring-2 ring-[#00B0CA]/30' : ''}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${loc.main ? 'bg-[#00B0CA]' : 'bg-[#F7FAFC]'}`}>
                            <MapPin className={`h-5 w-5 ${loc.main ? 'text-white' : 'text-[#5a6872]'}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-[#2F3A40]">{loc.name}</h3>
                              {loc.main && (
                                <Badge className="bg-[#00B0CA] text-white text-xs">Hoofdkantoor</Badge>
                              )}
                            </div>
                            <p className="text-sm text-[#5a6872]">{loc.address}, {loc.city}</p>
                            <p className="text-xs text-[#5a6872] mt-1">{loc.type}</p>
                          </div>
                        </div>
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address + ' ' + loc.city)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#00B0CA] hover:underline"
                        >
                          Route →
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 text-center">
            Direct contact per afdeling
          </h2>
          <Card className="border-[#E6EEF3]">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departments.map((dept, index) => (
                  <a 
                    key={index}
                    href={`mailto:${dept.email}`}
                    className="flex items-center justify-between p-4 rounded-lg bg-[#F7FAFC] hover:bg-[#E6EEF3] transition-colors group"
                  >
                    <div>
                      <p className="font-medium text-[#2F3A40] group-hover:text-[#00B0CA] transition-colors">
                        {dept.name}
                      </p>
                      <p className="text-sm text-[#5a6872]">{dept.email}</p>
                    </div>
                    <Send className="h-4 w-4 text-[#5a6872] group-hover:text-[#00B0CA] transition-colors" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Quick Links */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#00B0CA]/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-[#00B0CA]" />
                </div>
                <h3 className="font-semibold text-[#2F3A40] mb-2">CareConnect</h3>
                <p className="text-sm text-[#5a6872] mb-4">
                  Coördinatie van mantelzorg en complexe zorgsituaties
                </p>
                <Link href="/veencare">
                  <Button variant="outline" size="sm" className="w-full">
                    Meer info
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#008b9f]/5 to-transparent hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#008b9f]/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-[#008b9f]" />
                </div>
                <h3 className="font-semibold text-[#2F3A40] mb-2">Stage Lopen</h3>
                <p className="text-sm text-[#5a6872] mb-4">
                  Bekijk onze stageplaatsen en SBB-erkenning
                </p>
                <Link href="/stage-aanvraag">
                  <Button variant="outline" size="sm" className="w-full">
                    Stage portal
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#00B0CA]/10 flex items-center justify-center mb-4">
                  <Building2 className="h-6 w-6 text-[#00B0CA]" />
                </div>
                <h3 className="font-semibold text-[#2F3A40] mb-2">B2B Portal</h3>
                <p className="text-sm text-[#5a6872] mb-4">
                  Voor ziekenhuizen en zorginstellingen
                </p>
                <Link href="/hospital">
                  <Button variant="outline" size="sm" className="w-full">
                    Naar B2B
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Social & Footer CTA */}
        <section className="text-center">
          <h2 className="text-xl font-bold text-[#2F3A40] mb-4">
            Volg ons ook op social media
          </h2>
          <div className="flex justify-center gap-4 mb-8">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center hover:bg-[#00B0CA] group transition-colors"
            >
              <Linkedin className="h-5 w-5 text-[#00B0CA] group-hover:text-white transition-colors" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-[#008b9f]/10 flex items-center justify-center hover:bg-[#008b9f] group transition-colors"
            >
              <Twitter className="h-5 w-5 text-[#008b9f] group-hover:text-white transition-colors" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center hover:bg-[#00B0CA] group transition-colors"
            >
              <Instagram className="h-5 w-5 text-[#00B0CA] group-hover:text-white transition-colors" />
            </a>
          </div>
          <p className="text-[#5a6872]">
            Of neem direct contact op via{' '}
            <a href="mailto:info@veenmediq.nl" className="text-[#00B0CA] hover:underline font-medium">
              info@veenmediq.nl
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
