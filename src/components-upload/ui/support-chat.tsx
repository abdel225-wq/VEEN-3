"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialMessages = [{ id: 1, text: "Hallo! 👋 Welkom bij VeenMediq. Hoe kan ik u helpen?", sender: "bot" as const }];
const quickReplies = ["Product informatie", "Offerte aanvragen", "Contact opnemen"];

const getAIResponse = async (message: string): Promise<string> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes("product")) return "Ik kan u helpen met informatie over onze producten! We hebben bedhekshoezen, positioneringskussens en meer. Bekijk onze catalogus voor meer details.";
  if (lowerMessage.includes("offerte")) return "Graag help ik u met een offerte! U kunt een aanvraag indienen via het contactformulier op onze website.";
  if (lowerMessage.includes("contact")) return "U kunt ons bereiken via telefoon: +31 6 1771 3066 of e-mail: info@veenmediq.nl";
  return "Bedankt voor uw bericht! Kunt u mij vertellen waar u naar op zoek bent?";
};

export function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;
    setMessages(prev => [...prev, { id: prev.length + 1, text: messageText, sender: "user" as const }]);
    setInputValue("");
    setIsTyping(true);
    const response = await getAIResponse(messageText);
    setIsTyping(false);
    setMessages(prev => [...prev, { id: prev.length + 2, text: response, sender: "bot" as const }]);
  };

  return (
    <>
      {/* Desktop Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            data-chat-trigger
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsOpen(true)}
            className="hidden md:flex fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#006B6F] to-[#00A896] shadow-lg items-center justify-center"
          >
            <MessageCircle className="h-6 w-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window - Responsive */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed z-50 inset-4 md:inset-auto md:bottom-6 md:right-6 md:w-[360px] md:h-[520px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E6EEF3] flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#006B6F] to-[#00A896] p-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">VeenMediq Support</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00A896] animate-pulse" />
                    <span className="text-xs text-white/80">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg">
                <X className="h-5 w-5 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === "bot" ? "bg-[#006B6F]/10" : "bg-[#E63946]/10"}`}>
                    {message.sender === "bot" ? <Bot className="h-4 w-4 text-[#006B6F]" /> : <User className="h-4 w-4 text-[#E63946]" />}
                  </div>
                  <div className={`max-w-[75%] px-4 py-2.5 ${message.sender === "user" ? "bg-[#E63946] text-white rounded-2xl rounded-br-md" : "bg-[#E6F2F5] text-[#2F3A40] rounded-2xl rounded-bl-md"}`}>
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#006B6F]/10 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-[#006B6F]" />
                  </div>
                  <div className="bg-[#E6F2F5] rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 0.15, 0.3].map((delay, i) => (
                        <motion.div key={i} className="w-2 h-2 rounded-full bg-[#006B6F]/40" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, repeat: Infinity, delay }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Replies */}
            <div className="px-4 pb-2 flex gap-2 flex-wrap flex-shrink-0">
              {quickReplies.slice(0, 2).map((reply) => (
                <button key={reply} onClick={() => handleSend(reply)} className="text-xs px-3 py-1.5 rounded-full bg-[#E6F2F5] text-[#006B6F] hover:bg-[#006B6F] hover:text-white transition-colors">
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#E6EEF3] flex-shrink-0">
              <div className="flex gap-2">
                <Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={(e) => e.key === "Enter" && handleSend()} placeholder="Typ uw bericht..." className="flex-1 text-sm" />
                <Button onClick={() => handleSend()} disabled={!inputValue.trim() || isTyping} className="bg-[#006B6F] hover:bg-[#004D4F] text-white px-4">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
