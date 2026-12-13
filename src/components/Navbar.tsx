import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { APP_URL } from '../data/landingData';
import { FindMyKolLogo } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'Discover KOL', href: '#discover-kol' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About Us', href: '#about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#CCCDB9]/70 bg-[#F7F8F2]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22393C]"
          aria-label="FindMyKOL Home"
        >
          <FindMyKolLogo />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#46707E]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#22393C] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#22393C] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22393C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Auth Actions + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg px-3.5 py-2 text-sm font-medium text-[#22393C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#ECEEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22393C]"
          >
            Login
          </a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#22393C] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#2F4D51] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22393C]"
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CCCDB9] bg-white text-[#22393C] transition-colors hover:bg-[#ECEEE4] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#CCCDB9]/70 bg-[#F7F8F2] px-4 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#22393C] transition-colors hover:bg-[#ECEEE4]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#CCCDB9]/70 pt-4">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#CCCDB9] bg-white px-4 py-2.5 text-sm font-medium text-[#22393C] transition-colors hover:bg-[#ECEEE4]"
            >
              Login
            </a>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#22393C] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2F4D51]"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
