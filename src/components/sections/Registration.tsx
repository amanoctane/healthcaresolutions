"use client";

import { useEffect, useState } from "react";

export default function Registration() {
  const [isPending, setIsPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showToast, setShowToast] = useState(false);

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

  // Handle Toast visibility on success
  useEffect(() => {
    if (success) {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setMessage("");
    setSuccess(false);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const service = formData.get("service") as string;
    const dob = formData.get("dob") as string;

    // Simple validation
    const newErrors: Record<string, string> = {};
    if (name.length < 2) newErrors.name = "Name must be at least 2 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email address";
    if (phone.length < 10) newErrors.phone = "Phone number must be at least 10 digits";
    if (!service) newErrors.service = "Please select a service";
    if (!dob) newErrors.dob = "Date of birth is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsPending(false);
      return;
    }

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE";
      
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          phone,
          service,
          dob,
          subject: `New registration: ${name} - ${service.toUpperCase()}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setMessage("Thank you! Your registration has been received and secured.");
        e.currentTarget.reset();
      } else {
        setSuccess(false);
        setMessage(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setSuccess(false);
      setMessage("Failed to submit. Please check your network connection.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section className="py-[4rem] md:py-[6rem] bg-bg-cream" id="registration" ref={sectionRef}>
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto">
        
        <div className="text-center mb-[2.5rem] md:mb-[3.5rem] scroll-reveal">
          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-text-primary tracking-[-0.02em] mb-[1rem]">Registration Desk</h2>
          <p className="text-[1rem] md:text-[1.05rem] text-text-secondary max-w-[500px] mx-auto">
            Quick and easy onboarding. Let us know what you need, and we’ll handle the rest.
          </p>
        </div>

        <div 
          className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl p-[2rem_1.5rem] md:p-[3rem] max-w-[800px] mx-auto shadow-[0_8px_30px_rgba(0,0,0,0.04)] scroll-reveal relative glass-spotlight"
          onMouseMove={handleMouseMove}
        >
          
          {/* Toast Notification */}
          {showToast && (
            <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 bg-[#4A7C59] text-white px-[24px] py-[12px] rounded-full shadow-lg font-medium text-[0.9rem] flex items-center gap-[8px] animate-in fade-in slide-in-from-top-4 duration-300 z-10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17L4 12"/></svg>
              {message}
            </div>
          )}

          <form className="flex flex-col gap-[1.5rem]" onSubmit={handleSubmit}>
            <fieldset disabled={isPending} className="flex flex-col gap-[1.5rem] border-none p-0 m-0">
            
            {/* Global Error Message */}
            {!success && message && (
              <div className="p-[12px_16px] bg-red-50 border border-red-100 text-red-600 rounded-[12px] text-[0.85rem] font-medium">
                {message}
              </div>
            )}

            {/* Row 1 */}
            <div className="flex flex-col md:flex-row gap-[1.5rem]">
              <div className="flex flex-col gap-[0.5rem] flex-1">
                <label htmlFor="reg-name" className="text-[0.85rem] font-semibold text-text-primary px-1">Full Name</label>
                <input 
                  type="text" 
                  id="reg-name" 
                  name="name" 
                  className={`p-[14px_18px] rounded-[16px] border font-sans text-[0.95rem] text-text-primary bg-white/40 backdrop-blur-sm transition-all duration-300 outline-none focus:border-brand/40 focus:bg-white focus:shadow-[0_0_20px_rgba(74,124,89,0.1)] ${errors.name ? 'border-red-300' : 'border-white/40'}`} 
                  placeholder="e.g. User" 
                  required 
                />
                {errors.name && <span className="text-red-500 text-[0.75rem] font-medium">{errors.name}</span>}
              </div>
              <div className="flex flex-col gap-[0.5rem] flex-1">
                <label htmlFor="reg-dob" className="text-[0.85rem] font-semibold text-text-primary px-1">Establishment / Birth Date</label>
                <input 
                  type="date" 
                  id="reg-dob" 
                  name="dob" 
                  className={`p-[14px_18px] rounded-[16px] border font-sans text-[0.95rem] text-text-primary bg-white/40 backdrop-blur-sm transition-all duration-300 outline-none focus:border-brand/40 focus:bg-white focus:shadow-[0_0_20px_rgba(74,124,89,0.1)] ${errors.dob ? 'border-red-300' : 'border-white/40'}`} 
                  required 
                />
                {errors.dob && <span className="text-red-500 text-[0.75rem] font-medium">{errors.dob}</span>}
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col gap-[0.5rem]">
              <label htmlFor="reg-service" className="text-[0.85rem] font-semibold text-text-primary px-1">Service Requested</label>
              <select 
                id="reg-service" 
                name="service" 
                className={`p-[14px_18px] rounded-[16px] border font-sans text-[0.95rem] text-text-primary bg-white/40 backdrop-blur-sm transition-all duration-300 outline-none focus:border-brand/40 focus:bg-white focus:shadow-[0_0_20px_rgba(74,124,89,0.1)] cursor-pointer appearance-none ${errors.service ? 'border-red-300' : 'border-white/40'}`} 
                required
                defaultValue=""
              >
                <option value="" disabled>Select a service</option>
                <option value="nabh">NABH Certification</option>
                <option value="rohini">ROHINI Registration</option>
                <option value="empanelment">Hospital Empanelment</option>
                <option value="tpa">TPA Desk Outsource</option>
              </select>
              {errors.service && <span className="text-red-500 text-[0.75rem] font-medium">{errors.service}</span>}
            </div>

            {/* Row 3 */}
            <div className="flex flex-col md:flex-row gap-[1.5rem]">
              <div className="flex flex-col gap-[0.5rem] flex-1">
                <label htmlFor="reg-email" className="text-[0.85rem] font-semibold text-text-primary px-1">Email Address</label>
                <input 
                  type="email" 
                  id="reg-email" 
                  name="email" 
                  className={`p-[14px_18px] rounded-[16px] border font-sans text-[0.95rem] text-text-primary bg-white/40 backdrop-blur-sm transition-all duration-300 outline-none focus:border-brand/40 focus:bg-white focus:shadow-[0_0_20px_rgba(74,124,89,0.1)] ${errors.email ? 'border-red-300' : 'border-white/40'}`} 
                  placeholder="care@hospital.com" 
                  required 
                />
                {errors.email && <span className="text-red-500 text-[0.75rem] font-medium">{errors.email}</span>}
              </div>
              <div className="flex flex-col gap-[0.5rem] flex-1">
                <label htmlFor="reg-phone" className="text-[0.85rem] font-semibold text-text-primary px-1">Phone Number</label>
                <input 
                  type="tel" 
                  id="reg-phone" 
                  name="phone" 
                  className={`p-[14px_18px] rounded-[16px] border font-sans text-[0.95rem] text-text-primary bg-white/40 backdrop-blur-sm transition-all duration-300 outline-none focus:border-brand/40 focus:bg-white focus:shadow-[0_0_20px_rgba(74,124,89,0.1)] ${errors.phone ? 'border-red-300' : 'border-white/40'}`} 
                  placeholder="+91 98765 43210" 
                  required 
                />
                {errors.phone && <span className="text-red-500 text-[0.75rem] font-medium">{errors.phone}</span>}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isPending}
              className={`mt-[1rem] self-start p-[16px_32px] text-[1rem] font-semibold bg-slate-900 text-white rounded-full shadow-lg shadow-slate-900/10 transition-all duration-400 hover:bg-black hover:-translate-y-[3px] hover:shadow-xl hover:shadow-slate-900/20 active:scale-[0.98] flex items-center gap-[12px] group ${isPending ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isPending ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Processing...
                </>
              ) : (
                <>
                  Submit Registration
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </>
              )}
            </button>
            </fieldset>
          </form>
        </div>

      </div>
    </section>
  );
}

