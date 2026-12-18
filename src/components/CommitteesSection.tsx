import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { COMMITTEES, type Committee, type OrganTrack } from '../data/munData';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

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
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
              Six chambers calibrated for substantive{' '}
              <em className="font-serif italic font-normal text-[#E5DFD3]">statecraft.</em>
            </h2>
          </div>

          <Tabs
            value={activeTrack}
            onValueChange={(value) => setActiveTrack(value as OrganTrack)}
            className="self-start lg:self-auto"
          >
            <TabsList aria-label="Filter committees by organ track">
              {TRACKS.map((track) => (
                <TabsTrigger key={track} value={track}>
                  {track}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((committee) => {
            const spanWide = activeTrack === 'All Organs' && committee.featured;
            return (
              <Card
                key={committee.id}
                className={`group relative flex flex-col justify-between transition-colors duration-150 hover:border-white/25 hover:bg-[#0D0D0F] ${
                  spanWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <CardHeader className="space-y-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8A81]">
                    <Badge variant="secondary" className="font-mono text-[#D6CFC2]">
                      {committee.code}
                    </Badge>
                    <span>{committee.track}</span>
                    <span aria-hidden="true">·</span>
                    <span>{committee.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{committee.delegates} Seats</span>
                  </div>

                  <CardTitle className="mt-4">{committee.name}</CardTitle>

                  <CardDescription className="mt-3">{committee.agenda}</CardDescription>
                </CardHeader>

                <CardFooter className="mt-2 pt-5 border-t border-white/[0.07]">
                  <span className="text-xs text-[#757168] truncate">{committee.chair}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onSelectCommittee(committee)}
                    className="h-auto px-2 py-1 text-xs font-medium text-[#F4F1EA] hover:bg-transparent hover:text-white"
                  >
                    <span>Read Mandate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A19D94] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
