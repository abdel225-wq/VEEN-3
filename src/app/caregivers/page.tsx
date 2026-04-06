import Link from "next/link";
import { products, getProductsByAudience } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowRight, 
  Home, 
  Heart, 
  Users, 
  Phone,
  CheckCircle2,
  Shield,
  MessageCircle
} from "lucide-react";

export default function CaregiversPage() {
  const b2cProducts = getProductsByAudience("B2C");

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Badge className="bg-teal-50 text-teal-700">Voor Thuis</Badge>
            <Badge variant="outline">Thuiszorg & Particulieren</Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Voor thuiszorg & particulieren
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Kwalitatieve zorgproducten voor thuisgebruik, met duidelijke uitleg 
            en persoonlijk advies voor uw situatie.
          </p>
        </header>

        {/* Key Benefits */}
        <section className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Home, title: "Thuiszorg", desc: "Geschikt voor thuis" },
              { icon: Heart, title: "Comfort", desc: "& kwaliteit" },
              { icon: Shield, title: "Hygiëne", desc: "Duidelijke instructies" },
              { icon: MessageCircle, title: "Advies", desc: "Persoonlijk" },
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

        {/* Products Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Onze producten voor thuis</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {b2cProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} />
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
        </section>

        {/* Who is this for? */}
        <section className="mb-12">
          <Card className="bg-slate-50">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-xl font-bold mb-6">Voor wie is dit?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Mantelzorgers",
                    desc: "Producten die helpen bij de zorg voor een naaste.",
                    items: ["Positioneringskussens", "Transferhoezen", "Comfortproducten"],
                  },
                  {
                    title: "Thuiszorgorganisaties",
                    desc: "Kwalitatieve producten voor thuiszorgteams.",
                    items: ["Hygiëneproducten", "Transfermateriaal", "AD-kussens"],
                  },
                  {
                    title: "Particulieren",
                    desc: "Comfort en kwaliteit voor thuisgebruik.",
                    items: ["Hoofdkussens", "Matrasbescherming", "Zitkussens"],
                  },
                ].map((group) => (
                  <div key={group.title} className="bg-white p-4 rounded-xl">
                    <h3 className="font-semibold mb-2">{group.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{group.desc}</p>
                    <ul className="space-y-1">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3 w-3 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CareConnect Teaser */}
        <section className="mb-12">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <Badge className="mb-4 bg-white/10 text-white">VeenCare Divisie</Badge>
                  <h2 className="text-2xl font-bold mb-4">
                    CareConnect: ondersteuning bij complexe zorg
                  </h2>
                  <p className="text-slate-300 mb-6">
                    Voor complexe mantelzorgsituaties, PGB-begeleiding en 
                    internationale familieondersteuning.
                  </p>
                  <Link href="/veencare">
                    <Button className="w-full sm:w-auto">
                      Ontdek CareConnect
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className="hidden md:block text-center">
                  <Users className="h-20 w-20 mx-auto text-white/10" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FAQ / Help Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Veelgestelde vragen</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    q: "Kan ik ook als particulier bestellen?",
                    a: "Ja, veel van onze producten zijn geschikt voor thuisgebruik. Neem contact op voor advies.",
                  },
                  {
                    q: "Hebben jullie ook producten voor specifieke aandoeningen?",
                    a: "We leveren o.a. anti-decubitus producten en positioneringshulpmiddelen. Vraag naar de mogelijkheden.",
                  },
                  {
                    q: "Kan ik advies krijgen over welk product ik nodig heb?",
                    a: "Ja, we helpen graag met persoonlijk advies. Plan een zorggesprek in.",
                  },
                ].map((faq, index) => (
                  <div key={index} className="p-4 rounded-xl bg-slate-50">
                    <h4 className="font-medium mb-1">{faq.q}</h4>
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Persoonlijk advies nodig?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            We helpen u graag bij het vinden van de juiste producten voor 
            uw specifieke situatie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/zorggesprek">
              <Button size="lg" className="w-full sm:w-auto">
                Plan een zorggesprek
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="tel:+31000000000">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Phone className="mr-2 h-4 w-4" />
                Bel ons
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
