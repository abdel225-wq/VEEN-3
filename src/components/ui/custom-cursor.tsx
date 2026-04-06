"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, createContext, useContext } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";

// Loading context for cursor
const CursorLoadingContext = createContext<{
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}>({
  isLoading: false,
  setIsLoading: () => {},
});

export function useCursorLoading() {
  return useContext(CursorLoadingContext);
}

export function CursorLoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  
  return (
    <CursorLoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </CursorLoadingContext.Provider>
  );
}

// Desktop Custom Cursor
function DesktopCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const { isLoading } = useCursorLoading();
  
  const cursorX = motion.value(-100);
  const cursorY = motion.value(-100);

  const moveCursor = useCallback((e: MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    setIsVisible(true);
  }, [cursorX, cursorY]);

  const handleMouseDown = useCallback(() => setIsClicking(true), []);
  const handleMouseUp = useCallback(() => setIsClicking(false), []);
  
  const checkHover = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isInteractive = 
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.closest("a") ||
      target.closest("button") ||
      target.getAttribute("role") === "button" ||
      target.classList.contains("cursor-pointer");
    setIsHovering(isInteractive);
  }, []);

  const handleMouseLeave = useCallback(() => setIsHovering(false), []);
  const handleDocumentLeave = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseover", checkHover, { passive: true });
    window.addEventListener("mouseout", handleMouseLeave, { passive: true });
    document.addEventListener("mouseleave", handleDocumentLeave, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", checkHover);
      window.removeEventListener("mouseout", handleMouseLeave);
      document.removeEventListener("mouseleave", handleDocumentLeave);
    };
  }, [moveCursor, handleMouseDown, handleMouseUp, checkHover, handleMouseLeave, handleDocumentLeave]);

  useEffect(() => {
    if (isLoading) {
      document.body.style.cursor = "wait";
    } else {
      document.body.style.cursor = "default";
    }
  }, [isLoading]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x: cursorX, y: cursorY }}
    >
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2"
        animate={{ scale: isClicking ? 0.8 : isHovering ? 1.3 : 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 400 }}
      >
        <motion.div
          className="rounded-full"
          style={{
            width: isHovering ? "40px" : "32px",
            height: isHovering ? "40px" : "32px",
            border: "2px solid rgba(0, 107, 111, 0.5)",
            backgroundColor: "rgba(0, 107, 111, 0.08)",
            opacity: isVisible ? 1 : 0,
          }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#006B6F]/60" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Mobile Floating Actions
function MobileFloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openChat = () => {
    // Trigger chat widget if exists
    const chatButton = document.querySelector("[data-chat-trigger]") as HTMLElement;
    if (chatButton) chatButton.click();
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9998] flex flex-col gap-3 md:hidden">
      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-[#006B6F] text-white shadow-lg flex items-center justify-center"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={openChat}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#006B6F] to-[#00A896] text-white shadow-lg flex items-center justify-center"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>

      {/* Call Button */}
      <motion.a
        href="tel:+31617713066"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E63946] to-[#FF4D5A] text-white shadow-lg flex items-center justify-center"
      >
        <Phone className="h-6 w-6" />
      </motion.a>
    </div>
  );
}

// Main Export - Shows both cursor on desktop and floating actions on mobile
export function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      {!isMobile && <DesktopCursor />}
      <MobileFloatingActions />
    </>
  );
}
