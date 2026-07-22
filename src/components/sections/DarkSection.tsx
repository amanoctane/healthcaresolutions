"use client";

import Link from "next/link";

export default function DarkSection() {
  const sectionRef = (node: HTMLElement | null) => {
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, { threshold: 0.05 });

    const animatedElements = node.querySelectorAll(".scroll-reveal");
    animatedElements.forEach(el => observer.observe(el));
  };

  return (
    <section className="py-[4rem] md:py-[6rem] bg-bg-cream overflow-hidden" id="help" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        
        {/* The Card Block */}
        <div className="bg-[#2A2A2A] border-[0.5px] border-white/10 rounded-[28px] md:rounded-[32px] shadow-[0_12px_48px_rgba(0,0,0,0.15)] overflow-hidden p-[2rem] md:p-[4rem] grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-[2.5rem] md:gap-[3rem] items-center text-center md:text-left scroll-reveal">
          
          {/* Left Content */}
          <div className="max-w-[440px] mx-auto md:mx-0">
            <p className="text-[0.95rem] font-medium text-brand-light mb-[1rem] uppercase tracking-widest">
              Support Experts
            </p>
            <h2 className="font-serif text-[2.2rem] md:text-[3.5rem] font-bold text-white leading-[1.05] tracking-tight mb-[1.25rem] md:mb-[1.5rem]">
              We&apos;re here to help
            </h2>
            <p className="text-[1rem] md:text-[1.1rem] text-white/70 leading-[1.6] md:leading-[1.65] mb-[2rem] md:mb-[2.5rem]">
              Our experienced consultants offer a comprehensive range of services for your hospital — NABH, ROHINI, Empanelment, and TPA Desk management.
            </p>
            
            <Link href="#contact" className="w-[64px] h-[64px] rounded-full bg-brand text-white flex items-center justify-center transition-all duration-300 mx-auto md:mx-0 shadow-[0_8px_24px_rgba(74,124,89,0.2)] hover:bg-brand-light hover:-translate-y-[2px] active:scale-95 group" aria-label="Learn more">
              <svg className="transition-transform duration-300 group-hover:translate-x-[4px]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>

          {/* Mosaic Grid - Floating Effect */}
          <div className="grid grid-cols-2 gap-[1rem] h-full min-h-[320px] md:min-h-auto relative">
            <div className="absolute inset-0 bg-brand/20 rounded-[24px] blur-[40px] -z-10"></div>
            <img 
              src="/assets/mosaic_tall.png" 
              alt="Hospital interior" 
              className="w-full h-full object-cover rounded-[20px] row-span-2 shadow-sm"
            />
            <div className="flex flex-col gap-[1rem]">
              <img 
                src="/assets/mosaic_half_1.png" 
                alt="Doctors collaborating" 
                className="w-full h-[100%] flex-1 object-cover rounded-[20px] shadow-sm"
              />
              <img 
                src="/assets/mosaic_half_2.png" 
                alt="Healthcare admin" 
                className="w-full h-[100%] flex-1 object-cover rounded-[20px] shadow-sm"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
