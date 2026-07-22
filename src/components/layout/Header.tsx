"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Scroll Spy Logic
      const sections = ["about", "services", "testimonials", "contact"];
      const spyY = scrollY + 150;
      
      let currentActive = "";
      if (spyY <= 500) {
        currentActive = "home";
      } else {
        sections.forEach((id) => {
          const section = document.getElementById(id);
          if (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (spyY >= sectionTop && spyY < sectionTop + sectionHeight) {
              currentActive = id;
            }
          }
        });
      }
      
      setActiveSection(currentActive);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] p-[12px_20px] md:p-[16px_24px]">
      <div 
        className={`max-w-[1240px] mx-auto h-[64px] bg-white/60 backdrop-blur-[20px] rounded-[100px] transition-all duration-300 ${isScrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-black/5" : "shadow-[0_4px_24px_rgba(0,0,0,0.02)]"}`}
      >
        <nav className="flex items-center justify-between h-full px-[24px] md:px-[32px] gap-4 md:gap-8">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 transition-opacity duration-150 hover:opacity-80">
            <svg className="w-[24px] h-[24px] md:w-[28px] md:h-[28px]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2C10.5 2 7 5 6 9C5 13 7 17 10 19C13 21 14 26 14 26C14 26 15 21 18 19C21 17 23 13 22 9C21 5 17.5 2 14 2Z" fill="#4A7C59"/>
              <path d="M14 8C12.5 8 11 9.5 10.5 11.5C10 13.5 11 15.5 12.5 16.5C14 17.5 14 20 14 20C14 20 14 17.5 15.5 16.5C17 15.5 18 13.5 17.5 11.5C17 9.5 15.5 8 14 8Z" fill="#6B9F78"/>
            </svg>
            <span className="font-serif font-bold text-[1.05rem] sm:text-[1.2rem] md:text-[1.45rem] text-[#1A1A1A] tracking-[-0.04em] relative top-[-1px] truncate max-w-[190px] sm:max-w-none">
              HealthCareSolutions
            </span>
          </Link>

          {/* Mobile Backdrop Overlay */}
          {isMobileMenuOpen && (
            <div 
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] md:hidden transition-opacity duration-300 rounded-[100px]"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}

          {/* Desktop Nav List */}
          <ul className={`fixed md:static top-0 right-0 w-[min(320px,85vw)] md:w-auto h-screen md:h-auto bg-white md:bg-transparent flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-2 pt-[96px] md:pt-0 px-7 md:px-0 shadow-[-4px_0_30px_rgba(0,0,0,0.08)] md:shadow-none transition-transform duration-400 md:translate-x-0 overflow-y-auto md:overflow-visible z-[1001] ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-[100%]"
          }`}>
            <li className="w-full md:w-auto border-b border-border-light md:border-none">
              <Link href="#home" className={`flex justify-between w-full md:w-auto items-center px-0 py-4 md:py-[8px] md:px-[16px] text-[0.95rem] whitespace-nowrap rounded-[100px] transition-all duration-300 hover:text-text-primary hover:bg-black/5 ${activeSection === "home" ? "text-text-primary bg-black/5 font-semibold" : "font-medium text-text-secondary"}`} onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className="w-full md:w-auto border-b border-border-light md:border-none">
              <Link href="#about" className={`flex justify-between w-full md:w-auto items-center px-0 py-4 md:py-[8px] md:px-[16px] text-[0.95rem] whitespace-nowrap rounded-[100px] transition-all duration-300 hover:text-text-primary hover:bg-black/5 ${activeSection === "about" ? "text-text-primary bg-black/5 font-semibold" : "font-medium text-text-secondary"}`} onClick={() => setIsMobileMenuOpen(false)}>
                About Us
              </Link>
            </li>
            <li className="w-full md:w-auto border-b border-border-light md:border-none relative group" onMouseEnter={() => setServicesDropdownOpen(true)} onMouseLeave={() => setServicesDropdownOpen(false)}>
              <div className={`flex justify-between w-full md:w-auto items-center gap-[6px] px-0 py-4 md:py-[8px] md:px-[16px] text-[0.95rem] whitespace-nowrap rounded-[100px] transition-all duration-300 hover:text-text-primary hover:bg-black/5 cursor-pointer ${activeSection === "services" ? "text-text-primary bg-black/5 font-semibold" : "font-medium text-text-secondary"}`}>
                Our Services
                <svg className={`transition-transform duration-250 mt-[2px] ${isServicesDropdownOpen ? "rotate-180" : ""}`} width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              
              {/* Dropdown Menu */}
              <ul className={`md:absolute top-[calc(100%+8px)] left-1/2 md:transform md:-translate-x-1/2 min-w-[240px] bg-white/80 backdrop-blur-2xl md:border border-white/50 rounded-[24px] md:p-[14px] md:shadow-[0_20px_40px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-400 overflow-hidden ${
                isServicesDropdownOpen ? "opacity-100 visible translate-y-0 max-h-[400px] pointer-events-auto" : "opacity-0 invisible md:translate-y-[16px] max-h-0 md:max-h-auto pointer-events-none"
              }`}>
                <li><Link href="#service-nabh" className="block p-[12px_20px] md:p-[10px_0] text-[0.9rem] font-medium text-text-secondary rounded-[10px] transition-all duration-150 hover:bg-black/5 hover:text-text-primary hover:translate-x-[4px]" onClick={() => setIsMobileMenuOpen(false)}>NABH Certifications</Link></li>
                <li><Link href="#service-rohini" className="block p-[12px_20px] md:p-[10px_0] text-[0.9rem] font-medium text-text-secondary rounded-[10px] transition-all duration-150 hover:bg-black/5 hover:text-text-primary hover:translate-x-[4px]" onClick={() => setIsMobileMenuOpen(false)}>ROHINI Registration</Link></li>
                <li><Link href="#service-empanelment" className="block p-[12px_20px] md:p-[10px_0] text-[0.9rem] font-medium text-text-secondary rounded-[10px] transition-all duration-150 hover:bg-black/5 hover:text-text-primary hover:translate-x-[4px]" onClick={() => setIsMobileMenuOpen(false)}>Hospital Empanelment</Link></li>
                <li><Link href="#service-tpa" className="block p-[12px_20px] md:p-[10px_0] text-[0.9rem] font-medium text-text-secondary rounded-[10px] transition-all duration-150 hover:bg-black/5 hover:text-text-primary hover:translate-x-[4px]" onClick={() => setIsMobileMenuOpen(false)}>TPA Desk Outsource</Link></li>
              </ul>
            </li>
            <li className="w-full md:w-auto border-b border-border-light md:border-none">
              <Link href="#testimonials" className={`flex justify-between w-full md:w-auto items-center px-0 py-4 md:py-[8px] md:px-[16px] text-[0.95rem] whitespace-nowrap rounded-[100px] transition-all duration-300 hover:text-text-primary hover:bg-black/5 ${activeSection === "testimonials" ? "text-text-primary bg-black/5 font-semibold" : "font-medium text-text-secondary"}`} onClick={() => setIsMobileMenuOpen(false)}>
                Testimonials
              </Link>
            </li>
            <li className="w-full md:w-auto border-b border-border-light md:border-none">
              <Link href="#contact" className={`flex justify-between w-full md:w-auto items-center px-0 py-4 md:py-[8px] md:px-[16px] text-[0.95rem] whitespace-nowrap rounded-[100px] transition-all duration-300 hover:text-text-primary hover:bg-black/5 ${activeSection === "contact" ? "text-text-primary bg-black/5 font-semibold" : "font-medium text-text-secondary"}`} onClick={() => setIsMobileMenuOpen(false)}>
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden flex flex-col gap-[5px] p-[4px] z-[1001]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className={`block w-[22px] h-[2px] bg-text-primary rounded-[2px] transition-transform duration-250 transform-origin-center ${isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""}`}></span>
            <span className={`block w-[22px] h-[2px] bg-text-primary rounded-[2px] transition-opacity duration-150 ${isMobileMenuOpen ? "opacity-0" : ""}`}></span>
            <span className={`block w-[22px] h-[2px] bg-text-primary rounded-[2px] transition-transform duration-250 transform-origin-center ${isMobileMenuOpen ? "translate-y-[-7px] -rotate-45" : ""}`}></span>
          </button>

        </nav>
      </div>
    </header>
  );
}
