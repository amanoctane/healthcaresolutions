"use client";

import Link from "next/link";
import Image from "next/image";

export default function CTA() {
  const sectionRef = (node: HTMLElement | null) => {
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.05 }
    );

    const animatedElements = node.querySelectorAll(".scroll-reveal");
    animatedElements.forEach((el) => observer.observe(el));
  };

  return (
    <section className="py-[2.5rem] md:py-[3.5rem] bg-bg-light" id="contact" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-[28px] md:rounded-[36px] overflow-hidden scroll-reveal shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
          <div className="bg-[#222222] p-[2rem] md:p-[3rem] lg:p-[3.5rem] flex flex-col justify-center order-2 md:order-1">
            <h2 className="font-serif text-[1.85rem] md:text-[2.5rem] lg:text-[2.85rem] font-bold text-white leading-[1.08] tracking-tight mb-[1.25rem] md:mb-[1.5rem]">
              Get a consultation today and start protecting your hospital.
            </h2>
            <p className="text-[0.95rem] md:text-[1rem] text-white/70 leading-[1.65] mb-[1.75rem] md:mb-[2rem] max-w-[520px]">
              Join over 500+ leading healthcare institutions that trust our expertise to navigate complex NABH accreditations, strict compliance laws, and operational standards. Let us handle the regulations while you focus entirely on your clinical care.
            </p>
            <Link
              href="/?cta=open"
              scroll={false}
              className="inline-flex items-center gap-[10px] px-[22px] py-[11px] rounded-full bg-white text-[#1A1A1A] text-[0.95rem] font-medium w-fit hover:bg-white/90 transition-colors duration-200"
              aria-label="Open contact modal"
            >
              <span>Let&apos;s talk</span>
              <span className="w-[8px] h-[8px] rounded-full bg-[#1A1A1A] shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative min-h-[220px] sm:min-h-[280px] md:min-h-[380px] order-1 md:order-2">
            <Image
              src="/assets/cta.png"
              alt="Healthcare professionals reviewing hospital compliance documents"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
