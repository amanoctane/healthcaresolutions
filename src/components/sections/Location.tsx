"use client";

import Link from "next/link";

const LOCATION = {
  name: "HealthCareSolutions Office",
  addressLines: [
    "C-359 Swarn Jayanti Puram", 
    "Aashram Road, Ghaziabad",
     "Uttar Pradesh",
  ],
  phone: "+91 9711270182",
  office: "01206582720",
  email: "reachus@healthcaresolutions.co.in",
  hours: "Mon – Sat, 9:00 AM – 6:00 PM",
  mapsQuery: "C-359 Swarn Jayanti Puram, Aashram Road, Ghaziabad, Uttar Pradesh",
};

export default function Location() {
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

  const mapsUrl = "https://share.google/ICoO0chYp2AaXQi7a";

  return (
    <section className="py-[2.5rem] md:py-[3.5rem] bg-bg-cream" id="location" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        <div className="mb-[2rem] md:mb-[2.5rem] scroll-reveal text-center md:text-left">
          <p className="text-[0.85rem] font-semibold text-text-muted tracking-[0.05em] uppercase mb-[0.75rem]">
            Find Us
          </p>
          <h2 className="font-serif text-[2rem] md:text-[2.5rem] font-bold text-text-primary leading-[1.1] tracking-tight">
            Visit our office
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-[28px] md:rounded-[32px] overflow-hidden scroll-reveal">
          <div className="relative min-h-[280px] sm:min-h-[340px] md:min-h-[420px]">
            <img
              src="/assets/location.png"
              alt="HealthCareSolutions office building"
              className="absolute inset-0 w-full h-full object-cover object-center"
              />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

            <div className="absolute bottom-[1.25rem] left-[1.25rem] md:bottom-[1.5rem] md:left-[1.5rem] flex items-center gap-[12px]">
              <div className="w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <path d="M14 2C10.5 2 7 5 6 9C5 13 7 17 10 19C13 21 14 26 14 26C14 26 15 21 18 19C21 17 23 13 22 9C21 5 17.5 2 14 2Z" fill="#4A7C59" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-white text-[0.95rem] leading-tight">{LOCATION.name}</p>
                <p className="text-white/80 text-[0.8rem] mt-[2px]">Ghaziabad, Uttar Pradesh</p>
              </div>
            </div>
          </div>

          <div className="p-[1.75rem] md:p-[2.5rem] lg:p-[3rem] flex flex-col justify-center">
            <p className="text-[1rem] md:text-[1.05rem] text-text-secondary leading-[1.65] mb-[1.75rem] md:mb-[2rem]">
              Contact us for NABH accreditation, ROHINI registration, hospital empanelment, and TPA desk support.
            </p>

            <ul className="flex flex-col gap-[1.25rem] mb-[2rem]">
              <li className="flex items-start gap-[14px]">
                <span className="w-[40px] h-[40px] rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0 mt-[2px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="text-[0.75rem] font-bold uppercase tracking-wider text-text-muted mb-[4px]">Address</p>
                  <address className="not-italic text-[0.95rem] text-text-primary leading-[1.55] font-medium">
                    {LOCATION.addressLines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </address>
                </div>
              </li>

              <li className="flex items-start gap-[14px]">
                <span className="w-[40px] h-[40px] rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0 mt-[2px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <div>
                  <p className="text-[0.75rem] font-bold uppercase tracking-wider text-text-muted mb-[4px]">Office Hours</p>
                  <p className="text-[0.95rem] text-text-primary font-medium">{LOCATION.hours}</p>
                </div>
              </li>

              <li className="flex items-start gap-[14px]">
                <span className="w-[40px] h-[40px] rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0 mt-[2px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[0.75rem] font-bold uppercase tracking-wider text-text-muted mb-[4px]">Phone</p>
                  <a href={`tel:${LOCATION.phone.replace(/\s/g, "")}`} className="text-[0.95rem] text-text-primary font-medium hover:text-brand transition-colors">
                    {LOCATION.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-[14px]">
                <span className="w-[40px] h-[40px] rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0 mt-[2px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <div>
                  <p className="text-[0.75rem] font-bold uppercase tracking-wider text-text-muted mb-[4px]">Email</p>
                  <a href={`mailto:${LOCATION.email}`} className="text-[0.95rem] text-text-primary font-medium break-all hover:text-brand transition-colors">
                    {LOCATION.email}
                  </a>
                </div>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-[12px]">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-[8px] px-[22px] py-[11px] rounded-full bg-brand text-white text-[0.95rem] font-medium hover:bg-brand-dark transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get directions
              </a>
              <Link
                href="/?cta=open"
                scroll={false}
                className="inline-flex items-center justify-center gap-[8px] px-[22px] py-[11px] rounded-full border border-black/10 bg-white text-text-primary text-[0.95rem] font-medium hover:bg-black/5 transition-colors duration-200"
              >
                Book a visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
