"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

interface ModalProps {
  isOpen: boolean;
}

export default function Modal({ isOpen }: ModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  const handleClose = useCallback(() => {
    setActive(false);
    setTimeout(() => {
      router.push(pathname, { scroll: false });
    }, 300);
  }, [pathname, router]);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setMounted(true));
      requestAnimationFrame(() => setActive(true));
      document.body.style.overflow = "hidden";
    } else {
      requestAnimationFrame(() => setActive(false));
      const timer = setTimeout(() => {
        setMounted(false);
        document.body.style.overflow = "";
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  if (!mounted) return null;

  return (
    <div 
      className={`fixed inset-0 z-[2000] bg-[rgba(0,0,0,0.6)] backdrop-blur-[5px] flex items-center justify-center transition-all duration-300 ${active ? "opacity-100 visible" : "opacity-0 invisible"}`}
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className={`bg-white/90 backdrop-blur-2xl w-[95%] max-w-[500px] rounded-[32px] p-[2rem] md:p-[3.5rem] relative shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-white/60 transition-all duration-500 cubic-bezier(0.16,1,0.3,1) ${active ? "translate-y-0 scale-100 opacity-100" : "translate-y-[40px] scale-[0.95] opacity-0"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="absolute top-[1.25rem] md:top-[1.5rem] right-[1.25rem] md:right-[1.5rem] w-[40px] h-[40px] rounded-full bg-black/5 border-none text-text-primary cursor-pointer transition-all duration-200 flex items-center justify-center hover:bg-black/10 hover:rotate-90 active:scale-90"
          onClick={handleClose}
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div className="mb-[2.5rem]">
          <h3 className="font-serif text-[1.8rem] md:text-[2.8rem] font-bold text-text-primary tracking-tight leading-[1.1] mb-[1rem]">
            Let&apos;s Connect
          </h3>
          <p className="text-[0.95rem] md:text-[1.05rem] text-text-secondary leading-[1.6] max-w-[320px]">
            We&apos;re here to help you navigate your healthcare journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[1.25rem]">
          {/* Primary Contacts - Premium Style */}
          <a href="mailto:reachus@healthcaresolutions.co.in" className="relative overflow-hidden flex items-center gap-[1.25rem] p-[1.5rem] rounded-[24px] bg-white border border-black/5 transition-all duration-300 hover:bg-white hover:border-black/10 hover:-translate-y-[4px] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] active:scale-[0.98] group">
            <div className="absolute inset-0 bg-gradient-to-r from-brand/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="w-[54px] h-[54px] rounded-full bg-brand/5 text-brand flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:scale-110 group-hover:shadow-[0_8px_20px_rgba(74,124,89,0.3)] relative z-10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <div className="relative z-10 flex-1">
              <p className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-text-muted mb-[2px]">Email Us</p>
              <p className="text-[1.1rem] font-semibold text-text-primary break-all group-hover:text-brand transition-colors">reachus@healthcaresolutions.co.in</p>
            </div>
            <div className="relative z-10 w-[32px] h-[32px] rounded-full border border-black/5 flex items-center justify-center text-text-muted opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-brand/5 group-hover:text-brand group-hover:border-brand/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </a>

          <a href="tel:+919711270182" className="relative overflow-hidden flex items-center gap-[1.25rem] p-[1.5rem] rounded-[24px] bg-white border border-black/5 transition-all duration-300 hover:bg-white hover:border-black/10 hover:-translate-y-[4px] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] active:scale-[0.98] group">
            <div className="absolute inset-0 bg-gradient-to-r from-brand/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="w-[54px] h-[54px] rounded-full bg-brand/5 text-brand flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:scale-110 group-hover:shadow-[0_8px_20px_rgba(74,124,89,0.3)] relative z-10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </div>
            <div className="relative z-10 flex-1">
              <p className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-text-muted mb-[2px]">Call Us</p>
              <p className="text-[1.1rem] font-semibold text-text-primary group-hover:text-brand transition-colors">+91 97112 70182</p>
            </div>
            <div className="relative z-10 w-[32px] h-[32px] rounded-full border border-black/5 flex items-center justify-center text-text-muted opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-brand/5 group-hover:text-brand group-hover:border-brand/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
