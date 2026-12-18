import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onApplyClick: () => void;
}

const NAV_LINKS = [
  { label: 'Committees', href: '#committees' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Secretariat', href: '#secretariat' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onApplyClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#030303]/85 backdrop-blur-md border-b border-white/[0.08]">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]/60 rounded-sm"
        >
          CGUMUN
        </a>

        {/* Zone 2: 4 clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-normal text-[#A19D94]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4F1EA] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#F4F1EA]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]/60 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onApplyClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#F4F1EA] px-5 py-2 text-xs font-semibold text-[#050505] hover:bg-white transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F4F1EA] hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050505] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-2 text-sm text-[#C7C2B8] hover:text-[#F4F1EA] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onApplyClick();
              }}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#F4F1EA] px-5 py-2.5 text-xs font-semibold text-[#050505]"
            >
              Apply as Delegate
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
