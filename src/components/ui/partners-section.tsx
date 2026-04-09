"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Building2, Heart, Shield, Award, Users, Phone, ChevronDown, Handshake } from "lucide-react";

const partners = [
  { name: "Amsterdam UMC", description: "Academic Medical Center", icon: Building2, color: "#00B0CA", phone: "06 1771 3066" },
  { name: "VUmc", description: "VU University Medical Center", icon: Building2, color: "#008b9f", phone: "06 1771 3066" },
  { name: "AMC", description: "Academic Medical Center", icon: Building2, color: "#00B0CA", phone: "06 1771 3066" },
  { name: "VU Amsterdam", description: "Vrije Universiteit", icon: Building2, color: "#008b9f", phone: "06 1771 3066" },
  { name: "RIVM", description: "Rijksinstituut Volksgezondheid", icon: Shield, color: "#00B0CA", phone: "06 1771 3066" },
  { name: "Erkend Leerbedrijf", description: "Stage & Opleidingen", icon: Heart, color: "#008b9f", phone: "06 1771 3066" },
];

const testimonials = [
  { quote: "VeenMediq levert altijd tijdig en met uitstekende kwaliteit.", author: "Inkoopafdeling", company: "Amsterdam UMC" },
  { quote: "De CareConnect divisie heeft ons geholpen bij een complexe mantelzorgsituatie.", author: "Familie Van den Berg", company: "Particulier" },
  { quote: "De product specificaties zijn duidelijk en betrouwbaar.", author: "Kwaliteitsmanager", company: "VUmc" },
];

export function PartnersSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-6 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-[#E8F7FC]/50 to-white rounded-2xl shadow-lg border border-[#B8E6F5] overflow-hidden max-w-4xl mx-auto">
          {/* Header */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-[#E8F7FC]/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00B0CA]/10 flex items-center justify-center">
                <Handshake className="h-6 w-6 text-[#00B0CA]" />
              </div>
              <div className="text-left">
                <h3 className="text-lg md:text-xl font-bold text-[#2F3A40]">Partners & Referenties</h3>
                <p className="text-sm text-[#5a6872]">Samenwerkingen die kwaliteit waarborgen</p>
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
                    {/* Partners Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      {partners.map((partner, index) => (
                        <motion.div
                          key={partner.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="bg-white rounded-xl p-4 text-center shadow-sm border border-[#B8E6F5]"
                        >
                          <div
                            className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3"
                            style={{ backgroundColor: `${partner.color}15` }}
                          >
                            <partner.icon className="h-6 w-6" style={{ color: partner.color }} />
                          </div>
                          <h3 className="font-semibold text-[#2F3A40] text-sm">{partner.name}</h3>
                          <p className="text-xs text-[#5a6872]">{partner.description}</p>
                          <div className="flex items-center justify-center gap-1 mt-2 text-[#00B0CA]">
                            <Phone className="w-3 h-3" />
                            <span className="text-xs font-medium">{partner.phone}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Certifications */}
                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                      <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm border border-[#B8E6F5]">
                        <Shield className="h-4 w-4 text-[#00B0CA]" />
                        <span className="text-xs font-medium text-[#2F3A40]">ISO 9001</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm border border-[#B8E6F5]">
                        <Award className="h-4 w-4 text-[#008b9f]" />
                        <span className="text-xs font-medium text-[#2F3A40]">CE Keurmerk</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm border border-[#B8E6F5]">
                        <Users className="h-4 w-4 text-[#00B0CA]" />
                        <span className="text-xs font-medium text-[#2F3A40]">Erkend Zorgleverancier</span>
                      </div>
                    </div>

                    {/* Testimonials */}
                    <div className="grid md:grid-cols-3 gap-4">
                      {testimonials.map((testimonial, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-white rounded-xl p-4 shadow-sm border border-[#B8E6F5]"
                        >
                          <div className="flex gap-0.5 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-3 h-3 text-[#4CAF50]" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <p className="text-xs text-[#5a6872] mb-2 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00B0CA] to-[#008b9f] flex items-center justify-center text-white font-bold text-xs">
                              {testimonial.author.charAt(0)}
                            </div>
                            <div>
                              <div className="font-medium text-xs text-[#2F3A40]">{testimonial.author}</div>
                              <div className="text-[10px] text-[#5a6872]">{testimonial.company}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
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
