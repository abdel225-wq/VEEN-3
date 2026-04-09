"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, ChevronDown, Users, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const team = [
  { name: "Dr. Sarah van der Berg", role: "Medisch Directeur", bio: "20+ jaar ervaring in ziekenhuismanagement.", location: "Amsterdam", expertise: ["Kwaliteitsmanagement", "Compliance"] },
  { name: "Mark Jansen", role: "CEO & Oprichter", bio: "Oprichter van VeenMediq met een passie voor zorg.", location: "Utrecht", expertise: ["Strategie", "Innovatie"] },
  { name: "Lisa de Vries", role: "Head of Product", bio: "Leidt het productteam met focus op ergonomie.", location: "Rotterdam", expertise: ["Product Design", "Ergonomie"] },
  { name: "Peter Bakker", role: "Sales Director B2B", bio: "Expert in procurement voor zorginstellingen.", location: "Amsterdam", expertise: ["B2B Sales", "Procurement"] },
  { name: "Anna Visser", role: "CareConnect Manager", bio: "Leidt de VeenCare divisie.", location: "Den Haag", expertise: ["Mantelzorg", "PGB"] },
  { name: "Thomas de Boer", role: "Operations Manager", bio: "Zorgt voor soepele logistiek.", location: "Eindhoven", expertise: ["Logistiek", "Supply Chain"] },
];

export function TeamSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-6 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg border border-[#B8E6F5] overflow-hidden max-w-4xl mx-auto">
          {/* Header */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-[#E8F7FC]/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-[#00B0CA]" />
              </div>
              <div className="text-left">
                <h3 className="text-lg md:text-xl font-bold text-[#2F3A40]">Ons Team</h3>
                <p className="text-sm text-[#5a6872]">Maak kennis met VeenMediq</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 ml-4"
            >
              <ChevronDown className="h-5 w-5 text-[#00B0CA]" />
            </motion.div>
          </button>

          {/* Content */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0 border-t border-[#B8E6F5]/50">
                  <div className="pt-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {team.map((member, index) => (
                        <motion.div
                          key={member.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="bg-[#E8F7FC]/50 rounded-xl p-4 text-center"
                        >
                          <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-[#00B0CA] to-[#008b9f] flex items-center justify-center text-white font-bold text-lg mb-3">
                            {member.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <h3 className="font-bold text-[#2F3A40] text-sm">{member.name}</h3>
                          <p className="text-[#00B0CA] font-medium text-xs mb-2">{member.role}</p>
                          <p className="text-xs text-[#5a6872] mb-2">{member.bio}</p>
                          <div className="flex flex-wrap justify-center gap-1 mb-2">
                            {member.expertise.map((skill) => (
                              <span key={skill} className="text-[10px] px-2 py-0.5 rounded-full bg-white text-[#5a6872]">
                                {skill}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-center gap-1 text-xs text-[#5a6872]">
                            <MapPin className="h-3 w-3" /> {member.location}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Jobs CTA */}
                    <div className="mt-6 text-center bg-[#E8F7FC]/30 rounded-xl p-4">
                      <h4 className="font-bold text-[#2F3A40] text-sm mb-2">Werken bij VeenMediq?</h4>
                      <p className="text-xs text-[#5a6872] mb-3">We zijn altijd op zoek naar gepassioneerde mensen</p>
                      <Button className="btn-turquoise text-white text-xs py-2">Bekijk vacatures</Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
