import Link from "next/link";

export default function Footer() {
  return (
    <footer className="h-[30px] flex items-center bg-bg-cream border-t border-black/5 text-[0.7rem] text-text-muted mt-auto overflow-hidden">
      <div className="max-w-[1240px] w-full px-[20px] md:px-[24px] mx-auto flex justify-between items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-[12px]">
          <span className="font-semibold text-text-primary tracking-tight">HealthCareSolutions</span>
          <span className="w-[1px] h-[10px] bg-black/10"></span>
          <p>&copy; 2026. India&apos;s Premier Hospital Consultancy.</p>
        </div>
        <div className="flex items-center gap-[12px]">
          <Link href="/portal-rs-99" className="w-[4px] h-[4px] rounded-full bg-black/10 hover:bg-brand transition-all duration-300" aria-label="Portal Entry"></Link>
          <span className="italic">Secure & NABH Compliant</span>
        </div>
      </div>
    </footer>
  );
}
