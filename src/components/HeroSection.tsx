import { ArrowDownRight } from 'lucide-react';
import { CONFERENCE_METRICS } from '../data/munData';
import { AnimatedPodiumArtwork } from './AnimatedPodiumArtwork';

interface HeroSectionProps {
  onApplyClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({ onApplyClick, onExploreClick }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#030303] pt-6 pb-16 lg:pt-10 lg:pb-24">
      {/* Subtle architectural radial illumination behind the left podium artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[540px] w-[720px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,241,234,0.06)_0%,rgba(244,241,234,0.015)_42%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 lg:min-h-[600px]">
          {/* Left Visual Column — Full Uncropped 16:9 Artwork with Animated White Line Tracing */}
          <div className="relative lg:col-span-7 flex items-center justify-center">
            <AnimatedPodiumArtwork />
          </div>

          {/* Right Typographic Anchor Column */}
          <div className="lg:col-span-5 flex flex-col justify-center lg:pl-2">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E8A81] uppercase mb-5">
              15 Jan 2027
            </p>

            <h1 className="text-[clamp(2.5rem,4.4vw,4.1rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F4F1EA] text-balance">
              Diplomacy in a{' '}
              <span className="block sm:inline">
                <em className="font-serif italic font-normal text-[1.12em] tracking-[-0.01em] text-[#EFECE4]">
                  fragmented
                </em>{' '}
                order.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-[15px] leading-[1.65] text-[#9A958C]">
              Three days of rigorous debate, crisis simulation, and multilateral negotiation. Join
              350+ delegates across six specialized United Nations organs.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApplyClick}
                className="inline-flex items-center justify-center rounded-full bg-[#F4F1EA] px-7 py-3.5 text-sm font-semibold text-[#050505] hover:bg-white hover:-translate-y-0.5 transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                Apply as Delegate
              </button>

              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A0A0B] px-7 py-3.5 text-sm font-medium text-[#F4F1EA] hover:border-white/45 hover:bg-white/[0.04] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <span>Explore Committees</span>
                <ArrowDownRight className="h-4 w-4 text-[#A19D94]" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-width architectural conference metrics strip */}
        <div className="mt-14 lg:mt-20 border-t border-b border-white/[0.08]">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-white/[0.08] lg:divide-y-0 lg:divide-x">
            {CONFERENCE_METRICS.map((metric) => (
              <div key={metric.label} className="px-2 py-6 sm:px-6 lg:py-7 flex flex-col gap-1.5">
                <span className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-[#F4F1EA] tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs tracking-wide text-[#8E8A81]">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
