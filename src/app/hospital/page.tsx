import Link from "next/link";
import { products, getProductsByAudience } from "@/lib/catalog";
import { ProductCardCompact } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowRight, 
  Building2, 
  FileText, 
  Users, 
  Truck,
  Package,
  CheckCircle2,
  Shield,
  Download,
  Phone
} from "lucide-react";

export default function HospitalPage() {
  const b2bProducts = getProductsByAudience("B2B");

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-slate-100 text-slate-700">B2B Portal</Badge>
            <Badge variant="outline">Ziekenhuizen & Instellingen</Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Voor ziekenhuizen & zorginstellingen
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Procurement-ready productleveringen met volumevoordelen, projectservice 
            en complete documentatie voor inkoopafdelingen.
          </p>
        </header>

        {/* Key Benefits */}
        <section className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Package, title: "Volumeleveringen", desc: "Projectprijzen" },
              { icon: FileText, title: "Datasheets", desc: "Complete docs" },
              { icon: Truck, title: "Montage", desc: "& installatie" },
              { icon: Shield, title: "Compliance", desc: "Procurement-ready" },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="p-4 text-center">
                  <item.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="font-semibold text-sm">{item.title}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                B2B Producten
              </CardTitle>
              <p className="text-muted-foreground">
                Onze productlijn voor professionele zorginstellingen met volumevoordelen.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {b2bProducts.slice(0, 6).map((product) => (
                  <ProductCardCompact key={product.slug} product={product} />
                ))}
              </div>
              <div className="mt-6">
                <Link href="/producten">
                  <Button variant="outline">
                    Bekijk alle producten
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Trust Section */}
        <section className="mb-12">
          <Card className="bg-slate-50">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4">
                Waarom VeenMediq voor uw instelling?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Procurement-ready</h3>
                  <ul className="space-y-2">
                    {[
                      "Complete product datasheets",
                      "Reinigings- en onderhoudsinstructies",
                      "Leveranciersprofiel (KvK, contact)",
                      "Offerte templates beschikbaar",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Service & Levering</h3>
                  <ul className="space-y-2">
                    {[
                      "Volumeleveringen & projectprijzen",
                      "Montage & installatie mogelijk",
                      "Projectmatige oplevering",
                      "Snelle levertijden",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Downloads Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Download className="h-5 w-5 text-primary" />
                Downloads voor inkoop
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Leveranciersprofiel", href: "/downloads/leveranciersprofiel.pdf" },
                  { label: "Productcatalogus", href: "/downloads/productcatalogus.pdf" },
                  { label: "Kwaliteit & Materialen", href: "/downloads/kwaliteit-materialen.pdf" },
                  { label: "Offerte template", href: "/downloads/offerte-template.pdf" },
                ].map((d) => (
                  <a 
                    key={d.label}
                    href={d.href}
                    className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <FileText className="h-5 w-5 text-primary" />
                    <span className="font-medium">{d.label}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Klaar voor een samenwerking?
              </h2>
              <p className="text-slate-300 mb-6 max-w-xl mx-auto">
                Vraag een offerte aan of neem direct contact op met ons team 
                voor een kennismaking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/offerte">
                  <Button size="lg" className="w-full sm:w-auto">
                    Offerte aanvragen
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href="tel:+31000000000">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20">
                    <Phone className="mr-2 h-4 w-4" />
                    Bel ons direct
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
