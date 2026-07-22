"use client";

import { useMounted } from "@/lib/hooks";

export default function Team() {
  const mounted = useMounted();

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

  if (!mounted) return null;

  return (
    <section className="py-[4rem] md:py-[6rem] bg-bg-cream" id="team" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-[4rem] scroll-reveal">
          <p className="text-[0.85rem] font-semibold text-text-muted tracking-[0.05em] uppercase mb-[1rem]">
            The People Behind The Promise
          </p>
          <h2 className="font-serif text-[2.5rem] md:text-[3.5rem] font-bold text-text-primary leading-[1.1] tracking-tight mb-[1.5rem]">
            Meet our team.
          </h2>
          <p className="text-[1.1rem] text-text-secondary max-w-[540px] leading-[1.6]">
            We are a collective of healthcare veterans, compliance experts, and support staff dedicated to streamlining your hospital operations.
          </p>
        </div>

        {/* Group Photo Container */}
        <div className="relative w-full aspect-[4/5] md:aspect-[3/2] rounded-[24px] md:rounded-[32px] overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.06)] border border-black/5 scroll-reveal group isolate">
          
          {/* Fallback Background / Image */}
          <div className="absolute inset-0 bg-[#E8EAE6] flex items-center justify-center -z-10">
            {/* If the image fails to load, this minimal block shows */}
            <span className="text-text-muted font-medium text-[0.9rem] opacity-50">Upload /public/assets/team.png</span>
          </div>

          <img 
            src="/assets/team.png" 
            alt="The HealthCareSolutions Team" 
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              // Hide image if it doesn't exist to show the elegant placeholder
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />

          {/* Slight gradient overlay for premium depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none mix-blend-multiply"></div>
        </div>

      </div>
    </section>
  );
}
