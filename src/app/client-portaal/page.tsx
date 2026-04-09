"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Phone, Mail, FileText, Download, Clock, 
  CheckCircle2, Circle, Calendar, User, 
  ChevronRight, ExternalLink, Bell, Settings,
  Home, LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Checklist item type
interface ChecklistItem {
  id: string;
  label: string;
  phase: string;
  completed: boolean;
  date?: string;
}

// Default checklist items
const defaultChecklist: ChecklistItem[] = [
  // Fase 1: Voorfase
  { id: "intake", label: "Intakegesprek", phase: "1. Voorfase", completed: true, date: "1 mrt 2026" },
  { id: "huisbezoek", label: "Ergotherapeutisch huisbezoek", phase: "1. Voorfase", completed: true, date: "5 mrt 2026" },
  { id: "analyse", label: "Functionele analyse", phase: "1. Voorfase", completed: true, date: "8 mrt 2026" },
  // Fase 2: Adviesfase
  { id: "adviesrapport", label: "Adviesrapport opgesteld", phase: "2. Adviesfase", completed: true, date: "15 mrt 2026" },
  { id: "pve", label: "Programma van eisen", phase: "2. Adviesfase", completed: true, date: "18 mrt 2026" },
  { id: "offerte", label: "Offerte uitgebracht", phase: "2. Adviesfase", completed: true, date: "20 mrt 2026" },
  // Fase 3: Aanvraagfase
  { id: "wmo_melding", label: "Wmo-melding ingediend", phase: "3. Aanvraagfase", completed: true, date: "22 mrt 2026" },
  { id: "keukentafel", label: "Keukentafelgesprek", phase: "3. Aanvraagfase", completed: false },
  { id: "besluit", label: "Besluit ontvangen", phase: "3. Aanvraagfase", completed: false },
  { id: "pgb_keuze", label: "PGB of ZIN gekozen", phase: "3. Aanvraagfase", completed: false },
  // Fase 4: Uitvoering
  { id: "planning", label: "Planning & coördinatie", phase: "4. Uitvoering", completed: false },
  { id: "levering", label: "Levering materialen", phase: "4. Uitvoering", completed: false },
  { id: "montage", label: "Montage & installatie", phase: "4. Uitvoering", completed: false },
  { id: "oplevering", label: "Oplevering & instructie", phase: "4. Uitvoering", completed: false },
  // Fase 5: Evaluatie
  { id: "evaluatie", label: "Evaluatiegesprek", phase: "5. Evaluatie", completed: false },
  { id: "nazorg", label: "Nazorg & garantie", phase: "5. Evaluatie", completed: false },
];

// Documents list
const documents = [
  { name: "Adviesrapport.pdf", date: "15 mrt 2026", type: "pdf" },
  { name: "Offerte_VM-2026-00123.pdf", date: "20 mrt 2026", type: "pdf" },
  { name: "Programma_van_Eisen.pdf", date: "18 mrt 2026", type: "pdf" },
];

// Activity timeline
const activities = [
  { text: "Wmo-melding ingediend", date: "22 mrt 2026, 10:32", color: "#6BC17E" },
  { text: "Offerte verzonden", date: "20 mrt 2026, 15:45", color: "#6BC17E" },
  { text: "Huisbezoek ergotherapeut", date: "5 mrt 2026, 14:00", color: "#00A7A5" },
  { text: "Intakegesprek", date: "1 mrt 2026, 10:00", color: "#0F4C81" },
];

export default function ClientPortaalPage() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(defaultChecklist);
  
  // Calculate progress
  const completedItems = checklist.filter(item => item.completed).length;
  const totalItems = checklist.length;
  const progress = Math.round((completedItems / totalItems) * 100);

  // Get current phase
  const getCurrentPhase = () => {
    const phases = [...new Set(checklist.map(item => item.phase))];
    for (const phase of phases) {
      const phaseItems = checklist.filter(item => item.phase === phase);
      const completedInPhase = phaseItems.filter(item => item.completed).length;
      if (completedInPhase < phaseItems.length) {
        return phase;
      }
    }
    return "Voltooid";
  };

  // Toggle checklist item
  const toggleItem = (id: string) => {
    setChecklist(prev => 
      prev.map(item => 
        item.id === id 
          ? { ...item, completed: !item.completed, date: !item.completed ? new Date().toLocaleDateString('nl-NL') : undefined }
          : item
      )
    );
  };

  // Get phase color
  const getPhaseColor = (phase: string) => {
    if (phase.includes("1")) return "#0F4C81";
    if (phase.includes("2")) return "#0F4C81";
    if (phase.includes("3")) return "#00A7A5";
    if (phase.includes("4")) return "#6BC17E";
    if (phase.includes("5")) return "#6BC17E";
    return "#5a6872";
  };

  // Get phase status
  const getPhaseStatus = (phase: string) => {
    const phaseItems = checklist.filter(item => item.phase === phase);
    const completedInPhase = phaseItems.filter(item => item.completed).length;
    if (completedInPhase === phaseItems.length) return "completed";
    if (completedInPhase > 0) return "active";
    return "pending";
  };

  return (
    <main className="min-h-screen bg-[#F7FAFC]">
      {/* Portal Header */}
      <header className="bg-gradient-to-r from-[#0F4C81] to-[#00A7A5] text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                <span className="font-semibold">VeenMediq</span>
              </Link>
              <span className="text-white/40">|</span>
              <h1 className="text-lg font-semibold">Client Portaal</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#6BC17E] rounded-full"></span>
              </button>
              <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/10 rounded-lg">
                <User className="w-5 h-5" />
                <span className="text-sm">Jan de Vries</span>
              </div>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Portal Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div 
            className="bg-white rounded-2xl p-5 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-sm text-[#5a6872] mb-1">Traject Status</div>
            <div className="text-xl font-bold text-[#00A7A5]">In Behandeling</div>
          </motion.div>
          <motion.div 
            className="bg-white rounded-2xl p-5 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-sm text-[#5a6872] mb-1">Voortgang</div>
            <div className="text-xl font-bold text-[#6BC17E]">{completedItems} / {totalItems} stappen</div>
          </motion.div>
          <motion.div 
            className="bg-white rounded-2xl p-5 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-sm text-[#5a6872] mb-1">Huidige Fase</div>
            <div className="text-xl font-bold text-[#0F4C81]">{getCurrentPhase()}</div>
          </motion.div>
          <motion.div 
            className="bg-white rounded-2xl p-5 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-sm text-[#5a6872] mb-1">Trajectnummer</div>
            <div className="text-xl font-bold text-[#0F4C81]">VM-2026-00123</div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Roadmap */}
          <div className="md:col-span-2 space-y-6">
            {/* Progress Bar */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="font-semibold mb-4">Voortgang Traject</h3>
              <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden mb-2">
                <motion.div 
                  className="h-full rounded-full"
                  style={{ 
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #0F4C81, #00A7A5, #6BC17E)"
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <div className="flex justify-between text-sm text-[#5a6872]">
                <span>Start: 1 mrt 2026</span>
                <span className="font-medium">{progress}% voltooid</span>
                <span>Verwacht: mei 2026</span>
              </div>
            </motion.div>

            {/* Roadmap Checklist */}
            <motion.div 
              className="bg-white rounded-2xl shadow-sm overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-semibold text-lg">Roadmap - Wmo Keukenaanpassing</h3>
                <p className="text-sm text-[#5a6872] mt-1">Klik op een item om de status te wijzigen</p>
              </div>

              {/* Phases */}
              {["1. Voorfase", "2. Adviesfase", "3. Aanvraagfase", "4. Uitvoering", "5. Evaluatie"].map((phase, phaseIndex) => {
                const phaseItems = checklist.filter(item => item.phase === phase);
                const status = getPhaseStatus(phase);
                const color = getPhaseColor(phase);
                
                return (
                  <div key={phase} className="border-b border-gray-100 last:border-b-0">
                    <div 
                      className={`p-4 flex items-center justify-between ${
                        status === "completed" ? "bg-green-50" : 
                        status === "active" ? "bg-blue-50" : "bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold`}
                          style={{ 
                            backgroundColor: status === "completed" ? "#6BC17E" : color
                          }}
                        >
                          {status === "completed" ? "✓" : phaseIndex + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold" style={{ color: status === "completed" ? "#6BC17E" : color }}>
                            {phase}
                          </h4>
                          {status === "completed" && (
                            <p className="text-xs text-[#6BC17E]">Voltooid</p>
                          )}
                          {status === "active" && (
                            <p className="text-xs text-[#00A7A5]">In behandeling</p>
                          )}
                        </div>
                      </div>
                      <span 
                        className={`px-3 py-1 rounded-full text-xs font-medium text-white`}
                        style={{ 
                          backgroundColor: status === "completed" ? "#6BC17E" : 
                                          status === "active" ? "#00A7A5" : "#94a3b8" 
                        }}
                      >
                        {status === "completed" ? "Voltooid" : 
                         status === "active" ? "Actief" : "Wachten"}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      {phaseItems.map((item) => (
                        <label 
                          key={item.id}
                          className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                            item.completed 
                              ? "bg-green-50 border border-green-200" 
                              : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => toggleItem(item.id)}
                            className="w-5 h-5 rounded border-gray-300 text-[#6BC17E] focus:ring-[#6BC17E]"
                          />
                          <div className="flex-1">
                            <span className={`text-sm font-medium ${item.completed ? "text-[#6BC17E] line-through" : "text-[#2F3A40]"}`}>
                              {item.label}
                            </span>
                            {item.date && (
                              <span className="text-xs text-[#5a6872] block mt-0.5">
                                {item.completed ? "Voltooid op" : "Gepland"}: {item.date}
                              </span>
                            )}
                          </div>
                          {item.completed && (
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                              Afgerond
                            </span>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="font-semibold mb-4">Uw Contactpersoon</h3>
              <div className="flex items-center gap-4 mb-4">
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl"
                  style={{ background: "linear-gradient(135deg, #0F4C81, #00A7A5)" }}
                >
                  SM
                </div>
                <div>
                  <div className="font-semibold">Sophie Mulder</div>
                  <div className="text-sm text-[#5a6872]">Ergotherapeut</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <a href="tel:0617713066" className="flex items-center gap-2 text-[#5a6872] hover:text-[#00A7A5] transition-colors">
                  <Phone className="w-4 h-4" />
                  06 1771 3066
                </a>
                <a href="mailto:s.mulder@veenmediq.nl" className="flex items-center gap-2 text-[#5a6872] hover:text-[#00A7A5] transition-colors">
                  <Mail className="w-4 h-4" />
                  s.mulder@veenmediq.nl
                </a>
              </div>
            </motion.div>

            {/* Documents */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="font-semibold mb-4">Documenten</h3>
              <div className="space-y-3">
                {documents.map((doc, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <FileText className="w-5 h-5 text-[#0F4C81]" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{doc.name}</div>
                      <div className="text-xs text-[#5a6872]">{doc.date}</div>
                    </div>
                    <Download className="w-4 h-4 text-[#5a6872]" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Activity Timeline */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-semibold mb-4">Recente Activiteit</h3>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div 
                      className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: activity.color }}
                    />
                    <div>
                      <div className="text-sm font-medium">{activity.text}</div>
                      <div className="text-xs text-[#5a6872]">{activity.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* WMO Loket Info */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-sm border-2 border-[#0F4C81]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#0F4C81]/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F4C81" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3 className="font-semibold text-[#0F4C81]">Wmo Loket Toegang</h3>
              </div>
              <p className="text-sm text-[#5a6872] mb-4">
                Dit portaal is ook toegankelijk voor het Wmo-loket om de voortgang te volgen.
              </p>
              <div className="text-xs text-[#5a6872]">
                Laatste bezoek Wmo-loket: <strong>24 mrt 2026</strong>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              className="bg-gradient-to-br from-[#0F4C81] to-[#00A7A5] rounded-2xl p-6 text-white"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="font-semibold mb-4">Snelle Acties</h3>
              <div className="space-y-3">
                <Link href="/contact" className="flex items-center gap-2 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">Bel uw contactpersoon</span>
                </Link>
                <Link href="/offerte" className="flex items-center gap-2 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm">Vraag documenten aan</span>
                </Link>
                <button className="flex items-center gap-2 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors w-full">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Plan afspraak in</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
