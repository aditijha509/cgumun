import type { Committee } from '../data/munData';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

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
  return (
    <Dialog open={Boolean(committee)} onOpenChange={(open) => !open && onClose()}>
      {committee && (
        <DialogContent>
          <DialogHeader>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8A81]">
              <Badge variant="secondary" className="font-mono text-[#E5DFD3]">
                {committee.code}
              </Badge>
              <span>{committee.track}</span>
              <span aria-hidden="true">·</span>
              <span>{committee.level}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{committee.delegates} Seats</span>
            </div>

            <DialogTitle className="mt-3">{committee.name}</DialogTitle>
            <DialogDescription>Chaired by {committee.chair}</DialogDescription>
          </DialogHeader>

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

          <DialogFooter className="mt-8">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Close Dossier
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => onApplyForCommittee(committee.id)}
            >
              Apply for {committee.code}
            </Button>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}
