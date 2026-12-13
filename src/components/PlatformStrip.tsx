import { PlatformIcon } from './BrandMark';
import type { SocialPlatform } from '../data/landingData';

const PLATFORMS: { name: SocialPlatform; focus: string }[] = [
  { name: 'Instagram', focus: 'Reels, Stories & Creator Feeds' },
  { name: 'TikTok', focus: 'Short-Form Video & Trends' },
  { name: 'YouTube', focus: 'Long-Form Reviews & Shorts' },
];

export function PlatformStrip() {
  return (
    <section
      aria-label="Supported social media platforms"
      className="border-y border-[#CCCDB9]/70 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-md">
          <h2 className="font-display text-lg font-semibold tracking-tight text-[#22393C] sm:text-xl [text-wrap:balance]">
            One Platform to Discover Creators Across Social Media.
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:w-auto lg:gap-8">
          {PLATFORMS.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3.5 rounded-xl border border-[#CCCDB9]/60 bg-[#F7F8F2]/60 px-4 py-3 transition-colors duration-150 hover:border-[#AFBB98] hover:bg-[#F7F8F2]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#22393C]/6 text-[#22393C]">
                <PlatformIcon platform={item.name} className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold text-[#22393C]">
                  {item.name}
                </div>
                <div className="truncate text-xs text-[#6B8B81]">
                  {item.focus}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
