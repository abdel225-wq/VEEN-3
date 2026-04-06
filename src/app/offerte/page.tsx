"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ArrowRight, 
  FileText, 
  Building2, 
  Home, 
  CheckCircle2,
  Clock,
  Users,
  Phone,
  Mail
} from "lucide-react";

const productOptions = [
  { id: "bedhekhoes-evario", label: "Bedhekhoes (Evario)" },
  { id: "bedhekhoes-universeel", label: "Universele bedhekhoes" },
  { id: "lf-transferhoes", label: "LF Transferhoes" },
  { id: "positioneringskussen-wig", label: "Positioneringskussen (wig)" },
  { id: "zitkussen-ad-anti-decubitus", label: "AD zitkussen (anti-decubitus)" },
  { id: "hoofdkussen-afwasbaar-60x70", label: "Afwasbaar hoofdkussen 60×70" },
  { id: "matrasbeschermer-waterdicht", label: "Matrasbeschermer (waterdicht)" },
  { id: "ad-matrassenkast-opslag", label: "AD-matrassenkast / opslagoplossing" },
  { id: "anders", label: "Anders / specifieke vraag" },
];

export default function OffertePage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleProductToggle = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="text-center">
            <CardContent className="p-8 md:p-12">
              <div className="inline-flex p-4 rounded-full bg-green-50 mb-6">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold mb-4">
                Offerteaanvraag ontvangen!
              </h1>
              <p className="text-muted-foreground mb-6">
                Bedankt voor uw aanvraag. We nemen binnen 1-2 werkdagen contact 
                met u op met een passende offerte.
              </p>
              <Link href="/producten">
                <Button>
                  Bekijk meer producten
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <Badge className="mb-4" variant="outline">Offerte aanvragen</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Vraag een offerte aan
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vul het formulier in en ontvang binnen 1-2 werkdagen een passende offerte. 
            Voor B2B en particulieren.
          </p>
        </header>

        {/* Benefits */}
        <section className="mb-12">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { icon: Clock, title: "1-2 werkdagen", desc: "Reactietijd" },
              { icon: FileText, title: "Duidelijke offerte", desc: "Geen verrassingen" },
              { icon: Users, title: "Persoonlijk", desc: "Advies op maat" },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="p-4">
                  <item.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                  <div className="font-semibold text-sm">{item.title}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Uw gegevens</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Organization / Private */}
              <div className="space-y-3">
                <Label>Ik ben een:</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 p-4 rounded-xl border cursor-pointer hover:bg-slate-50 flex-1">
                    <input type="radio" name="type" value="organization" className="text-primary" />
                    <Building2 className="h-4 w-4" />
                    <span className="text-sm">Organisatie / Instelling</span>
                  </label>
                  <label className="flex items-center gap-2 p-4 rounded-xl border cursor-pointer hover:bg-slate-50 flex-1">
                    <input type="radio" name="type" value="private" className="text-primary" />
                    <Home className="h-4 w-4" />
                    <span className="text-sm">Particulier</span>
                  </label>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Naam *</Label>
                  <Input id="name" placeholder="Uw volledige naam" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organisatie (optioneel)</Label>
                  <Input id="organization" placeholder="Naam organisatie" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input id="email" type="email" placeholder="uw@email.nl" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefoonnummer *</Label>
                  <Input id="phone" type="tel" placeholder="+31 6 12345678" required />
                </div>
              </div>

              {/* Product Selection */}
              <div className="space-y-3">
                <Label>Welke producten interesseren u? *</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {productOptions.map((product) => (
                    <label
                      key={product.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        selectedProducts.includes(product.id)
                          ? "bg-primary/5 border-primary/30"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <Checkbox
                        checked={selectedProducts.includes(product.id)}
                        onCheckedChange={() => handleProductToggle(product.id)}
                      />
                      <span className="text-sm">{product.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Quantity / Volume */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Gewenst aantal / volume</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecteer..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5 stuks</SelectItem>
                      <SelectItem value="6-20">6-20 stuks</SelectItem>
                      <SelectItem value="21-50">21-50 stuks</SelectItem>
                      <SelectItem value="50+">50+ stuks (volume)</SelectItem>
                      <SelectItem value="project">Projectmatig</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="delivery">Gewenste levering</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecteer..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asap">Zo snel mogelijk</SelectItem>
                      <SelectItem value="1-2-weken">1-2 weken</SelectItem>
                      <SelectItem value="flexible">Flexibel</SelectItem>
                      <SelectItem value="planned">Geplande datum (zie opmerking)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-2">
                <Label htmlFor="message">Aanvullende informatie</Label>
                <Textarea
                  id="message"
                  placeholder="Beschrijf uw situatie, specifieke wensen of vragen..."
                  rows={4}
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button type="submit" size="lg" className="flex-1" disabled={isSubmitting}>
                  {isSubmitting ? "Versturen..." : "Offerte aanvragen"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Link href="/producten">
                  <Button type="button" variant="outline" size="lg">
                    Terug naar producten
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Contact Alternative */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            Liever direct contact?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+31000000000" className="flex items-center gap-2 text-primary hover:text-primary/80">
              <Phone className="h-4 w-4" />
              <span>+31 (0)00 000 00 00</span>
            </a>
            <a href="mailto:info@veenmediq.nl" className="flex items-center gap-2 text-primary hover:text-primary/80">
              <Mail className="h-4 w-4" />
              <span>info@veenmediq.nl</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
