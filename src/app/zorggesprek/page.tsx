"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  Users, 
  Phone,
  Mail,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  Building2
} from "lucide-react";

const gesprekTypes = [
  {
    id: "productadvies",
    title: "Productadvies",
    desc: "Advies over de juiste producten voor uw situatie",
    icon: MessageCircle,
  },
  {
    id: "careconnect",
    title: "CareConnect",
    desc: "Intakegesprek voor zorgcoördinatie of PGB-begeleiding",
    icon: HeartHandshake,
  },
  {
    id: "b2b",
    title: "B2B / Instelling",
    desc: "Kennismaking voor zorginstellingen en organisaties",
    icon: Building2,
  },
];

const timeSlots = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
];

export default function ZorggesprekPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
                Aanvraag ontvangen!
              </h1>
              <p className="text-muted-foreground mb-6">
                Bedankt voor uw aanvraag. We nemen binnen 24 uur contact met u op 
                om een geschikt moment voor het gesprek te plannen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/producten">
                  <Button>
                    Bekijk producten
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/veencare">
                  <Button variant="outline">
                    Meer over CareConnect
                  </Button>
                </Link>
              </div>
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
          <Badge className="mb-4" variant="outline">Zorggesprek</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Plan een zorggesprek
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Persoonlijk advies, een intakegesprek voor CareConnect, of een kennismaking 
            voor uw organisatie. We helpen u graag verder.
          </p>
        </header>

        {/* Gesprek Types */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4">Wat voor gesprek zoekt u?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gesprekTypes.map((type) => (
              <Card
                key={type.id}
                className={`cursor-pointer transition-all ${
                  selectedType === type.id
                    ? "ring-2 ring-primary border-primary"
                    : "hover:shadow-md"
                }`}
                onClick={() => setSelectedType(type.id)}
              >
                <CardContent className="p-6 text-center">
                  <type.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">{type.title}</h3>
                  <p className="text-sm text-muted-foreground">{type.desc}</p>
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
              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Naam *</Label>
                  <Input id="name" placeholder="Uw volledige naam" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefoonnummer *</Label>
                  <Input id="phone" type="tel" placeholder="+31 6 12345678" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input id="email" type="email" placeholder="uw@email.nl" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organisatie (optioneel)</Label>
                  <Input id="organization" placeholder="Naam organisatie" />
                </div>
              </div>

              {/* Voorkeursdatum */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Voorkeursdatum</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Voorkeurstijd</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecteer een tijdslot..." />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Type hidden field */}
              <input type="hidden" name="type" value={selectedType || ""} />

              {/* Additional Info */}
              <div className="space-y-2">
                <Label htmlFor="message">Waar kunnen we u mee helpen?</Label>
                <Textarea
                  id="message"
                  placeholder="Beschrijf kort uw situatie of vraag..."
                  rows={4}
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="flex-1" 
                  disabled={isSubmitting || !selectedType}
                >
                  {isSubmitting ? "Versturen..." : "Gesprek aanvragen"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Link href="/producten">
                  <Button type="button" variant="outline" size="lg">
                    Terug
                  </Button>
                </Link>
              </div>

              {!selectedType && (
                <p className="text-sm text-muted-foreground text-center">
                  Selecteer eerst het type gesprek hierboven.
                </p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Info Section */}
        <section className="mt-12">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Hoe werkt het?</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">1.</span>
                    <span>Vul het formulier in en selecteer het type gesprek</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">2.</span>
                    <span>We nemen binnen 24 uur contact op</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">3.</span>
                    <span>Samen plannen we een geschikt moment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">4.</span>
                    <span>We voeren het gesprek (telefonisch of video)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Voor wie?</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Particulieren met zorgvragen</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Mantelzorgers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Thuiszorgorganisaties</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Zorginstellingen (B2B)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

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
