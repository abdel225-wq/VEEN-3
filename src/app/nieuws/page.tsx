import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Calendar, ArrowRight, Clock, User, 
  Tag, ChevronRight, Newspaper, Building2,
  Heart, Sparkles, ExternalLink
} from "lucide-react";

export const metadata: Metadata = {
  title: "Nieuws & Updates | VeenMediq",
  description: "Blijf op de hoogte van het laatste nieuws over VeenMediq, AllMedia en ontwikkelingen in de zorgsector.",
  keywords: "VeenMediq nieuws, zorg nieuws, AllMedia updates, zorgsector ontwikkelingen",
};

const newsItems = [
  {
    id: 1,
    title: "VeenMediq start Erkend Leerbedrijf",
    excerpt: "VeenMediq is officieel erkend als leerbedrijf door SBB. Studenten kunnen nu stage lopen bij onze organisatie voor zorg, techniek en commercie.",
    date: "15 januari 2025",
    author: "VeenMediq Team",
    category: "Organisatie",
    readTime: "3 min",
    featured: true,
    link: "/erkend-leerbedrijf",
  },
  {
    id: 2,
    title: "Nieuwe trainingen voor mantelzorgers gelanceerd",
    excerpt: "Ons nieuwe trainingsprogramma helpt mantelzorgers om beter voor zichzelf te zorgen terwijl ze voor anderen zorgen.",
    date: "10 januari 2025",
    author: "CareConnect Team",
    category: "Trainingen",
    readTime: "4 min",
    featured: true,
    link: "/trainingen",
  },
  {
    id: 3,
    title: "AllMedia herleeft in 2025",
    excerpt: "Na een periode van voorbereiding maakt AllMedia zich op voor herstart als zelfstandig mediabureau. Lees meer over deze ontwikkeling en onze toekomstplannen.",
    date: "5 januari 2025",
    author: "AllMedia",
    category: "AllMedia",
    readTime: "5 min",
    featured: true,
    link: "/over-allmedia",
    isExternal: false,
  },
  {
    id: 4,
    title: "TaylorMade: Op maat gemaakte zorgproducten",
    excerpt: "Ontdek hoe VeenMediq zich onderscheidt met op maat gemaakte zorgproducten voor elke unieke zorgsituatie.",
    date: "28 december 2024",
    author: "Product Team",
    category: "Producten",
    readTime: "3 min",
    featured: false,
    link: "/taylormade",
  },
  {
    id: 5,
    title: "Partnerschap met academisch ziekenhuis bevestigd",
    excerpt: "VeenMediq gaat samenwerken met Amsterdam UMC voor levering van zorgproducten en stageplaatsen.",
    date: "20 december 2024",
    author: "VeenMediq Team",
    category: "Partners",
    readTime: "3 min",
    featured: false,
    link: "/zorgpartners",
  },
  {
    id: 6,
    title: "Vacature: Zorgadviseur B2B",
    excerpt: "Wij zoeken een enthousiaste zorgadviseur voor onze B2B-activiteiten. Bekijk de vacature.",
    date: "15 december 2024",
    author: "HR Team",
    category: "Vacatures",
    readTime: "2 min",
    featured: false,
    link: "/vacatures",
  },
];

const categories = [
  { name: "Alle", count: 6 },
  { name: "Organisatie", count: 1 },
  { name: "Producten", count: 1 },
  { name: "Trainingen", count: 1 },
  { name: "AllMedia", count: 1 },
  { name: "Partners", count: 1 },
];

export default function NieuwsPage() {
  const featuredNews = newsItems.filter(item => item.featured);
  const otherNews = newsItems.filter(item => !item.featured);

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <Badge className="bg-[#0F4C81]/10 text-[#0F4C81] dark:bg-[#0F4C81]/20 dark:text-[#60a5fa] mb-4">
            <Newspaper className="h-4 w-4 mr-2" />
            Nieuws & Updates
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F3A40] dark:text-white mb-6">
            Het laatste <span className="hero-gradient-text">nieuws</span>
          </h1>
          <p className="text-lg text-[#5a6872] dark:text-slate-300 max-w-3xl mx-auto">
            Blijf op de hoogte van ontwikkelingen bij VeenMediq, AllMedia en in de zorgsector.
          </p>
        </header>

        {/* AllMedia Featured Banner */}
        <section className="mb-16">
          <Link href="/over-allmedia">
            <Card className="border-0 bg-gradient-to-r from-[#0F4C81] via-[#00A7A5] to-[#6BC17E] overflow-hidden cursor-pointer group">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <Badge className="bg-white/20 text-white border-white/30 mb-2">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Uitgelicht
                    </Badge>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      AllMedia herleeft in 2025
                    </h3>
                    <p className="text-white/90 text-sm md:text-base">
                      VeenMediq is een merk van AllMedia. Lees het verhaal over hoe VeenMediq 
                      zijn eigen leven is gaan leiden en de toekomstplannen van AllMedia.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <ArrowRight className="h-6 w-6 text-white group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </section>

        {/* Featured News */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-[#2F3A40] dark:text-white mb-6 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#00A7A5]" />
            Uitgelicht
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredNews.map((item) => (
              <Link key={item.id} href={item.link}>
                <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-lg transition-shadow group cursor-pointer h-full">
                  <CardContent className="p-6">
                    <Badge 
                      variant="outline" 
                      className={`mb-3 text-xs ${
                        item.category === 'AllMedia' 
                          ? 'bg-[#00A7A5]/10 text-[#00A7A5] border-[#00A7A5]/30' 
                          : 'dark:border-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Tag className="h-3 w-3 mr-1" />
                      {item.category}
                    </Badge>
                    <h3 className="font-semibold text-[#2F3A40] dark:text-white mb-2 group-hover:text-[#00A7A5] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5a6872] dark:text-slate-300 mb-4 line-clamp-3">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-[#5a6872] dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {item.readTime}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* News List */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-[#2F3A40] dark:text-white mb-6">
              Alle berichten
            </h2>
            <div className="space-y-4">
              {newsItems.map((item) => (
                <Link key={item.id} href={item.link}>
                  <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 hover:shadow-md transition-shadow group cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                item.category === 'AllMedia' 
                                  ? 'bg-[#00A7A5]/10 text-[#00A7A5] border-[#00A7A5]/30' 
                                  : 'dark:border-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {item.category}
                            </Badge>
                            <span className="text-xs text-[#5a6872] dark:text-slate-400">{item.date}</span>
                          </div>
                          <h3 className="font-semibold text-[#2F3A40] dark:text-white group-hover:text-[#00A7A5] transition-colors mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#5a6872] dark:text-slate-300 line-clamp-2">
                            {item.excerpt}
                          </p>
                          <div className="flex items-center gap-4 mt-3 text-xs text-[#5a6872] dark:text-slate-400">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {item.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {item.readTime}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-[#5a6872] dark:text-slate-400 group-hover:text-[#00A7A5] transition-colors flex-shrink-0" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 mb-6">
              <CardContent className="p-4">
                <h3 className="font-semibold text-[#2F3A40] dark:text-white mb-4">Categorieën</h3>
                <ul className="space-y-2">
                  {categories.map((cat, index) => (
                    <li key={index}>
                      <button className="w-full flex items-center justify-between text-sm text-[#5a6872] dark:text-slate-300 hover:text-[#0F4C81] dark:hover:text-[#60a5fa] transition-colors">
                        <span>{cat.name}</span>
                        <Badge variant="secondary" className="text-xs dark:bg-slate-700">{cat.count}</Badge>
                      </button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* AllMedia Info */}
            <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 bg-gradient-to-br from-[#0F4C81]/5 to-transparent dark:from-[#0F4C81]/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="h-5 w-5 text-[#0F4C81] dark:text-[#60a5fa]" />
                  <h3 className="font-semibold text-[#2F3A40] dark:text-white">Over AllMedia</h3>
                </div>
                <p className="text-sm text-[#5a6872] dark:text-slate-300 mb-4">
                  VeenMediq is een merk van AllMedia. Lees meer over onze geschiedenis en toekomstplannen.
                </p>
                <Link href="/over-allmedia">
                  <Button variant="outline" size="sm" className="w-full dark:border-slate-600 dark:text-slate-200">
                    Lees het verhaal
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 mt-6">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="h-5 w-5 text-[#00A7A5]" />
                  <h3 className="font-semibold text-[#2F3A40] dark:text-white">Nieuwsbrief</h3>
                </div>
                <p className="text-sm text-[#5a6872] dark:text-slate-300 mb-4">
                  Ontvang updates direct in je inbox.
                </p>
                <Button className="w-full btn-primary text-white" size="sm">
                  Aanmelden
                </Button>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="border-[#E6EEF3] dark:border-slate-700 dark:bg-slate-800 mt-6">
              <CardContent className="p-4">
                <h3 className="font-semibold text-[#2F3A40] dark:text-white mb-4">Snelle Links</h3>
                <div className="space-y-2">
                  <Link href="/taylormade" className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300 hover:text-[#00A7A5] transition-colors">
                    <Tag className="h-3 w-3" />
                    TaylorMade Producten
                  </Link>
                  <Link href="/erkend-leerbedrijf" className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300 hover:text-[#00A7A5] transition-colors">
                    <Tag className="h-3 w-3" />
                    Erkend Leerbedrijf
                  </Link>
                  <Link href="/trainingen" className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300 hover:text-[#00A7A5] transition-colors">
                    <Tag className="h-3 w-3" />
                    Trainingen
                  </Link>
                  <Link href="/vacatures" className="flex items-center gap-2 text-sm text-[#5a6872] dark:text-slate-300 hover:text-[#00A7A5] transition-colors">
                    <Tag className="h-3 w-3" />
                    Vacatures
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
