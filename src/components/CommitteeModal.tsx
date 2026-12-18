import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { Committee } from '../data/munData';

interface CommitteeModalProps {
  committee: Committee | null;
  onClose: () => void;
  onApplyForCommittee: (committeeId: string) => void;
}

export function CommitteeModal({
  committee,
  onClose,
  onApplyForCommittee,
}: CommitteeModalProps) {
  useEffect(() => {
    if (!committee) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [committee, onClose]);

  if (!committee) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="committee-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0A0A0B] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8A81]">
            <span className="font-mono text-[#E5DFD3] font-medium">{committee.code}</span>
            <span aria-hidden="true">·</span>
            <span>{committee.track}</span>
            <span aria-hidden="true">·</span>
            <span>{committee.level}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{committee.delegates} Seats</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close committee mandate"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#A19D94] hover:border-white/35 hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3
          id="committee-modal-title"
          className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-[#F4F1EA]"
        >
          {committee.name}
        </h3>
        <p className="mt-1.5 text-xs text-[#757168]">Chaired by {committee.chair}</p>

        <div className="mt-6 border-t border-white/[0.08] pt-6">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8A81]">
            Primary Agenda
          </p>
          <p className="mt-2 text-base font-medium text-[#F4F1EA]">{committee.agenda}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#A19D94]">
            {committee.mandateSummary}
          </p>
        </div>

        <div className="mt-6 border-t border-white/[0.08] pt-6">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8A81]">
            Key Questions Under Consideration
          </p>
          <ul className="mt-3 space-y-2.5">
            {committee.keyQuestions.map((question, idx) => (
              <li key={question} className="flex items-start gap-3 text-sm text-[#C7C2B8]">
                <span className="font-mono text-xs text-[#757168] pt-0.5 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{question}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-[#C7C2B8] hover:border-white/35 hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            Close Dossier
          </button>
          <button
            type="button"
            onClick={() => onApplyForCommittee(committee.id)}
            className="rounded-full bg-[#F4F1EA] px-6 py-2.5 text-xs font-semibold text-[#050505] hover:bg-white transition-colors cursor-pointer"
          >
            Apply for {committee.code}
          </button>
        </div>
      </div>
    </div>
  );
}
