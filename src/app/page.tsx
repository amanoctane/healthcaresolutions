import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import About from "@/components/sections/About";
import Team from "@/components/sections/Team";
import Services from "@/components/sections/Services";
import DarkSection from "@/components/sections/DarkSection";
import Testimonials from "@/components/sections/Testimonials";
import Registration from "@/components/sections/Registration";
import CTA from "@/components/sections/CTA";
import Location from "@/components/sections/Location";
import Modal from "@/components/ui/Modal";
import BackToTop from "@/components/ui/BackToTop";

export default async function Home({ searchParams }: { searchParams: Promise<{ cta?: string }> }) {
  const { cta } = await searchParams;
  const isModalOpen = cta === "open";

  return (
    <main className="min-h-screen bg-bg-cream flex flex-col font-sans text-text-primary">
      <Header />
      
      <div className="flex-1 w-full">
        <Hero />
        <Partners />
        <About />
        <Team />
        <Services />
        <DarkSection />
        <Testimonials />
        <Registration />
      </div>

      <CTA />
      <Location />
      <Footer />
      
      <Modal isOpen={isModalOpen} />
      <BackToTop />
    </main>
  );
}
