"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {

  const [activeTab, setActiveTab] = useState<"member" | "employee">("member");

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
    <section className="py-[4rem] md:py-[6rem] bg-bg-cream" id="testimonials" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        
        <div className="text-center mb-[2rem] md:mb-[2.5rem] scroll-reveal">
          <h2 className="text-[1.5rem] md:text-[2.5rem] font-bold tracking-[-0.02em] leading-[1.2] text-text-primary">
            Our members and employees<br className="hidden md:block" />love HealthCareSolutions
          </h2>
        </div>

        {/* Tabs Control */}
        <div className="flex justify-center gap-[0.5rem] md:gap-[1.5rem] mb-[3rem] scroll-reveal">
          <button 
            onClick={() => setActiveTab("member")}
            className={`relative px-[24px] py-[10px] rounded-[100px] text-[0.85rem] font-semibold tracking-[0.04em] uppercase transition-all duration-250 ${
              activeTab === "member" ? "text-text-primary" : "text-text-muted hover:text-text-primary"
            }`}
          >
            {activeTab === "member" && (
              <motion.div layoutId="tab-bg" className="absolute inset-0 bg-bg-light border border-border-light rounded-[100px] z-[-1]" />
            )}
            MEMBER REVIEWS
          </button>
          <button 
            onClick={() => setActiveTab("employee")}
            className={`relative px-[24px] py-[10px] rounded-[100px] text-[0.85rem] font-semibold tracking-[0.04em] uppercase transition-all duration-250 ${
              activeTab === "employee" ? "text-text-primary" : "text-text-muted hover:text-text-primary"
            }`}
          >
            {activeTab === "employee" && (
              <motion.div layoutId="tab-bg" className="absolute inset-0 bg-bg-light border border-border-light rounded-[100px] z-[-1]" />
            )}
            EMPLOYEE REVIEWS
          </button>
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-[1.5rem]"
            >
              {(activeTab === "member" ? memberReviews : employeeReviews).map((review, i) => (
                <div key={i} className="bg-white/60 backdrop-blur-xl p-[2rem_1.75rem] rounded-[24px] border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col transition-all duration-300 hover:bg-white/90 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-[2px]">
                  <div className="text-[#F59E0B] text-[1rem] mb-[1.25rem] tracking-[2px]">★★★★★</div>
                  <p className="text-[0.95rem] leading-[1.6] text-text-secondary mb-[1.5rem] flex-grow italic">
                    {review.text}
                  </p>
                  <div className="flex items-center gap-[0.75rem]">
                    <div className={`w-[40px] h-[40px] rounded-full shrink-0 ${review.avatarBg}`}></div>
                    <div className="flex flex-col">
                      <span className="font-bold text-[0.9rem] text-text-primary">{review.author}</span>
                      <span className="text-[0.8rem] text-brand">{review.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const memberReviews = [
  {
    text: "\"I've been a client of HealthCareSolutions for years, and their consultancy services are excellent. Their agents are knowledgeable and helpful, and their certification guidance is outstanding.\"",
    author: "Dr. Sharma",
    role: "Director, City Hospital",
    avatarBg: "bg-[#E8D5B7]"
  },
  {
    text: "\"I recently had to file a claim with our TPA, and I was impressed with how easy the process was. Rajesh's team made the process simple and stress-free. Highly recommended.\"",
    author: "Sunil K.",
    role: "Hospital Admin",
    avatarBg: "bg-[#B7C9E8]"
  },
  {
    text: "\"The NABH certification process felt daunting, but their step-by-step guidance made it seamless. Within 6 months we achieved full accreditation. Exceptional service.\"",
    author: "Amit Patel",
    role: "Admin Head, CarePlus",
    avatarBg: "bg-[#C9E8B7]"
  }
];

const employeeReviews = [
  {
    text: "\"I was in a complicated empanelment case, and the team was there every step of the way. They helped me through the process and I was able to get 5 TPA tie-ups in record time.\"",
    author: "Meera C.",
    role: "Healthcare Consultant",
    avatarBg: "bg-[#E8D5B7]"
  },
  {
    text: "\"I switched to HealthCareSolutions for my TPA desk management. I'm so glad I did. I save money on my operations, and their customer service is outstanding.\"",
    author: "Tyler M.",
    role: "Hospital Partner",
    avatarBg: "bg-[#B7C9E8]"
  },
  {
    text: "\"I needed a compliance partner for my small hospital, and HealthCareSolutions was my first choice. They helped me understand my coverage options and find the right policy for my needs.\"",
    author: "Laura R.",
    role: "Hospital Member",
    avatarBg: "bg-[#C9E8B7]"
  }
];
