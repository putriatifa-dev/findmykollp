import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  UserRound,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  APP_URL,
  DEMO_KOL_PROFILES,
  type DemoKolProfile,
  type SocialPlatform,
} from '../data/landingData';
import { PlatformIcon } from './BrandMark';

type FilterOption = 'All' | SocialPlatform;

export function DiscoverKolSection() {
  const [platformFilter, setPlatformFilter] = useState<FilterOption>('All');
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [showComparePreview, setShowComparePreview] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredProfiles =
    platformFilter === 'All'
      ? DEMO_KOL_PROFILES
      : DEMO_KOL_PROFILES.filter((p) => p.platform === platformFilter);

  const toggleShortlist = (id: string) => {
    setShortlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const offset = direction === 'left' ? -340 : 340;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const shortlistedProfiles = DEMO_KOL_PROFILES.filter((p) =>
    shortlistedIds.includes(p.id)
  );

  return (
    <section
      id="discover-kol"
      className="border-y border-[#CCCDB9]/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Platform Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6B8B81]">
              Creator Directory Preview · Demo Data
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-[#22393C] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
            >
              Meet the Creators Behind Your Next Campaign.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46707E] sm:text-base">
              Preview how FindMyKOL structures creator profiles, metrics, and
              rate cards. Entries below display labeled{' '}
              <span className="font-mono text-xs font-medium text-[#22393C]">
                DEMO DATA
              </span>{' '}
              and{' '}
              <span className="font-mono text-xs font-medium text-[#22393C]">
                DATA UNAVAILABLE
              </span>{' '}
              placeholders in place of live influencer accounts.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Functional Platform Filter Tabs */}
            <div
              role="group"
              aria-label="Filter creators by social media platform"
              className="inline-flex items-center gap-1 rounded-xl border border-[#CCCDB9]/80 bg-[#F7F8F2] p-1"
            >
              {(['All', 'Instagram', 'TikTok', 'YouTube'] as FilterOption[]).map(
                (tab) => {
                  const isActive = platformFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setPlatformFilter(tab)}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#22393C] text-white shadow-sm'
                          : 'text-[#46707E] hover:text-[#22393C]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                }
              )}
            </div>

            {/* Desktop Horizontal Track Navigation */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll creator cards left"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CCCDB9] bg-white text-[#22393C] transition-colors hover:bg-[#F7F8F2] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll creator cards right"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CCCDB9] bg-white text-[#22393C] transition-colors hover:bg-[#F7F8F2] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable KOL Cards */}
        <div
          ref={trackRef}
          className="kol-scroll-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5"
        >
          {filteredProfiles.map((kol) => (
            <KolPreviewCard
              key={kol.id}
              kol={kol}
              isShortlisted={shortlistedIds.includes(kol.id)}
              onToggleShortlist={() => toggleShortlist(kol.id)}
            />
          ))}
        </div>

        {/* Interactive Shortlist & Comparison Summary (when user shortlists 1+ demo creators) */}
        {shortlistedProfiles.length > 0 && (
          <div className="mt-6 rounded-2xl border border-[#AFBB98] bg-[#F7F8F2] p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-sm font-semibold text-[#22393C]">
                  Shortlist Preview ({shortlistedProfiles.length} selected · DEMO DATA)
                </p>
                <p className="mt-0.5 text-xs text-[#46707E]">
                  {shortlistedProfiles.map((p) => p.displayName).join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowComparePreview((prev) => !prev)}
                  className="min-h-[40px] rounded-xl border border-[#CCCDB9] bg-white px-4 py-2 text-xs font-semibold text-[#22393C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ECEEE4] cursor-pointer"
                >
                  {showComparePreview ? 'Hide Comparison' : 'Compare Selected'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShortlistedIds([]);
                    setShowComparePreview(false);
                  }}
                  className="min-h-[40px] rounded-xl px-3 py-2 text-xs font-medium text-[#46707E] whitespace-nowrap shrink-0 transition-colors hover:text-[#22393C] cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {showComparePreview && (
              <div className="mt-4 overflow-x-auto border-t border-[#CCCDB9]/70 pt-4">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#CCCDB9]/70 text-[#6B8B81]">
                      <th className="pb-2 font-medium">Demo Profile</th>
                      <th className="pb-2 font-medium">Platform</th>
                      <th className="pb-2 font-medium">Country</th>
                      <th className="pb-2 font-medium">Followers</th>
                      <th className="pb-2 font-medium">Engagement</th>
                      <th className="pb-2 font-medium">Est. Rate Card</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CCCDB9]/50 text-[#22393C]">
                    {shortlistedProfiles.map((p) => (
                      <tr key={p.id}>
                        <td className="py-2.5 font-medium">{p.displayName}</td>
                        <td className="py-2.5">{p.platform}</td>
                        <td className="py-2.5">{p.country}</td>
                        <td className="py-2.5 font-mono tabular-nums">
                          {p.followers}
                        </td>
                        <td className="py-2.5 font-mono tabular-nums">
                          {p.engagementRate}
                        </td>
                        <td className="py-2.5 font-mono tabular-nums">
                          {p.estimatedRateCard}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Section Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#CCCDB9]/60 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-[#46707E]">
            Access verified creator directories, rate card benchmarks, and
            full audience diagnostics inside the app.
          </p>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#22393C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#2E4B4F] hover:-translate-y-0.5"
          >
            <span>Explore All KOLs</span>
            <ArrowRight className="h-4 w-4 text-[#F2D46B]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function KolPreviewCard({
  kol,
  isShortlisted,
  onToggleShortlist,
}: {
  kol: DemoKolProfile;
  isShortlisted: boolean;
  onToggleShortlist: () => void;
}) {
  return (
    <article className="flex w-[290px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#CCCDB9]/85 bg-[#F7F8F2]/55 p-5 shadow-[0_6px_20px_-8px_rgba(34,57,60,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#AFBB98] hover:bg-white sm:w-[315px]">
      <div>
        {/* Quiet Unboxed Label + Platform */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wide text-[#46707E]">
            {kol.dataStatus}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22393C]">
            <PlatformIcon platform={kol.platform} className="h-4 w-4 text-[#46707E]" />
            {kol.platform}
          </span>
        </div>

        {/* Avatar & Creator Identity */}
        <div className="mt-4 flex items-center gap-3.5">
          {kol.hasPhotoPlaceholder ? (
            <div
              className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border border-[#CCCDB9] text-[#22393C]"
              style={{ backgroundColor: kol.avatarTint }}
              aria-label={`Demo avatar placeholder for ${kol.displayName}`}
            >
              <span className="font-display text-sm font-bold leading-none">
                {kol.avatarInitials}
              </span>
              <span className="mt-0.5 font-mono text-[8px] uppercase text-[#46707E]">
                Demo
              </span>
            </div>
          ) : (
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-dashed border-[#6B8B81] bg-[#ECEEE4] text-[#6B8B81]"
              aria-label="Profile photo unavailable"
            >
              <UserRound className="h-5 w-5" aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-semibold text-[#22393C]">
              {kol.displayName}
            </h3>
            {kol.verifiedUsername ? (
              <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-[#46707E]">
                <span className="truncate">{kol.verifiedUsername}</span>
                <BadgeCheck
                  className="h-3.5 w-3.5 shrink-0 text-[#6B8B81]"
                  aria-label="Demo verified username"
                />
              </p>
            ) : (
              <p className="mt-0.5 truncate font-mono text-[11px] text-[#6B8B81]">
                Username: DATA UNAVAILABLE
              </p>
            )}
          </div>
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#46707E]">
          <span>{kol.niche}</span>
          <span aria-hidden="true">·</span>
          <span>{kol.country}</span>
        </div>

        {/* Tabular Metrics */}
        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#CCCDB9]/70 pt-4">
          <div>
            <dt className="text-[11px] text-[#6B8B81]">Followers</dt>
            <dd
              className={`mt-0.5 font-mono text-sm font-medium tabular-nums ${
                kol.followers === 'DATA UNAVAILABLE'
                  ? 'text-[11px] text-[#6B8B81]'
                  : 'text-[#22393C]'
              }`}
            >
              {kol.followers}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#6B8B81]">Engagement Rate</dt>
            <dd
              className={`mt-0.5 font-mono text-sm font-medium tabular-nums ${
                kol.engagementRate === 'DATA UNAVAILABLE'
                  ? 'text-[11px] text-[#6B8B81]'
                  : 'text-[#22393C]'
              }`}
            >
              {kol.engagementRate}
            </dd>
          </div>
        </dl>

        <div className="mt-3 text-xs text-[#6B8B81]">
          <span>Rate Card: </span>
          <span className="font-mono font-medium tabular-nums text-[#22393C]">
            {kol.estimatedRateCard}
          </span>
        </div>
      </div>

      {/* Card Interactive Action */}
      <div className="mt-5 flex items-center justify-between border-t border-[#CCCDB9]/60 pt-3.5">
        <span className="truncate text-[11px] text-[#6B8B81]">
          {kol.audienceHealthLabel}
        </span>
        <button
          type="button"
          onClick={onToggleShortlist}
          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            isShortlisted
              ? 'bg-[#22393C] text-[#F2D46B]'
              : 'border border-[#CCCDB9] bg-white text-[#22393C] hover:border-[#6B8B81]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
        </button>
      </div>
    </article>
  );
}
