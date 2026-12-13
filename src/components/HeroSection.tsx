import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { KoalaMascot } from './BrandMark';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F7F8F2] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Headline, Copy, Primary & Secondary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-4 text-sm font-medium tracking-wide text-[#6B8B81]">
            FindMyKOL — Influencer Marketing Platform
          </p>

          <h1
            className="font-display font-bold tracking-tight text-[#22393C] [text-wrap:balance]"
            style={{
              fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)',
              lineHeight: 1.08,
            }}
          >
            Find the Right Voice.
            <br />
            Make an Impact.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#46707E] sm:text-lg">
            Discover the right Key Opinion Leaders, analyze their performance,
            compare collaboration rates, and build meaningful partnerships with
            FindMyKOL.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#discover-kol"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#22393C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_20px_-6px_rgba(34,57,60,0.35)] transition-all duration-150 hover:bg-[#2E4B4F] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22393C]"
            >
              <span>Find Your KOL</span>
              <ArrowRight className="h-4 w-4 text-[#F2D46B]" aria-hidden="true" />
            </a>

            <a
              href="#features"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#CCCDB9] bg-white px-6 py-3 text-sm font-semibold text-[#22393C] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#6B8B81] hover:bg-[#F1F3EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22393C]"
            >
              Explore Features
            </a>
          </div>

          <p className="mt-6 text-sm font-medium text-[#6B8B81]">
            Discover creators. Compare with confidence.
          </p>
        </motion.div>

        {/* Right Column: Official FindMyKOL Koala Mascot with Soft Sage Circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]">
            {/* Outer subtle Morning Clay orbital ring */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-[#CCCDB9]/75"
            />

            {/* Soft Sage circular backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-[#AFBB98]/45"
            />

            {/* Fresh soft yellow accent arc */}
            <div
              aria-hidden="true"
              className="absolute right-8 top-8 h-20 w-20 rounded-full bg-[#F2D46B]/45 blur-[1px]"
            />

            {/* Soft grounded shadow beneath the floating mascot */}
            <div
              aria-hidden="true"
              className="absolute bottom-5 h-5 w-44 rounded-full bg-[#22393C]/10 blur-md"
            />

            {/* Floating Official Koala Mascot */}
            <div className="animate-koala-float relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-5">
              <KoalaMascot className="h-full w-full max-h-[370px] max-w-[370px] drop-shadow-[0_14px_24px_rgba(34,57,60,0.12)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
