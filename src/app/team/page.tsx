"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Users,
  Award,
  Heart,
  Target,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

// Team leden
const teamMembers = [
  {
    name: "Jan Veenstra",
    role: "Oprichter & Directeur",
    department: "Management",
    bio: "Met meer dan 20 jaar ervaring in de zorgsector leidt Jan VeenMediq met visie en passie voor innovatie.",
    expertise: ["Strategie", "Business Development", "Zorginnovatie"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "jan@veenmediq.nl",
  },
  {
    name: "Maria de Boer",
    role: "Hoofd Operations",
    department: "Operations",
    bio: "Maria zorgt voor de dagelijkse running van alle processen en leidt het operationele team met precisie.",
    expertise: ["Logistiek", "Supply Chain", "Procesoptimalisatie"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "maria@veenmediq.nl",
  },
  {
    name: "Peter Jansen",
    role: "Hoofd Productontwikkeling",
    department: "R&D",
    bio: "Peter drijft innovatie aan en ontwikkelt nieuwe zorgproducten die impact maken in de sector.",
    expertise: ["Product Design", "R&D", "Prototyping"],
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "peter@veenmediq.nl",
  },
  {
    name: "Sophie Bakker",
    role: "CareConnect Manager",
    department: "CareConnect",
    bio: "Sophie coördineert de CareConnect diensten en zorgt voor optimale zorgcoördinatie voor onze cliënten.",
    expertise: ["Zorgcoördinatie", "Case Management", "Klantrelaties"],
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "sophie@veenmediq.nl",
  },
  {
    name: "Thomas van Dijk",
    role: "Sales Manager B2B",
    department: "Sales",
    bio: "Thomas onderhoudt relaties met zorginstellingen en adviseert over de beste zorgoplossingen.",
    expertise: ["B2B Sales", "Account Management", "Zorginstellingen"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "thomas@veenmediq.nl",
  },
  {
    name: "Lisa Vermeer",
    role: "Training & Development",
    department: "Trainingen",
    bio: "Lisa ontwikkelt en geeft trainingen aan zorgprofessionals over het gebruik van onze producten.",
    expertise: ["Training", "E-learning", "Zorgeducatie"],
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "lisa@veenmediq.nl",
  },
  {
    name: "Mark de Groot",
    role: "Praktijkopleider",
    department: "HR & Stages",
    bio: "Mark begeleidt stagiairs en zorgt voor een leerzame en veilige stage-ervaring.",
    expertise: ["Begeleiding", "SBB Erkend", "Opleidingen"],
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "mark@veenmediq.nl",
  },
  {
    name: "Anna Peters",
    role: "Marketing & Communicatie",
    department: "Marketing",
    bio: "Anna zorgt voor onze merkuitstraling en communicatie naar zowel B2B als particuliere klanten.",
    expertise: ["Digital Marketing", "Content", "Branding"],
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    email: "anna@veenmediq.nl",
  },
];

// Afdelingen
const departments = [
  { name: "Management", count: 1, icon: Target, color: "#00B0CA" },
  { name: "Operations", count: 1, icon: Heart, color: "#008b9f" },
  { name: "R&D", count: 1, icon: Lightbulb, color: "#00B0CA" },
  { name: "CareConnect", count: 1, icon: Heart, color: "#008b9f" },
  { name: "Sales", count: 1, icon: Target, color: "#00B0CA" },
  { name: "Trainingen", count: 1, icon: Award, color: "#008b9f" },
  { name: "HR & Stages", count: 1, icon: Users, color: "#00B0CA" },
  { name: "Marketing", count: 1, icon: Lightbulb, color: "#008b9f" },
];

// Team statistieken
const teamStats = [
  { label: "Teamleden", value: "15+", icon: Users },
  { label: "Jaar ervaring", value: "50+", icon: Award },
  { label: "Specialismen", value: "8", icon: Target },
  { label: "Tevredenheid", value: "9.4", icon: Heart },
];

export default function TeamPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="bg-[#00B0CA]/10 text-[#00B0CA] mb-4">
              <Users className="h-4 w-4 mr-2" />
              Ons Team
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#2F3A40] mb-6"
          >
            Ontdek het <span className="text-[#00B0CA]">VeenMediq Team</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#5a6872] max-w-3xl mx-auto"
          >
            Een gepassioneerd team van professionals met decennia aan ervaring in de zorgsector.
            Samen werken wij aan innovatie en betere zorgoplossingen.
          </motion.p>
        </header>

        {/* Stats */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {teamStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-[#E6EEF3] text-center">
                  <CardContent className="p-6">
                    <stat.icon className="h-8 w-8 mx-auto mb-2 text-[#00B0CA]" />
                    <p className="text-3xl font-bold text-[#00B0CA]">{stat.value}</p>
                    <p className="text-sm text-[#5a6872]">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team Grid */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-8 text-center">
            Onze Professionals
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-[#E6EEF3] overflow-hidden group hover:shadow-xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Department Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-[#00B0CA] text-white text-xs">
                        {member.department}
                      </Badge>
                    </div>

                    {/* Social Links Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href={member.linkedin}
                        className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-[#00B0CA] hover:text-white transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-[#00B0CA] hover:text-white transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-[#2F3A40]">{member.name}</h3>
                    <p className="text-[#00B0CA] font-medium text-sm mb-3">{member.role}</p>
                    <p className="text-sm text-[#5a6872] mb-4 line-clamp-2">{member.bio}</p>
                    
                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-1">
                      {member.expertise.slice(0, 2).map((skill, i) => (
                        <Badge key={i} variant="outline" className="text-xs border-[#00B0CA]/30 text-[#00B0CA]">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Departments */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-8 text-center">
            Onze Afdelingen
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-[#E6EEF3] text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div
                      className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${dept.color}15` }}
                    >
                      <dept.icon className="h-6 w-6" style={{ color: dept.color }} />
                    </div>
                    <h3 className="font-semibold text-[#2F3A40]">{dept.name}</h3>
                    <p className="text-sm text-[#5a6872]">{dept.count} collega{dept.count > 1 ? "'s" : ""}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Join Team CTA */}
        <section className="mb-16">
          <Card className="border-[#E6EEF3] bg-gradient-to-br from-[#00B0CA]/5 to-transparent overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#2F3A40] mb-4">
                    Werken bij VeenMediq?
                  </h2>
                  <p className="text-[#5a6872] mb-6">
                    Wij zijn altijd op zoek naar gepassioneerde professionals die ons team willen versterken.
                    Bekijk onze vacatures of neem contact op.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href="/vacatures">
                      <Button className="btn-primary text-white">
                        Bekijk vacatures
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/erkend-leerbedrijf">
                      <Button variant="outline">
                        Stage lopen
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <Heart className="h-6 w-6 text-[#00B0CA] mb-2" />
                    <h4 className="font-semibold text-[#2F3A40]">Passie voor Zorg</h4>
                    <p className="text-xs text-[#5a6872]">Impact maken in de sector</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <Target className="h-6 w-6 text-[#00B0CA] mb-2" />
                    <h4 className="font-semibold text-[#2F3A40]">Innovatie</h4>
                    <p className="text-xs text-[#5a6872]">Werken aan de toekomst</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <Users className="h-6 w-6 text-[#00B0CA] mb-2" />
                    <h4 className="font-semibold text-[#2F3A40]">Teamspirit</h4>
                    <p className="text-xs text-[#5a6872]">Collegiale sfeer</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <Award className="h-6 w-6 text-[#00B0CA] mb-2" />
                    <h4 className="font-semibold text-[#2F3A40]">Groei</h4>
                    <p className="text-xs text-[#5a6872]">Ontwikkelingsmogelijkheden</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact */}
        <section className="text-center">
          <h2 className="text-xl font-bold text-[#2F3A40] mb-4">
            Vragen over ons team?
          </h2>
          <p className="text-[#5a6872] mb-6">
            Neem contact op met onze HR-afdeling
          </p>
          <div className="flex flex-wrap gap-6 justify-center">
            <a href="mailto:werken@veenmediq.nl" className="flex items-center gap-2 text-[#00B0CA] hover:underline">
              <Mail className="h-4 w-4" />
              werken@veenmediq.nl
            </a>
            <a href="tel:+31201234567" className="flex items-center gap-2 text-[#00B0CA] hover:underline">
              <Phone className="h-4 w-4" />
              +31 (0)20 123 4567
            </a>
            <span className="flex items-center gap-2 text-[#5a6872]">
              <MapPin className="h-4 w-4" />
              Diemen, Nederland
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
