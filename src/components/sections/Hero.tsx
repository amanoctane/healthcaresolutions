"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const heroRef = (node: HTMLDivElement | null) => {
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;
      
      const cards = document.querySelectorAll(".parallax-card");
      cards.forEach((card, index) => {
        const factor = (index + 1) * 0.5;
        (card as HTMLElement).style.transform = `translate(${xPos * factor}px, ${yPos * factor}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="pt-[calc(72px+3rem)] md:pt-[calc(72px+5rem)] pb-[3rem] md:pb-[5rem] bg-bg-light overflow-hidden" ref={heroRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[1.5rem] md:gap-[2rem] items-center text-center md:text-left">
        
        {/* Content */}
        <div className="max-w-[520px] mx-auto md:mx-0 scroll-reveal">
          <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] font-semibold text-text-primary mb-[1.5rem] tracking-[-0.05em]">
            Get the coverage <br className="hidden md:block"/>you need for peace <br className="hidden md:block"/>of mind.
          </h1>
          <p className="text-[1.05rem] text-text-secondary mb-[2.5rem] leading-[1.6]">
            We provide end-to-end NABH certification, ROHINI registration, hospital empanelment, and TPA desk outsource services so you can focus on what matters most: patient care.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-[1rem] w-full">
            <a href="#services" className="w-full sm:w-auto inline-flex items-center justify-center px-[32px] py-[14px] rounded-full text-[1.05rem] font-semibold bg-[#1A1A1A] text-white transition-all duration-300 hover:bg-black hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
              See how it works
            </a>
            <a href="#contact" className="w-full sm:w-auto inline-flex items-center justify-center px-[32px] py-[14px] rounded-full text-[1.05rem] font-semibold text-[#1A1A1A] border-2 border-black/5 bg-white/40 backdrop-blur-md transition-all duration-300 hover:bg-white hover:border-black/10 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1">
              Get in touch
            </a>
          </div>
        </div>

        {/* Image / Visals */}
        <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
          
          <div className="absolute w-[320px] h-[320px] md:w-[480px] md:h-[480px] bg-brand-light/30 blur-3xl rounded-full top-[45%] left-[45%] translate-x-[-50%] translate-y-[-50%] z-[0]"></div>
          
          <div className="absolute w-[380px] h-[380px] bg-blue-100/50 blur-3xl rounded-[30%_70%_30%_70%/40%_30%_70%_60%] top-[20%] right-[3%] z-[0]"></div>
          
          <div className="absolute z-[2] w-[300px] h-[240px] md:w-[460px] md:h-[380px] rounded-[54%_46%_41%_59%/54%_53%_47%_46%] overflow-hidden shadow-sm">
            <Image 
              src="/assets/hero.png" 
              alt="Healthcare Solutions" 
              fill
              className="object-cover"
              sizes="(max-width: 768px) 300px, 460px"
              priority
            />
          </div>
          
          <div className="absolute w-[150px] h-[150px] opacity-[0.4] top-[5%] right-[10%] z-[0]" style={{ backgroundImage: "radial-gradient(#CBD5E1 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>

          {/* Floating cards */}
          <div className="parallax-card absolute z-[10] bottom-[15%] left-[2%] md:left-[-2%] transition-transform duration-300 ease-out">
            <div className="flex bg-white/60 backdrop-blur-xl border border-white/50 rounded-2xl p-[12px_14px] md:p-[14px_18px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow duration-400 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] items-center gap-[8px] md:gap-[10px] scale-[0.85] md:scale-100 animate-[fadeSlideIn_0.6s_0.4s_both,floatDrift1_6s_1s_ease-in-out_infinite]">
              <div className="w-[32px] h-[32px] md:w-[36px] md:h-[36px] rounded-[10px] bg-[rgba(74,124,89,0.08)] flex items-center justify-center shrink-0">
                <svg className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
              </div>
              <div className="flex flex-col gap-[1px]">
                <span className="text-[0.75rem] md:text-[0.8rem] font-semibold text-text-primary leading-[1.2]">Verified & Trusted</span>
                <span className="text-[0.65rem] md:text-[0.7rem] font-medium text-text-muted">IRDAI Compliant</span>
              </div>
            </div>
          </div>
          
          <div className="parallax-card absolute z-[10] bottom-[-2%] right-[2%] md:right-[5%] transition-transform duration-300 ease-out">
            <div className="flex bg-white/60 backdrop-blur-xl border border-white/50 rounded-2xl p-[14px_16px] md:p-[16px_20px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow duration-400 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] scale-[0.85] md:scale-100 animate-[fadeSlideIn_0.6s_0.7s_both,floatDrift2_7s_1.3s_ease-in-out_infinite]">
              <div className="flex items-center gap-[12px] md:gap-[18px]">
                <div className="flex flex-col items-center gap-[3px]">
                  <span className="text-[1rem] md:text-[1.15rem] font-[800] text-text-primary tracking-[-0.02em] leading-[1]">33K+</span>
                  <span className="text-[0.6rem] md:text-[0.65rem] font-medium text-text-muted uppercase tracking-[0.03em]">ROHINI Hospitals</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="parallax-card absolute z-[10] top-[8%] right-[2%] md:right-[-3%] transition-transform duration-300 ease-out">
            <div className="flex bg-white/60 backdrop-blur-xl border border-white/50 rounded-full p-[8px_14px_8px_10px] md:p-[10px_16px_10px_12px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow duration-400 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] items-center gap-[8px] md:gap-[10px] scale-[0.85] md:scale-100 animate-[fadeSlideIn_0.6s_0.25s_both,floatDrift3_8s_0.9s_ease-in-out_infinite]">
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] md:w-[28px] md:h-[28px] rounded-full border-2 border-[rgba(255,255,255,0.9)] bg-[#E8D5B7] shrink-0"></div>
                <div className="w-[24px] h-[24px] md:w-[28px] md:h-[28px] rounded-full border-2 border-[rgba(255,255,255,0.9)] bg-[#B7C9E8] ml-[-8px] shrink-0"></div>
                <div className="w-[24px] h-[24px] md:w-[28px] md:h-[28px] rounded-full border-2 border-[rgba(255,255,255,0.9)] bg-[#C9E8B7] ml-[-8px] shrink-0"></div>
                <div className="w-[24px] h-[24px] md:w-[28px] md:h-[28px] rounded-full border-2 border-[rgba(255,255,255,0.9)] bg-bg-dark ml-[-8px] shrink-0 flex items-center justify-center">
                  <span className="text-[0.55rem] md:text-[0.6rem] font-bold text-text-white">20+</span>
                </div>
              </div>
              <span className="text-[0.7rem] md:text-[0.75rem] font-semibold text-text-primary whitespace-nowrap">Hospitals trust us</span>
            </div>
          </div>
          
          <div className="absolute top-[0] left-[18%] z-[0] opacity-50 animate-[fadeSlideIn_0.8s_0.1s_both]" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><line x1="12" y1="2" x2="12" y2="22" stroke="#C8C3B8" strokeWidth="2"/><line x1="2" y1="12" x2="22" y2="12" stroke="#C8C3B8" strokeWidth="2"/></svg>
          </div>
        </div>

      </div>
    </section>
  );
}
