"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageCircle, X, Phone, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "31617713066";
const WHATSAPP_MESSAGE = encodeURIComponent("Hallo VeenMediq! Ik heb een vraag over uw producten.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const quickActions = [
  {
    label: "Product informatie",
    message: "Hallo! Ik wil graag meer informatie over uw producten.",
  },
  {
    label: "Offerte aanvragen",
    message: "Hallo! Ik zou graag een offerte willen aanvragen.",
  },
  {
    label: "Contact opnemen",
    message: "Hallo! Ik wil graag contact opnemen met VeenMediq.",
  },
  {
    label: "CareConnect",
    message: "Hallo! Ik wil meer weten over CareConnect diensten.",
  },
];

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating WhatsApp Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 flex items-center justify-center cursor-pointer"
            aria-label="Open WhatsApp chat"
          >
            <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white" aria-hidden="true">
              <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.38L1.058 31.29l6.138-1.964A15.9 15.9 0 0016.004 32C24.826 32 32 24.824 32 16.004S24.826 0 16.004 0zm9.312 22.594c-.39 1.1-1.932 2.014-3.17 2.28-.844.18-1.946.324-5.66-1.216-4.752-1.972-7.804-6.81-8.04-7.124-.23-.314-1.856-2.478-1.856-4.726s1.174-3.35 1.59-3.81c.416-.46.908-.576 1.21-.576.302 0 .604.002.868.016.278.016.652-.106 1.02.78.38.902 1.296 3.17 1.41 3.398.116.23.194.498.038.802-.154.304-.232.498-.464.766-.23.268-.486.6-.692.804-.23.23-.47.48-.2.94.27.456 1.2 1.98 2.578 3.21 1.772 1.584 3.266 2.074 3.724 2.3.456.228.72.19.984-.116.268-.308 1.136-1.324 1.44-1.78.304-.456.606-.378 1.02-.228.416.154 2.632 1.244 3.084 1.47.456.228.756.34.868.528.116.192.116 1.096-.274 2.196z"/>
            </svg>
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed z-50 bottom-6 right-6 w-[340px] sm:w-[380px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
          >
            {/* Header */}
            <div className="bg-[#25D366] p-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#25D366] to-[#128C7E]" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center">
                    <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden="true">
                      <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.38L1.058 31.29l6.138-1.964A15.9 15.9 0 0016.004 32C24.826 32 32 24.824 32 16.004S24.826 0 16.004 0zm9.312 22.594c-.39 1.1-1.932 2.014-3.17 2.28-.844.18-1.946.324-5.66-1.216-4.752-1.972-7.804-6.81-8.04-7.124-.23-.314-1.856-2.478-1.856-4.726s1.174-3.35 1.59-3.81c.416-.46.908-.576 1.21-.576.302 0 .604.002.868.016.278.016.652-.106 1.02.78.38.902 1.296 3.17 1.41 3.398.116.23.194.498.038.802-.154.304-.232.498-.464.766-.23.268-.486.6-.692.804-.23.23-.47.48-.2.94.27.456 1.2 1.98 2.578 3.21 1.772 1.584 3.266 2.074 3.724 2.3.456.228.72.19.984-.116.268-.308 1.136-1.324 1.44-1.78.304-.456.606-.378 1.02-.228.416.154 2.632 1.244 3.084 1.47.456.228.756.34.868.528.116.192.116 1.096-.274 2.196z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-[15px]">VeenMediq</h3>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span className="text-xs text-white/90">Online — reageert snel</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  aria-label="Sluiten"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              {/* Welcome message */}
              <div className="bg-[#f0fdf4] rounded-xl p-4 border border-[#25D366]/10">
                <p className="text-sm text-slate-700 leading-relaxed">
                  👋 Hallo! Welkom bij <strong>VeenMediq</strong>. Hoe kunnen wij u helpen? Kies een optie hieronder of stuur ons direct een bericht via WhatsApp.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Snelle acties</p>
                {quickActions.map((action) => (
                  <a
                    key={action.label}
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(action.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f0fdf4] transition-colors group cursor-pointer border border-transparent hover:border-[#25D366]/20"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#25D366]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/20 transition-colors">
                      <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    </div>
                    <span className="text-sm font-medium text-slate-700 group-hover:text-[#128C7E] transition-colors">
                      {action.label}
                    </span>
                  </a>
                ))}
              </div>

              {/* Direct contact options */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Direct contact</p>
                <a
                  href="tel:+31617713066"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#00B0CA]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-4 w-4 text-[#00B0CA]" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-700">Bel direct</span>
                    <p className="text-xs text-slate-500">+31 6 1771 3066</p>
                  </div>
                </a>
                <a
                  href="mailto:info@veenmediq.nl"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#008b9f]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-4 w-4 text-[#008b9f]" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-700">E-mail</span>
                    <p className="text-xs text-slate-500">info@veenmediq.nl</p>
                  </div>
                </a>
              </div>

              {/* Main CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-xl h-12 text-sm shadow-lg shadow-[#25D366]/20 transition-all duration-200 hover:shadow-[#128C7E]/20">
                  <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white mr-2" aria-hidden="true">
                    <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.38L1.058 31.29l6.138-1.964A15.9 15.9 0 0016.004 32C24.826 32 32 24.824 32 16.004S24.826 0 16.004 0zm9.312 22.594c-.39 1.1-1.932 2.014-3.17 2.28-.844.18-1.946.324-5.66-1.216-4.752-1.972-7.804-6.81-8.04-7.124-.23-.314-1.856-2.478-1.856-4.726s1.174-3.35 1.59-3.81c.416-.46.908-.576 1.21-.576.302 0 .604.002.868.016.278.016.652-.106 1.02.78.38.902 1.296 3.17 1.41 3.398.116.23.194.498.038.802-.154.304-.232.498-.464.766-.23.268-.486.6-.692.804-.23.23-.47.48-.2.94.27.456 1.2 1.98 2.578 3.21 1.772 1.584 3.266 2.074 3.724 2.3.456.228.72.19.984-.116.268-.308 1.136-1.324 1.44-1.78.304-.456.606-.378 1.02-.228.416.154 2.632 1.244 3.084 1.47.456.228.756.34.868.528.116.192.116 1.096-.274 2.196z"/>
                  </svg>
                  Chat via WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
