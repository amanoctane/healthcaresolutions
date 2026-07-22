"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMounted } from "@/lib/hooks";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const mounted = useMounted();

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 600px
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[2rem] right-[2rem] z-[2000]"
        >
          <button
            onClick={scrollToTop}
            className="group relative flex items-center justify-center w-[54px] h-[54px] rounded-full bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-all duration-300 hover:bg-white hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:-translate-y-[4px] active:scale-95"
            aria-label="Scroll to top"
          >
            {/* Minimalist Arrow Icon */}
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="text-text-primary transition-transform duration-500 group-hover:-translate-y-[2px]"
            >
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>

            {/* Subtle inner ring focus effect */}
            <div className="absolute inset-0 rounded-full border border-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
