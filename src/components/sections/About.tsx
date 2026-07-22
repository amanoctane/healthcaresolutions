"use client";

export default function About() {

  const sectionRef = (node: HTMLElement | null) => {
    if (!node) return;
    // Scroll reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, { threshold: 0.05 });

    const animatedElements = node.querySelectorAll(".scroll-reveal");
    animatedElements.forEach(el => revealObserver.observe(el));

    // Stats counter logic matching vanila JS
    let countersAnimated = false;
    const counters = node.querySelectorAll("[data-count]");
    
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          setCounters(counters);
          countObserver.disconnect();
        }
      });
    }, { threshold: 0.1 });
    
    counters.forEach(c => countObserver.observe(c));
  };

  function setCounters(counters: NodeListOf<Element>) {
    counters.forEach(counter => {
      const cElement = counter as HTMLElement;
      const targetAttr = cElement.getAttribute("data-count");
      if (!targetAttr) return;
      
      const target = parseFloat(targetAttr);
      const isDecimal = target % 1 !== 0;
      const duration = 1600;
      const startTime = performance.now();

      function updateCounter(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - (1 - progress) * (1 - progress);
        const current = eased * target;

        if (isDecimal) {
          cElement.textContent = current.toFixed(1);
        } else {
          cElement.textContent = Math.floor(current).toLocaleString();
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          if (isDecimal) {
            cElement.textContent = target.toFixed(1);
          } else {
            cElement.textContent = target.toLocaleString();
          }
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  return (
    <section className="py-[3.5rem] md:py-[5rem] bg-bg-cream border-b border-border-light" id="about" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        
        <div className="mb-[3rem] scroll-reveal text-center md:text-left">
          <h2 className="text-[1.5rem] md:text-[2rem] font-semibold text-text-primary tracking-[-0.02em] leading-tight mb-0">
            Protect your hospital with
          </h2>
          <h2 className="font-serif text-[1.5rem] md:text-[2rem] font-normal text-text-primary mt-[-4px]">
            <em>HealthCareSolutions</em>
          </h2>
        </div>

        {/* Founder Quote Card */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-3xl p-[1.75rem] md:p-[2.5rem] gap-[1.5rem] md:gap-[2.5rem] items-center text-center md:text-left mb-[3rem] scroll-reveal">
          <div className="w-[140px] h-[175px] md:w-[200px] md:h-[240px] rounded-2xl overflow-hidden mx-auto md:mx-0 shrink-0">
            <img src="/assets/founder.png" alt="Rajesh Sikarwar, Founder" className="w-full h-full object-cover" />
          </div>
          <div className="max-w-[550px] mx-auto md:mx-0">
            <p className="text-[1rem] md:text-[1.05rem] text-text-secondary leading-[1.6] md:leading-[1.7] mb-[2.25rem] md:mb-[2rem] font-medium tracking-[-0.01em]">
               We are India&apos;s premier healthcare compliance consultancy, dedicated to fortifying the operational resilience of modern hospitals. From attaining prestigious NABH accreditations and ensuring swift ROHINI registrations to establishing strategic TPA empanelments and managing full-cycle claim desks, we orchestrate the intricacies of regulatory excellence, enabling your team to remain entirely devoted to clinical care.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-[12px]">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none"><path d="M14 2C10.5 2 7 5 6 9C5 13 7 17 10 19C13 21 14 26 14 26C14 26 15 21 18 19C21 17 23 13 22 9C21 5 17.5 2 14 2Z" fill="#4A7C59"/></svg>
              <div className="flex flex-col">
                <span className="font-bold text-[0.95rem] text-text-primary">Rajesh Sikarwar</span>
                <span className="text-[0.85rem] text-text-muted">Founder</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row justify-start gap-[2.5rem] md:gap-[4rem] mt-0 scroll-reveal">
          
          <div className="flex flex-col items-center md:items-start pb-[1rem] md:pb-0">
            <div className="flex items-baseline gap-0">
              <span className="text-[2rem] md:text-[2.2rem] font-[800] text-text-primary leading-[1] tracking-[-0.03em]" data-count="500">0</span>
              <span className="text-[2rem] md:text-[2.2rem] font-[800] text-text-primary leading-[1]">+</span>
            </div>
            <span className="text-[0.75rem] md:text-[0.85rem] text-text-muted mt-[8px] font-medium uppercase tracking-[0.05em]">Hospitals Served</span>
          </div>

          <div className="flex flex-col items-center md:items-start md:px-0 pb-[1rem] md:pb-0">
            <div className="flex items-baseline gap-0">
              <span className="text-[1.4rem] md:text-[1.5rem] font-[800] text-text-primary leading-[1] whitespace-nowrap pt-[4px] md:pt-[8px]">Verified & Trusted</span>
            </div>
            <span className="text-[0.75rem] md:text-[0.85rem] text-text-muted mt-[12px] font-medium uppercase tracking-[0.05em]">IRDAI Compliant</span>
          </div>

          <div className="flex flex-col items-center md:items-start md:px-0 pb-[1rem] md:pb-0">
            <div className="flex items-baseline gap-0">
              <span className="text-[2rem] md:text-[2.2rem] font-[800] text-text-primary leading-[1] tracking-[-0.03em]" data-count="20">0</span>
              <span className="text-[2rem] md:text-[2.2rem] font-[800] text-text-primary leading-[1]">+</span>
            </div>
            <span className="text-[0.75rem] md:text-[0.85rem] text-text-muted mt-[8px] font-medium uppercase tracking-[0.05em]">Consulting Experts</span>
          </div>

        </div>

      </div>
    </section>
  );
}
