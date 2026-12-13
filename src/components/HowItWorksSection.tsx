import { BarChart2, Compass, Handshake } from 'lucide-react';
import { motion } from 'motion/react';
import { WORKFLOW_STEPS } from '../data/landingData';

function StepIllustration({ step }: { step: string }) {
  if (step === '01') {
    return <Compass className="h-6 w-6 text-[#22393C]" strokeWidth={1.75} />;
  }
  if (step === '02') {
    return <BarChart2 className="h-6 w-6 text-[#22393C]" strokeWidth={1.75} />;
  }
  return <Handshake className="h-6 w-6 text-[#22393C]" strokeWidth={1.75} />;
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F7F8F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#6B8B81]">How It Works</p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-[#22393C] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
          >
            From Creator Search to Campaign Clarity in Three Steps.
          </h2>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          {/* Subtle connecting hairline across desktop steps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-9 hidden h-[1px] bg-[#CCCDB9] md:block"
          />

          {WORKFLOW_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col rounded-2xl border border-[#CCCDB9]/75 bg-white p-7 shadow-[0_6px_20px_-8px_rgba(34,57,60,0.06)]"
            >
              <div className="flex items-center justify-between">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFBB98]/35">
                  <StepIllustration step={item.step} />
                </div>
                <span className="rounded-lg bg-[#F2D46B]/45 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#22393C]">
                  {item.step}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#22393C]">
                {item.step} — {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#46707E]">
                {item.description}
              </p>

              <p className="mt-5 border-t border-[#CCCDB9]/55 pt-4 text-xs font-medium text-[#6B8B81]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
