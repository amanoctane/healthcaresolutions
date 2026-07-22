export default function Partners() {
  return (
    <section className="py-[1.5rem] md:py-[2.5rem] bg-bg-cream">
      <div className="max-w-[1240px] px-[20px] md:px-[24px] mx-auto flex flex-col md:flex-row items-center gap-[1.5rem] md:gap-[2.5rem] justify-center md:justify-between border-y border-border-light py-[2rem] md:py-[2.5rem]">
        
        <p className="text-[0.75rem] font-semibold text-text-muted tracking-[0.05em] uppercase whitespace-nowrap text-center md:text-left">
          PROUD TO PARTNER WITH
        </p>

        <div className="flex items-center justify-center gap-[2rem] md:gap-[3.5rem] flex-wrap text-text-primary [&>a]:opacity-40 [&>a]:grayscale [&>a]:transition-all [&>a]:duration-300 [&>a:hover]:opacity-100 [&>a:hover]:grayscale-0">
          <a href="https://www.apollohospitals.com" target="_blank" rel="noopener" className="leading-[1] inline-flex items-center" style={{ fontWeight: 800, letterSpacing: '-1px', fontSize: '1.1rem' }}>Apollo</a>
          <a href="https://www.bajajallianz.com" target="_blank" rel="noopener" className="leading-[1] inline-flex items-center transition-colors duration-150 hover:text-brand" style={{ fontWeight: 600, fontSize: '1.1rem' }}>Bajaj Allianz</a>
          <a href="https://www.hdfcergo.com" target="_blank" rel="noopener" className="leading-[1] inline-flex items-center transition-colors duration-150 hover:text-brand" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
            HDFC <span style={{ fontWeight: 400, fontSize: '.9rem' }} className="ml-1">ERGO</span>
          </a>
          <a href="https://www.icicilombard.com" target="_blank" rel="noopener" className="leading-[1] inline-flex items-center transition-colors duration-150 hover:text-brand" style={{ fontWeight: 500, fontSize: '1.1rem', letterSpacing: '0.5px' }}>ICICI Lombard</a>
          <a href="https://www.starhealth.in" target="_blank" rel="noopener" className="leading-[1] inline-flex items-center transition-colors duration-150 hover:text-brand" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Star Health</a>
          <a href="https://uiic.co.in" target="_blank" rel="noopener" className="leading-[1] inline-flex items-center transition-colors duration-150 hover:text-brand" style={{ fontWeight: 600, fontSize: '1rem' }}>United India</a>
        </div>

      </div>
    </section>
  );
}
