"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Home, Package, Building2, Heart, Users, GraduationCap,
  Mail, Phone, MapPin, Clock, FileText, BookOpen,
  Briefcase, Newspaper, Wrench, Stethoscope, BedDouble,
  Pill, FolderHeart, Sparkles, ChevronRight, Sitemap
} from "lucide-react";

const sitemapSections = [
  {
    title: "Home",
    icon: Home,
    color: "#00B0CA",
    links: [
      { name: "Homepage", href: "/", description: "Startpagina met hero slider en productoverzicht" },
      { name: "Producten", href: "/producten", description: "Volledig assortiment zorgproducten" },
      { name: "Offerte aanvragen", href: "/offerte", description: "Vraag een offerte aan" },
    ],
  },
  {
    title: "Oplossingen",
    icon: Sparkles,
    color: "#008b9f",
    links: [
      { name: "Voor Ziekenhuizen", href: "/hospital", description: "B2B oplossingen voor zorginstellingen", icon: Building2 },
      { name: "Voor Thuiszorg", href: "/caregivers", description: "Producten voor thuiszorg en particulieren", icon: Heart },
      { name: "WMO & Ergotherapie", href: "/wmo-ergotherapie", description: "Oplossingen voor WMO en ergotherapie" },
      { name: "CareConnect", href: "/veencare", description: "Coördinatie van complexe zorgsituaties" },
      { name: "Zorgpartners", href: "/zorgpartners", description: "Onze partners in de zorgsector" },
      { name: "TaylorMade", href: "/taylormade", description: "Maatwerk oplossingen" },
    ],
  },
  {
    title: "Productcategorieën",
    icon: Package,
    color: "#00B0CA",
    links: [
      { name: "Bedaccessoires", href: "/producten?cat=bed", description: "Bedhekhoesen, matrasbeschermers", icon: BedDouble },
      { name: "Zorgtextiel", href: "/producten?cat=textiel", description: "Transferhoezen, kussenslopen", icon: FolderHeart },
      { name: "Positioneringskussens", href: "/producten?cat=positionering", description: "Wiggen, anti-decubitus kussens", icon: Pill },
      { name: "Zorgkasten", href: "/producten?cat=kasten", description: "Matrassenkasten, opslag", icon: Package },
      { name: "Zorgbouw", href: "/producten?cat=bouw", description: "Bouw- en inrichtingsoplossingen", icon: Wrench },
      { name: "Diagnose", href: "/producten?cat=diagnose", description: "Medische hulpmiddelen", icon: Stethoscope },
    ],
  },
  {
    title: "Over Ons",
    icon: Users,
    color: "#008b9f",
    links: [
      { name: "Team", href: "/team", description: "Ontmoet onze professionals", icon: Users },
      { name: "Trainingen", href: "/trainingen", description: "Opleidingen en trainingen", icon: BookOpen },
      { name: "Vacatures", href: "/vacatures", description: "Werken bij VeenMediq", icon: Briefcase },
      { name: "Nieuws", href: "/nieuws", description: "Laatste nieuws en updates", icon: Newspaper },
      { name: "Stage Portal", href: "/erkend-leerbedrijf", description: "SBB Erkend leerbedrijf", icon: GraduationCap },
      { name: "Stage Aanvraag", href: "/stage-aanvraag", description: "Stageplaats aanvragen" },
    ],
  },
  {
    title: "Contact",
    icon: Mail,
    color: "#00B0CA",
    links: [
      { name: "Contactpagina", href: "/contact", description: "Neem contact op", icon: Mail },
      { name: "Telefoon", href: "tel:+31201234567", description: "+31 (0)20 123 4567", icon: Phone },
      { name: "E-mail", href: "mailto:info@veenmediq.nl", description: "info@veenmediq.nl" },
      { name: "Locatie", href: "#", description: "Diemen, Nederland", icon: MapPin },
    ],
  },
];

const quickLinks = [
  { name: "Client Portaal", href: "/client-portaal", badge: "Login" },
  { name: "Kwaliteit & Compliance", href: "/kwaliteit-compliance" },
  { name: "Over AllMedia", href: "/over-allmedia" },
  { name: "Zorggesprek", href: "/zorggesprek" },
];

export default function SitemapPage() {
  const totalLinks = sitemapSections.reduce((acc, section) => acc + section.links.length, 0);

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="bg-[#00B0CA]/10 text-[#00B0CA] mb-4">
              <Sitemap className="h-4 w-4 mr-2" />
              Sitemap
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6"
          >
            Sitemap & <span className="text-[#00B0CA]">Inhoudsopgave</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#5a6872] max-w-2xl mx-auto"
          >
            Een compleet overzicht van alle pagina's op veenmediq.nl
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 flex justify-center gap-4"
          >
            <Badge variant="outline" className="text-sm">
              {sitemapSections.length} Categorieën
            </Badge>
            <Badge variant="outline" className="text-sm">
              {totalLinks} Pagina's
            </Badge>
          </motion.div>
        </header>

        {/* Sitemap Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {sitemapSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <Card className="border-[#E6EEF3] h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  {/* Section Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${section.color}15` }}
                    >
                      <section.icon className="h-5 w-5" style={{ color: section.color }} />
                    </div>
                    <h2 className="text-xl font-bold text-[#2F3A40]">{section.title}</h2>
                  </div>

                  {/* Links */}
                  <div className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <Link
                        key={linkIndex}
                        href={link.href}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors group"
                      >
                        {link.icon && (
                          <link.icon className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[#2F3A40] dark:text-white group-hover:text-[#00B0CA] transition-colors">
                              {link.name}
                            </span>
                            <ChevronRight className="h-4 w-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <p className="text-sm text-[#5a6872] dark:text-gray-400 truncate">
                            {link.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-6 text-center">
            Overige Pagina's
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {quickLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-slate-700 hover:border-[#00B0CA] hover:text-[#00B0CA] transition-colors"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <Badge className="bg-[#00B0CA] text-white text-xs">{link.badge}</Badge>
                )}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent">
            <CardContent className="p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-[#00B0CA] mb-4" />
              <h3 className="text-xl font-bold text-[#2F3A40] mb-2">
                PDF Brochure Downloaden
              </h3>
              <p className="text-[#5a6872] mb-6 max-w-md mx-auto">
                Download onze complete productcatalogus en bedrijfsinformatie als PDF
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/brochure.pdf">
                  <button className="btn-primary text-white px-6 py-3 rounded-full font-medium">
                    Download Brochure (PDF)
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-6 py-3 rounded-full border border-gray-200 dark:border-slate-700 font-medium hover:border-[#00B0CA] transition-colors">
                    Contact Opnemen
                  </button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Last Updated */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center text-sm text-[#5a6872]"
        >
          <p>
            Laatst bijgewerkt: {new Date().toLocaleDateString('nl-NL', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} VeenMediq. Alle rechten voorbehouden.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
