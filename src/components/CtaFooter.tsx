import { ArrowRight, Mail } from 'lucide-react';
import { APP_URL } from '../data/landingData';
import { FindMyKolLogo } from './BrandMark';

interface FooterProps {
  onOpenContact: () => void;
}

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#22393C] py-20 sm:py-24"
    >
      {/* Subtle organic Sage & soft yellow background circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#AFBB98]/20 bg-[#AFBB98]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#F2D46B]/8"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-wide text-[#AFBB98]">
          Ready to Plan Your Next Campaign?
        </p>

        <h2
          id="cta-heading"
          className="mt-3 font-display font-bold tracking-tight text-white [text-wrap:balance]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1.1 }}
        >
          Your KOL, Your Call.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#CCCDB9] sm:text-lg">
          Make your next influencer collaboration a smarter and more confident
          decision.
        </p>

        <div className="mt-9 flex justify-center">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#F2D46B] px-7 py-3.5 text-sm font-bold text-[#22393C] whitespace-nowrap shrink-0 shadow-[0_10px_25px_-8px_rgba(242,212,107,0.4)] transition-all duration-150 hover:bg-[#F6DE85] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2D46B]"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="border-t border-[#CCCDB9]/75 bg-[#F7F8F2] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22393C]"
            >
              <FindMyKolLogo />
            </a>
            <p className="mt-3 font-display text-sm font-semibold text-[#22393C]">
              Your KOL, Your Call.
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#46707E]">
              Influencer discovery, performance analytics, rate card comparison,
              and collaboration tracking in one calm workspace.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-wide text-[#22393C]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#46707E]">
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#discover-kol"
                  className="transition-colors hover:text-[#22393C]"
                >
                  Discover KOL
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="transition-colors hover:text-[#22393C]"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#22393C]">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-[#22393C]">
              Features
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#46707E]">
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  KOL Discovery
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  Performance Analytics
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  Sentiment Analysis
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  Fake Audience Detection
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  KOL Comparison & Shortlist
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-[#22393C]">
                  Campaign Monitoring
                </a>
              </li>
            </ul>
          </div>

          {/* About Us & Contact */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-[#22393C]">
              About Us & Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#46707E]">
              <li>
                <a href="#about" className="transition-colors hover:text-[#22393C]">
                  Our Mission
                </a>
              </li>
              <li>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#22393C]"
                >
                  Access Platform
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 text-left transition-colors hover:text-[#22393C] cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5 text-[#6B8B81]" aria-hidden="true" />
                  <span>Contact Team</span>
                </button>
              </li>
              <li className="text-xs text-[#6B8B81]">hello@findmykol.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#CCCDB9]/70 pt-6 text-xs text-[#6B8B81] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} FindMyKOL. All rights reserved.</p>
          <p>Your KOL, Your Call.</p>
        </div>
      </div>
    </footer>
  );
}
