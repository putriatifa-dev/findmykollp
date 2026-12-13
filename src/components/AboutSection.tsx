export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#CCCDB9]/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#6B8B81]">About FindMyKOL</p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-[#22393C] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)', lineHeight: 1.18 }}
          >
            Designed for Thoughtful Creator Partnerships.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-[#46707E] lg:col-span-7">
          <p>
            Choosing the right Key Opinion Leader shouldn’t rely on guesswork,
            scattered spreadsheets, or surface-level vanity metrics. FindMyKOL
            brings creator discovery, audience authenticity checks, rate card
            comparisons, and campaign monitoring together in one focused
            platform.
          </p>
          <p>
            Whether you are an in-house brand team, a digital marketing agency,
            or a social media strategist, FindMyKOL helps you evaluate voices
            that genuinely align with your audience and campaign goals.
          </p>

          <div className="grid grid-cols-1 gap-4 border-t border-[#CCCDB9]/70 pt-6 sm:grid-cols-3">
            <div>
              <div className="font-display text-sm font-semibold text-[#22393C]">
                Transparent Evaluation
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#6B8B81]">
                Clear engagement history and audience quality indicators.
              </p>
            </div>
            <div>
              <div className="font-display text-sm font-semibold text-[#22393C]">
                Rate Card Clarity
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#6B8B81]">
                Compare deliverables and collaboration budgets side by side.
              </p>
            </div>
            <div>
              <div className="font-display text-sm font-semibold text-[#22393C]">
                Focused Collaboration
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#6B8B81]">
                Organize shortlists and monitor campaigns from brief to wrap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
