"use client";

import Link from "next/link";

export default function Services() {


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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section className="py-[4rem] md:py-[6rem] bg-bg-cream" id="services" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        
        <div className="text-center md:text-left md:max-w-[600px] mb-[2.5rem] md:mb-[4rem] scroll-reveal">
          <h2 className="text-[1.5rem] md:text-[2.2rem] font-serif font-bold text-text-primary tracking-tight leading-[1.2]">
            Comprehensive consultancy services<br className="hidden md:block"/>to suit your needs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.5rem] md:gap-[2.5rem] mt-[1.5rem] md:mt-[2rem]">
          
          {/* Service 1: NABH */}
          <div className="flex flex-col h-full group scroll-reveal glass-spotlight bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.03)] rounded-[32px] p-[2.5rem] md:p-[3rem] transition-all duration-400 active:scale-[0.98] hover:-translate-y-[8px] hover:bg-white/60 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] hover:border-white/80" id="service-nabh" onMouseMove={handleMouseMove}>
            <div className="w-[36px] h-[36px] text-slate-800 flex items-center justify-center mb-[1.25rem]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
            </div>
            <h3 className="text-[1.05rem] font-bold mb-[0.75rem] text-text-primary">NABH Certifications</h3>
            <p className="text-[0.9rem] text-text-secondary mb-[1.5rem] flex-grow leading-[1.6]">
              End-to-end support for achieving and maintaining National Accreditation Board for Hospitals (NABH) accreditation. We handle gap analysis, document preparation, staff training, and on-site audit support.
            </p>
            <Link href="#registration" className="inline-block px-[14px] py-[6px] border border-gray-200 rounded-full text-[0.75rem] font-medium text-text-primary w-fit transition-all duration-250 hover:bg-slate-900 hover:text-white hover:border-slate-900">Learn more</Link>
          </div>

          {/* Service 2: ROHINI */}
          <div className="flex flex-col h-full group scroll-reveal glass-spotlight bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.03)] rounded-[32px] p-[2.5rem] md:p-[3rem] transition-all duration-400 active:scale-[0.98] hover:-translate-y-[8px] hover:bg-white/60 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] hover:border-white/80" id="service-rohini" onMouseMove={handleMouseMove}>
            <div className="w-[36px] h-[36px] text-slate-800 flex items-center justify-center mb-[1.25rem]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <h3 className="text-[1.05rem] font-bold mb-[0.75rem] text-text-primary">ROHINI Registration</h3>
            <p className="text-[0.9rem] text-text-secondary mb-[1.5rem] flex-grow leading-[1.6]">
              Fast-track your Registry of Hospitals in Network of Insurance (ROHINI) registration. Developed by the Insurance Information Bureau of India, covering 33,000+ hospitals nationwide.
            </p>
            <Link href="#registration" className="inline-block px-[14px] py-[6px] border border-gray-200 rounded-full text-[0.75rem] font-medium text-text-primary w-fit transition-all duration-250 hover:bg-slate-900 hover:text-white hover:border-slate-900">Learn more</Link>
          </div>

          {/* Service 3: Empanelment */}
          <div className="flex flex-col h-full group scroll-reveal glass-spotlight bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.03)] rounded-[32px] p-[2.5rem] md:p-[3rem] transition-all duration-400 active:scale-[0.98] hover:-translate-y-[8px] hover:bg-white/60 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] hover:border-white/80" id="service-empanelment" onMouseMove={handleMouseMove}>
            <div className="w-[36px] h-[36px] text-slate-800 flex items-center justify-center mb-[1.25rem]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <h3 className="text-[1.05rem] font-bold mb-[0.75rem] text-text-primary">Hospital Empanelment</h3>
            <p className="text-[0.9rem] text-text-secondary mb-[1.5rem] flex-grow leading-[1.6]">
              Strategic tie-ups with major Govt & Pvt TPAs including Apollo, Bajaj Allianz, HDFC ERGO, ICICI Lombard, Max Bupa, United India, and Star Health. Complete document generation, TPA approval, and agreement execution.
            </p>
            <Link href="#registration" className="inline-block px-[14px] py-[6px] border border-gray-200 rounded-full text-[0.75rem] font-medium text-text-primary w-fit transition-all duration-250 hover:bg-slate-900 hover:text-white hover:border-slate-900">Learn more</Link>
          </div>

          {/* Service 4: TPA Desk */}
          <div className="flex flex-col h-full group scroll-reveal glass-spotlight bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.03)] rounded-[32px] p-[2.5rem] md:p-[3rem] transition-all duration-400 active:scale-[0.98] hover:-translate-y-[8px] hover:bg-white/60 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] hover:border-white/80" id="service-tpa" onMouseMove={handleMouseMove}>
            <div className="w-[36px] h-[36px] text-slate-800 flex items-center justify-center mb-[1.25rem]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-[1.05rem] font-bold mb-[0.75rem] text-text-primary">TPA Desk Outsource</h3>
            <p className="text-[0.9rem] text-text-secondary mb-[1.5rem] flex-grow leading-[1.6]">
              Complete management of your in-house TPA Desk including enrollment, day-to-day operations, claims processing, billing & coding, compliance reporting, and customer inquiries handled end-to-end.
            </p>
            <Link href="#registration" className="inline-block px-[14px] py-[6px] border border-gray-200 rounded-full text-[0.75rem] font-medium text-text-primary w-fit transition-all duration-250 hover:bg-slate-900 hover:text-white hover:border-slate-900">Learn more</Link>
          </div>

        </div>
      </div>
    </section>
  );
}
