"use client";

import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor, CursorLoadingProvider } from "@/components/ui/custom-cursor";
import { FloatingElements } from "@/components/ui/floating-elements";
import { NewsTicker } from "@/components/ui/news-ticker";
import { AccessibilityPanel } from "@/components/ui/accessibility-panel";
import { LanguageProvider } from "@/lib/i18n";
import { AccessibilityProvider } from "@/lib/accessibility";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  
  return (
    <html lang="nl" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} antialiased`}>
        <LanguageProvider>
          <AccessibilityProvider>
            <CursorLoadingProvider>
              <CustomCursor />
              <FloatingElements />
              <div className="min-h-screen flex flex-col">
                <NewsTicker />
                <Header />
                <AnimatePresence mode="wait">
                  <motion.main 
                    key={pathname}
                    className="flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {children}
                  </motion.main>
                </AnimatePresence>
                <Footer />
              </div>
              <Toaster />
              <AccessibilityPanel />
            </CursorLoadingProvider>
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
