import { useState } from 'react';
import { ApplicationSection } from './components/ApplicationSection';
import { CommitteeModal } from './components/CommitteeModal';
import { CommitteesSection } from './components/CommitteesSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScheduleSection } from './components/ScheduleSection';
import { SecretariatAndFaq } from './components/SecretariatAndFaq';
import type { Committee } from './data/munData';

export default function App() {
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [preselectedCommitteeId, setPreselectedCommitteeId] = useState<string>('unsc');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyForCommittee = (committeeId: string) => {
    setPreselectedCommitteeId(committeeId);
    setSelectedCommittee(null);
    scrollToSection('apply');
  };

  return (
    <div className="min-h-screen bg-[#030303] text-[#F4F1EA]">
      <Navbar onApplyClick={() => scrollToSection('apply')} />

      <main>
        <HeroSection
          onApplyClick={() => scrollToSection('apply')}
          onExploreClick={() => scrollToSection('committees')}
        />

        <CommitteesSection onSelectCommittee={(committee) => setSelectedCommittee(committee)} />

        <ScheduleSection />

        <SecretariatAndFaq />

        <ApplicationSection preselectedCommitteeId={preselectedCommitteeId} />
      </main>

      <footer className="border-t border-white/[0.08] bg-[#030303] py-12">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#757168]">
            <span className="font-semibold text-[#F4F1EA]">CGUMUN</span>
            <span aria-hidden="true">·</span>
            <span>15 Jan 2027</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#8E8A81]">
            <a href="#committees" className="hover:text-[#F4F1EA] transition-colors">
              Committees
            </a>
            <a href="#schedule" className="hover:text-[#F4F1EA] transition-colors">
              Schedule
            </a>
            <a href="#secretariat" className="hover:text-[#F4F1EA] transition-colors">
              Secretariat
            </a>
            <a href="#apply" className="hover:text-[#F4F1EA] transition-colors">
              Apply
            </a>
            <a
              href="mailto:secretariat@cgumun.org"
              className="hover:text-[#F4F1EA] transition-colors"
            >
              secretariat@cgumun.org
            </a>
          </div>
        </div>
      </footer>

      <CommitteeModal
        committee={selectedCommittee}
        onClose={() => setSelectedCommittee(null)}
        onApplyForCommittee={handleApplyForCommittee}
      />
    </div>
  );
}
