"use client";

import Link from "next/link";
import { 
  Phone, Mail, MapPin, Linkedin, 
  BedDouble, Heart, Package, Building2, 
  FileText, Users, Shield, Wrench, MessageSquare, Award, ExternalLink, Sparkles
} from "lucide-react";

const footerNavigation = {
  products: [
    { name: "Bedhekhoes (Evario)", href: "/product/bedhekhoes-evario", icon: BedDouble },
    { name: "Universele bedhekhoes", href: "/product/bedhekhoes-universeel", icon: BedDouble },
    { name: "LF Transferhoes", href: "/product/lf-transferhoes", icon: Heart },
    { name: "Positioneringskussen", href: "/product/positioneringskussen-wig", icon: Package },
    { name: "TaylorMade Op Maat", href: "/taylormade", icon: Sparkles },
    { name: "Alle producten", href: "/producten", icon: Package },
  ],
  solutions: [
    { name: "Voor Ziekenhuizen", href: "/hospital", icon: Building2 },
    { name: "Voor Thuiszorg", href: "/caregivers", icon: Heart },
    { name: "CareConnect", href: "/veencare", icon: Heart },
    { name: "Zorgpartners", href: "/zorgpartners", icon: Building2 },
  ],
  company: [
    { name: "Trainingen", href: "/trainingen", icon: Wrench },
    { name: "Vacatures", href: "/vacatures", icon: Users },
    { name: "Erkend Leerbedrijf", href: "/erkend-leerbedrijf", icon: Award },
    { name: "Nieuws", href: "/nieuws", icon: MessageSquare },
    { name: "Over AllMedia", href: "/over-allmedia", icon: Building2 },
  ],
};

export function Footer() {
  return (
    <footer className="bg-white pt-12 md:pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-gray-200 pb-10">
          
          {/* Branding */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden">
                <img src="/images/logo.png" alt="VeenMediq" className="w-full h-full object-contain opacity-90" />
              </div>
              <span className="font-bold text-xl tracking-widest uppercase text-[#00B0CA]">VEEN MEDIQ</span>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Innovatie. Zorg. Vooruit. Uw betrouwbare partner in medische zorgproducten.
            </p>
            
            {/* Certifications */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg px-2 py-1">
                <Award className="h-3 w-3 text-[#00B0CA]" />
                <span className="text-xs text-gray-600">ISO 9001</span>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg px-2 py-1">
                <Shield className="h-3 w-3 text-[#00B0CA]" />
                <span className="text-xs text-gray-600">CE</span>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg px-2 py-1">
                <Award className="h-3 w-3 text-[#00B0CA]" />
                <span className="text-xs text-gray-600">SBB Erkend</span>
              </div>
            </div>
          </div>

          {/* Diensten - Accordion on mobile */}
          <details className="group border-b border-gray-200 md:border-none pb-4 md:pb-0" open>
            <summary className="flex justify-between items-center font-bold text-sm tracking-wider uppercase cursor-pointer list-none outline-none text-gray-900">
              Diensten
              <span className="transition group-open:rotate-180 md:hidden">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="text-gray-500 text-sm mt-4 space-y-3 flex flex-col">
              {footerNavigation.products.slice(0, 4).map((item) => (
                <Link key={item.name} href={item.href} className="hover:text-[#00B0CA] transition-colors flex items-center gap-2">
                  <item.icon className="h-3 w-3" />
                  {item.name}
                </Link>
              ))}
              <Link href="/producten" className="font-semibold text-[#00B0CA]">Bekijk alles →</Link>
            </div>
          </details>

          {/* Organisatie - Accordion on mobile */}
          <details className="group border-b border-gray-200 md:border-none pb-4 md:pb-0">
            <summary className="flex justify-between items-center font-bold text-sm tracking-wider uppercase cursor-pointer list-none outline-none text-gray-900">
              Organisatie
              <span className="transition group-open:rotate-180 md:hidden">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="text-gray-500 text-sm mt-4 space-y-3 flex flex-col">
              {footerNavigation.company.map((item) => (
                <Link key={item.name} href={item.href} className="hover:text-[#00B0CA] transition-colors flex items-center gap-2">
                  <item.icon className="h-3 w-3" />
                  {item.name}
                </Link>
              ))}
            </div>
          </details>

          {/* Contact CTA */}
          <div>
            <span className="font-bold text-sm tracking-wider uppercase text-gray-900 mb-4 block">Klaar voor innovatie?</span>
            <div className="space-y-3 mb-4">
              <a href="tel:+31617713066" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#00B0CA]">
                <Phone className="h-4 w-4" /> +31 6 1771 3066
              </a>
              <a href="mailto:info@veenmediq.nl" className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#00B0CA]">
                <Mail className="h-4 w-4" /> info@veenmediq.nl
              </a>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4" /> EGoli 21 D, Amsterdam
              </div>
              <div className="text-xs text-gray-400 mt-2">
                KVK: 86931172
              </div>
            </div>
            <Link href="/contact" className="inline-block w-full text-center px-4 py-3 border border-gray-300 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-[#00B0CA] hover:text-[#00B0CA] transition-colors">
              Neem contact op
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} VEEN MEDIQ. Alle rechten voorbehouden.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-gray-400 hover:text-[#00B0CA] transition-colors">
              Privacy
            </Link>
            <Link href="/voorwaarden" className="text-xs text-gray-400 hover:text-[#00B0CA] transition-colors">
              Voorwaarden
            </Link>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-[#00B0CA] transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* AllMedia Info */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-300">
            VeenMediq is een merk van <Link href="/over-allmedia" className="text-[#00B0CA] hover:underline">AllMedia</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
