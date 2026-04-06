import Link from "next/link";
import { supplierDownloads } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowRight, 
  Shield, 
  FileText, 
  Download, 
  CheckCircle2,
  Building2,
  Users,
  Droplets,
  Package
} from "lucide-react";

const downloads = [
  { label: "Leveranciersprofiel", href: "/downloads/leveranciersprofiel.pdf", description: "KvK, contact, levercapaciteit" },
  { label: "Kwaliteit & materialen", href: "/downloads/kwaliteit-materialen.pdf", description: "Overzicht materialen & normen" },
  { label: "Reiniging & onderhoud", href: "/downloads/reiniging-onderhoud.pdf", description: "Algemene instructies" },
  { label: "Offerte template", href: "/downloads/offerte-template.pdf", description: "Voor offerteaanvragen" },
];

export default function KwaliteitCompliancePage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <header className="mb-12">
          <Badge className="mb-4" variant="outline">Kwaliteit & Compliance</Badge>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Kwaliteit & Compliance
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Transparante specificaties, reinigingsinformatie en procurement-ready 
            documentatie voor zorginstellingen, thuiszorg én VeenCare-trajecten.
          </p>
        </header>

        {/* Product & Material Principles */}
        <section className="mb-12">
          <Card>
            <CardContent className="p-6 md:p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Product- en materiaalprincipes
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { 
                    title: "Hygiëne", 
                    desc: "Reinigbare materialen en duidelijke onderhoudsinstructies." 
                  },
                  { 
                    title: "Veiligheid", 
                    desc: "Waar relevant vlamvertragende eigenschappen en zorggeschikte afwerkingen." 
                  },
                  { 
                    title: "Praktisch", 
                    desc: "Focus op comfort, stille materialen (geen \"kraken\") en inzetbaarheid in zorgprocessen." 
                  },
                  { 
                    title: "Traceability", 
                    desc: "Procurement-ready aanpak met productsheets en documentatie." 
                  },
                ].map((item) => (
                  <li key={item.title} className="p-4 rounded-xl bg-slate-50">
                    <div className="font-semibold mb-1">{item.title}</div>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Trust Section */}
        <section className="mb-12">
          <Card className="bg-slate-50">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-xl font-bold mb-2">
                "Trust" zoals een inkoper het wil
              </h2>
              <p className="text-muted-foreground mb-6">
                We onderbouwen keuzes met concrete specificaties (afmeting, materiaal, 
                reiniging, toepassing) en leveren waar mogelijk documentatie zoals 
                datasheets en reinigingsinstructies.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Inzetbaar in professionele zorgomgevingen",
                  "Bulk/instellingsleveringen mogelijk",
                  "Projectservice: montage & oplevering (B2B)",
                  "VeenCare-trajecten: juridisch zorgvuldig & uitvoerbaar",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-3 p-3 rounded-xl bg-white text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Supplier Dossier Downloads */}
        <section className="mb-12" id="downloads">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Supplier dossier (downloads)
              </CardTitle>
              <p className="text-muted-foreground">
                Voor inkoop, gemeenten en partnerorganisaties. 
                (Nu placeholders — vervangen we met echte PDF's.)
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {downloads.map((d) => (
                  <li key={d.label}>
                    <a 
                      href={d.href}
                      className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Download className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-primary group-hover:text-primary/80">
                            {d.label}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {d.description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Category Downloads */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Droplets className="h-5 w-5 text-primary" />
                Per categorie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Product Datasheets</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Concrete specificaties voor elk product: afmetingen, materialen, 
                    eigenschappen en toepassingen.
                  </p>
                  <Link href="/producten">
                    <Button variant="outline" size="sm">
                      Bekijk producten
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </Link>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Reiniging & Onderhoud</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Duidelijke instructies voor hygiëne en onderhoud conform 
                    zorgprotocollen.
                  </p>
                  <a href="/downloads/reiniging-onderhoud.pdf">
                    <Button variant="outline" size="sm">
                      Download protocol
                      <Download className="ml-2 h-3 w-3" />
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* For Organizations */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-5 w-5 text-primary" />
                  <h3 className="font-bold">Voor zorginstellingen</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Volumeleveringen, projectprijzen en complete documentatie 
                  voor inkoopafdelingen.
                </p>
                <Link href="/hospital">
                  <Button variant="outline" size="sm">
                    B2B portal
                    <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-5 w-5 text-primary" />
                  <h3 className="font-bold">Voor gemeenten</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  CareConnect trajecten met duidelijke werkwijze, documentatie 
                  en overdraagbare processen.
                </p>
                <Link href="/veencare">
                  <Button variant="outline" size="sm">
                    Naar CareConnect
                    <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/offerte">
            <Button size="lg">
              Offerte aanvragen
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/veencare">
            <Button size="lg" variant="outline">
              Naar VeenCare
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
