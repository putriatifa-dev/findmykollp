import {
  BarChart3,
  CalendarCheck2,
  GitCompareArrows,
  MessageSquareHeart,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FEATURES_LIST, type FeatureItem } from '../data/landingData';

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const iconProps = { className: 'h-5 w-5 text-[#22393C]', strokeWidth: 1.8 };
  switch (name) {
    case 'search':
      return <Search {...iconProps} />;
    case 'barChart':
      return <BarChart3 {...iconProps} />;
    case 'messageHeart':
      return <MessageSquareHeart {...iconProps} />;
    case 'shieldCheck':
      return <ShieldCheck {...iconProps} />;
    case 'gitCompare':
      return <GitCompareArrows {...iconProps} />;
    case 'calendarCheck':
      return <CalendarCheck2 {...iconProps} />;
  }
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-[#F7F8F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#6B8B81]">
            Platform Capabilities
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-[#22393C] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
          >
            Everything You Need to Find Your Perfect KOL.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#46707E]">
            Built for brands, digital marketers, and social media strategists to
            evaluate creators beyond surface-level follower counts.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_LIST.map((feature, index) => (
            <motion.article
              key={feature.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-[#CCCDB9]/80 bg-white p-7 shadow-[0_6px_22px_-8px_rgba(34,57,60,0.07)] transition-all duration-200 hover:-translate-y-1 hover:border-[#AFBB98] hover:shadow-[0_14px_28px_-10px_rgba(34,57,60,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#AFBB98]/25 transition-colors duration-200 group-hover:bg-[#F2D46B]/45">
                    <FeatureIcon name={feature.iconName} />
                  </div>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#6B8B81]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-[#22393C]">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#46707E]">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#CCCDB9]/50 pt-4 text-xs font-medium text-[#6B8B81]">
                {feature.metricHint}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
