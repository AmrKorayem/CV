import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DownloadCvButton } from './DownloadCvButton';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#121417]/92 backdrop-blur-md border-b border-[#C5C9CE]/18 shadow-[0_8px_32px_-16px_rgba(0,0,0,0.8)]'
          : 'bg-[#121417]/82 backdrop-blur-md border-b border-[#C5C9CE]/10'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          aria-label="Amr Korayem home"
          className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-90"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13.5px] font-medium tracking-[0.02em] text-[#C5C9CE]/85 transition-colors duration-200 hover:text-[#F8F9FA] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[#F8F9FA] to-[#8E959E] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <DownloadCvButton
            label="Download CV"
            className="metallic-surface hidden sm:inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold tracking-[0.01em] text-[#121417] shadow-sm transition-transform duration-200 hover:-translate-y-px whitespace-nowrap shrink-0 cursor-pointer"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#C5C9CE]/20 bg-[#23272E]/80 text-[#F8F9FA] transition-colors hover:border-[#C5C9CE]/40"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#C5C9CE]/12 bg-[#121417]/98 backdrop-blur-lg">
          <nav aria-label="Mobile" className="mx-auto flex max-w-[1200px] flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center border-b border-[#C5C9CE]/8 text-[15px] font-medium text-[#C5C9CE] transition-colors hover:text-[#F8F9FA]"
              >
                {link.label}
              </a>
            ))}
            <DownloadCvButton
              label="Download CV (PDF)"
              iconClassName="h-4 w-4 shrink-0"
              onAfterClick={handleLinkClick}
              className="metallic-surface mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold text-[#121417] cursor-pointer"
            />
          </nav>
        </div>
      )}
    </header>
  );
}
