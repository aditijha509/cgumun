import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { COMMITTEES, type Committee, type OrganTrack } from '../data/munData';

interface CommitteesSectionProps {
  onSelectCommittee: (committee: Committee) => void;
}

const TRACKS: OrganTrack[] = [
  'All Organs',
  'General Assembly',
  'Security & Crisis',
  'Economic & Legal',
];

export function CommitteesSection({ onSelectCommittee }: CommitteesSectionProps) {
  const [activeTrack, setActiveTrack] = useState<OrganTrack>('All Organs');

  const filtered =
    activeTrack === 'All Organs'
      ? COMMITTEES
      : COMMITTEES.filter((c) => c.track === activeTrack);

  return (
    <section id="committees" className="bg-[#030303] py-20 lg:py-28 border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E8A81] uppercase">
              01. Specialized Organs
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
              Six chambers calibrated for substantive{' '}
              <em className="font-serif italic font-normal text-[#E5DFD3]">statecraft.</em>
            </h2>
          </div>

          {/* Interactive Track Filter */}
          <div
            role="tablist"
            aria-label="Filter committees by organ track"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.09] bg-[#0A0A0B] p-1 self-start lg:self-auto"
          >
            {TRACKS.map((track) => {
              const isActive = activeTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(track)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]/60 ${
                    isActive
                      ? 'bg-[#F4F1EA] text-[#050505]'
                      : 'text-[#9A958C] hover:text-[#F4F1EA]'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((committee) => {
            const spanWide = activeTrack === 'All Organs' && committee.featured;
            return (
              <article
                key={committee.id}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#080809] p-6 sm:p-8 transition-colors duration-150 hover:border-white/25 hover:bg-[#0D0D0F] ${
                  spanWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  {/* Unboxed Metadata Line (Zero Pills) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8A81]">
                    <span className="font-mono text-[#D6CFC2] font-medium">{committee.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{committee.track}</span>
                    <span aria-hidden="true">·</span>
                    <span>{committee.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{committee.delegates} Seats</span>
                  </div>

                  <h3 className="mt-4 text-xl sm:text-2xl font-medium tracking-tight text-[#F4F1EA]">
                    {committee.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A19D94]">
                    {committee.agenda}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#757168] truncate">{committee.chair}</span>
                  <button
                    type="button"
                    onClick={() => onSelectCommittee(committee)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F1EA] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]/60 rounded-sm"
                  >
                    <span>Read Mandate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A19D94] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
