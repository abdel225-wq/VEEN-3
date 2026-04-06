"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Send, Phone, Mail, MapPin, Loader2, ChevronDown, MessageCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Minimaal 2 karakters"),
  email: z.string().email("Ongeldig e-mailadres"),
  phone: z.string().optional(),
  service: z.string().min(1, "Selecteer een dienst"),
  message: z.string().min(10, "Minimaal 10 karakters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const services = [
  { value: "product-informatie", label: "Product Informatie" },
  { value: "offerte", label: "Offerte Aanvragen" },
  { value: "levering", label: "Leveringsvragen" },
  { value: "zorgadvies", label: "Zorgadvies" },
  { value: "overig", label: "Overig" },
];

const contactInfo = [
  { icon: Phone, title: "Telefoon", value: "+31 6 1771 3066", desc: "Ma-Vr 8:30-17:00" },
  { icon: Mail, title: "E-mail", value: "info@veenmediq.nl", desc: "Reactie binnen 24 uur" },
  { icon: MapPin, title: "Adres", value: "EGoli 21 D", desc: "Amsterdam" },
];

export function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", service: "", message: "" },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="py-6 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center bg-white rounded-2xl shadow-lg border border-[#E6EEF3] p-8"
          >
            <div className="w-16 h-16 rounded-full bg-[#4CAF50]/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-8 w-8 text-[#4CAF50]" />
            </div>
            <h3 className="text-xl font-bold text-[#2F3A40] mb-2">Bedankt voor uw bericht!</h3>
            <p className="text-[#5a6872] text-sm mb-4">We nemen zo spoedig mogelijk contact met u op.</p>
            <Button onClick={() => { setIsSubmitted(false); form.reset(); }} className="btn-primary text-white text-sm py-2">
              Nieuw bericht
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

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
              <div className="w-12 h-12 rounded-xl bg-[#0D47A1]/10 flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-[#0D47A1]" />
              </div>
              <div className="text-left">
                <h3 className="text-lg md:text-xl font-bold text-[#2F3A40]">Neem contact op</h3>
                <p className="text-sm text-[#5a6872]">Vul het formulier in en we reageren binnen 24 uur</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 ml-4"
            >
              <ChevronDown className="h-5 w-5 text-[#0D47A1]" />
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
                    <div className="grid lg:grid-cols-3 gap-6">
                      {/* Contact Info */}
                      <div className="space-y-3">
                        {contactInfo.map((item, i) => (
                          <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-3 p-3 bg-[#E8F7FC]/50 rounded-xl"
                          >
                            <div className="w-10 h-10 rounded-lg bg-[#00A8E8]/10 flex items-center justify-center flex-shrink-0">
                              <item.icon className="h-5 w-5 text-[#00A8E8]" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-[#2F3A40] text-sm">{item.title}</h4>
                              <p className="text-[#00A8E8] font-medium text-sm">{item.value}</p>
                              <p className="text-xs text-[#5a6872]">{item.desc}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Form */}
                      <div className="lg:col-span-2">
                        <Form {...form}>
                          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                            <div className="grid md:grid-cols-2 gap-3">
                              <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs">Naam *</FormLabel>
                                  <FormControl><Input placeholder="Uw naam" {...field} className="text-sm" /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )} />
                              <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs">E-mail *</FormLabel>
                                  <FormControl><Input type="email" placeholder="uw@email.nl" {...field} className="text-sm" /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )} />
                            </div>
                            <div className="grid md:grid-cols-2 gap-3">
                              <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs">Telefoon</FormLabel>
                                  <FormControl><Input placeholder="+31 6 00000000" {...field} className="text-sm" /></FormControl>
                                </FormItem>
                              )} />
                              <FormField control={form.control} name="service" render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs">Dienst *</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger className="text-sm"><SelectValue placeholder="Selecteer" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                      {services.map((s) => (<SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>))}
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )} />
                            </div>
                            <FormField control={form.control} name="message" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs">Bericht *</FormLabel>
                                <FormControl><Textarea placeholder="Uw bericht..." className="min-h-[100px] text-sm" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <Button type="submit" disabled={isSubmitting} className="w-full btn-secondary text-white py-4">
                              {isSubmitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Versturen...</>) : (<><Send className="mr-2 h-4 w-4" />Versturen</>)}
                            </Button>
                          </form>
                        </Form>
                      </div>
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
