import { Check } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { COMMITTEES } from '../data/munData';

interface ApplicationSectionProps {
  preselectedCommitteeId: string;
}

interface StoredApplication {
  referenceId: string;
  fullName: string;
  email: string;
  institution: string;
  committeeId: string;
  experience: string;
  portfolioPreference: string;
  submittedAt: string;
}

const STORAGE_KEY = 'cgumun_delegate_application_v1';

export function ApplicationSection({ preselectedCommitteeId }: ApplicationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [committeeId, setCommitteeId] = useState(preselectedCommitteeId || COMMITTEES[0].id);
  const [experience, setExperience] = useState('Intermediate (2–4 conferences)');
  const [portfolioPreference, setPortfolioPreference] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<StoredApplication | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as StoredApplication) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (preselectedCommitteeId) {
      setCommitteeId(preselectedCommitteeId);
    }
  }, [preselectedCommitteeId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedInstitution = institution.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid institutional or personal email address.');
      return;
    }
    if (trimmedInstitution.length < 2) {
      setError('Please specify your university, school, or independent delegation.');
      return;
    }

    const codeSuffix = Math.floor(1000 + Math.random() * 9000);
    const committeeCode =
      COMMITTEES.find((c) => c.id === committeeId)?.code.replace(/\s+/g, '') || 'MUN';

    const record: StoredApplication = {
      referenceId: `CGU-${committeeCode}-${codeSuffix}`,
      fullName: trimmedName,
      email: trimmedEmail,
      institution: trimmedInstitution,
      committeeId,
      experience,
      portfolioPreference: portfolioPreference.trim() || 'Open Assignment',
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues gracefully
    }
    setSubmitted(record);
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSubmitted(null);
    setError('');
  };

  const selectedCommitteeName =
    COMMITTEES.find((c) => c.id === (submitted?.committeeId ?? committeeId))?.name ??
    'United Nations Security Council';

  return (
    <section id="apply" className="bg-[#030303] py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Framing Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E8A81] uppercase">
              05. Delegate Registration
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F1EA] text-balance">
              Reserve your seat at the{' '}
              <em className="font-serif italic font-normal text-[#E5DFD3]">podium.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9A958C] max-w-md">
              Priority country and portfolio assignments are released in rolling waves. Early
              delegate registration closes December 20, 2026.
            </p>

            <div className="mt-10 space-y-4 border-t border-white/[0.08] pt-8 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#8E8A81]">Delegate Fee (Early Wave)</span>
                <span className="font-mono text-[#F4F1EA] tabular-nums">CHF 85</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#8E8A81]">Faculty Advisor Waiver</span>
                <span className="font-mono text-[#F4F1EA]">Included (1 per 8 delegates)</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#8E8A81]">Position Paper Deadline</span>
                <span className="font-mono text-[#F4F1EA] tabular-nums">Jan 08, 2027</span>
              </div>
            </div>
          </div>

          {/* Right Minimalist Black Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.1] bg-[#080809] p-6 sm:p-10">
              {submitted ? (
                <div className="py-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#F4F1EA] text-[#050505]">
                    <Check className="h-5 w-5" />
                  </div>

                  <p className="mt-6 text-xs font-mono uppercase tracking-[0.14em] text-[#8E8A81]">
                    Application Recorded · {submitted.referenceId}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium text-[#F4F1EA]">
                    Thank you, {submitted.fullName}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A19D94]">
                    Your delegate dossier for <span className="text-[#F4F1EA]">{selectedCommitteeName}</span>{' '}
                    has been logged for review by the Under-Secretary-General for Delegations.
                    Country matrix allocations will be dispatched to{' '}
                    <span className="text-[#F4F1EA]">{submitted.email}</span>.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-white/[0.08] pt-6 text-xs">
                    <div>
                      <span className="text-[#757168] block">Institution</span>
                      <span className="mt-1 block text-sm text-[#E5DFD3]">
                        {submitted.institution}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#757168] block">Portfolio Preference</span>
                      <span className="mt-1 block text-sm text-[#E5DFD3]">
                        {submitted.portfolioPreference}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-[#F4F1EA] hover:border-white/45 hover:bg-white/[0.04] transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delegate-name"
                        className="block text-xs font-medium text-[#A19D94] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="delegate-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Clara Deschamps"
                        className="w-full rounded-xl border border-white/[0.12] bg-[#040405] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#524F49] focus:border-[#F4F1EA]/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="delegate-email"
                        className="block text-xs font-medium text-[#A19D94] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="delegate-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="c.deschamps@university.edu"
                        className="w-full rounded-xl border border-white/[0.12] bg-[#040405] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#524F49] focus:border-[#F4F1EA]/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delegate-institution"
                        className="block text-xs font-medium text-[#A19D94] mb-2"
                      >
                        Institution / Delegation
                      </label>
                      <input
                        id="delegate-institution"
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="University of Geneva MUN Society"
                        className="w-full rounded-xl border border-white/[0.12] bg-[#040405] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#524F49] focus:border-[#F4F1EA]/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="delegate-experience"
                        className="block text-xs font-medium text-[#A19D94] mb-2"
                      >
                        MUN Experience
                      </label>
                      <select
                        id="delegate-experience"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.12] bg-[#040405] px-4 py-3 text-sm text-[#F4F1EA] focus:border-[#F4F1EA]/50 focus:outline-none transition-colors"
                      >
                        <option value="First-Time (0–1 conferences)">
                          First-Time (0–1 conferences)
                        </option>
                        <option value="Intermediate (2–4 conferences)">
                          Intermediate (2–4 conferences)
                        </option>
                        <option value="Veteran (5+ conferences)">Veteran (5+ conferences)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delegate-committee"
                        className="block text-xs font-medium text-[#A19D94] mb-2"
                      >
                        Preferred Committee
                      </label>
                      <select
                        id="delegate-committee"
                        value={committeeId}
                        onChange={(e) => setCommitteeId(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.12] bg-[#040405] px-4 py-3 text-sm text-[#F4F1EA] focus:border-[#F4F1EA]/50 focus:outline-none transition-colors"
                      >
                        {COMMITTEES.map((committee) => (
                          <option key={committee.id} value={committee.id}>
                            {committee.code} — {committee.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="delegate-portfolio"
                        className="block text-xs font-medium text-[#A19D94] mb-2"
                      >
                        Country / Portfolio Preference (Optional)
                      </label>
                      <input
                        id="delegate-portfolio"
                        type="text"
                        value={portfolioPreference}
                        onChange={(e) => setPortfolioPreference(e.target.value)}
                        placeholder="e.g., Norway, Brazil, or Legal Counsel"
                        className="w-full rounded-xl border border-white/[0.12] bg-[#040405] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#524F49] focus:border-[#F4F1EA]/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#E5989B] border border-[#E5989B]/30 bg-[#E5989B]/[0.06] rounded-lg px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[#757168]">
                      No payment is collected until committee assignment is confirmed.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-full bg-[#F4F1EA] px-7 py-3 text-sm font-semibold text-[#050505] hover:bg-white transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
