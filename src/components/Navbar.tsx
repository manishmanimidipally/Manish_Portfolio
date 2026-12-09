import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? 'border-brown-border bg-[#EDE2D0]/95 shadow-card backdrop-blur-md'
          : 'border-hairline bg-[#F0E6D6]/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-brown-dark focus-visible:ring-offset-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brown-dark bg-brown-dark font-mono text-xs font-semibold text-card shadow-sm transition-colors group-hover:bg-brown">
            MM
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-espresso sm:text-base">
            Mamidipally Manish
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] ${
                  isActive
                    ? 'border-[#8B5E3C] bg-[#DFC3A0] text-[#172033] shadow-sm'
                    : 'border-transparent text-[#172033] hover:border-[#CBB8A0] hover:bg-[#FAF4E8]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.resumePath}
            download={PERSONAL_INFO.resumeFileName}
            className="hidden items-center gap-2 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-3.5 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-all duration-150 hover:border-[#6B4427] hover:bg-[#DDB282] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] focus-visible:ring-offset-2 active:scale-[0.98] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] p-2 text-[#172033] shadow-sm transition-colors hover:bg-[#EFE2D0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-[#172033]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 text-[#172033]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-brown-border bg-cream px-4 pb-5 pt-3 lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-[#8B5E3C] bg-[#DFC3A0] text-[#172033]'
                      : 'border-transparent text-[#172033] hover:border-[#CBB8A0] hover:bg-[#EFE2D0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-hairline pt-4">
            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFileName}
              onClick={handleNavClick}
              className="flex w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-4 py-2.5 text-sm font-semibold text-[#172033] shadow-sm transition-colors hover:bg-[#DDB282]"
            >
              <Download className="h-4 w-4 text-[#172033]" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
