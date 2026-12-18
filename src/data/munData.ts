export type OrganTrack = 'All Organs' | 'General Assembly' | 'Security & Crisis' | 'Economic & Legal';

export interface Committee {
  id: string;
  code: string;
  name: string;
  track: Exclude<OrganTrack, 'All Organs'>;
  level: 'Beginner-Friendly' | 'Intermediate' | 'Advanced Crisis';
  delegates: number;
  chair: string;
  agenda: string;
  mandateSummary: string;
  keyQuestions: string[];
  featured?: boolean;
}

export interface ScheduleItem {
  time: string;
  title: string;
  venue: string;
  detail: string;
}

export interface ScheduleDay {
  id: string;
  label: string;
  date: string;
  theme: string;
  items: ScheduleItem[];
}

export interface SecretariatMember {
  initials: string;
  name: string;
  role: string;
  affiliation: string;
  statement: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_ARTWORK_PATH =
  '/assets/aistudio/file_000000001bc88210a5b0e7d7c2cbc4d5_94f58176.png';

export const CONFERENCE_METRICS = [
  { value: '350+', label: 'Expected Delegates' },
  { value: '06', label: 'Specialized UN Organs' },
  { value: '72 hrs', label: 'Continuous Diplomacy' },
  { value: '28', label: 'Partner Delegations' },
];

export const COMMITTEES: Committee[] = [
  {
    id: 'unsc',
    code: 'UNSC',
    name: 'United Nations Security Council',
    track: 'Security & Crisis',
    level: 'Advanced Crisis',
    delegates: 15,
    chair: 'Elena Vance · Geneva Graduate Institute',
    agenda: 'Maritime Chokepoints and Subsea Infrastructure Protection in Contestable Waters',
    mandateSummary:
      'Operating under live crisis directives and veto mechanics, fifteen council members must coordinate immediate naval de-escalation while safeguarding global fiber-optic and energy transit corridors.',
    keyQuestions: [
      'How should the Council establish verifiable attribution protocols for subsea cable disruptions?',
      'What rapid-response maritime peacekeeping mandates can bypass deadlocked bilateral patrols?',
      'Where do freedom-of-navigation principles intersect with critical infrastructure defense zones?',
    ],
    featured: true,
  },
  {
    id: 'disec',
    code: 'DISEC',
    name: 'Disarmament & International Security',
    track: 'General Assembly',
    level: 'Beginner-Friendly',
    delegates: 90,
    chair: 'Marcus Lindqvist · Uppsala University',
    agenda: 'Regulating Autonomous Kinetic Systems and Orbital Anti-Satellite Testing',
    mandateSummary:
      'The First Committee convenes ninety delegations to draft binding verification frameworks covering human-in-the-loop military AI and orbital debris moratoria.',
    keyQuestions: [
      'What enforceable thresholds define meaningful human control over autonomous targeting?',
      'How can non-spacefaring nations participate equitably in orbital verification treaties?',
    ],
  },
  {
    id: 'ecosoc',
    code: 'ECOSOC',
    name: 'Economic and Social Council',
    track: 'Economic & Legal',
    level: 'Intermediate',
    delegates: 64,
    chair: 'Priya Nair · London School of Economics',
    agenda: 'Sovereign Debt Restructuring for Climate-Vulnerable Developing States',
    mandateSummary:
      'Delegates negotiate multilateral debt-for-resilience swaps, concessional SDR reallocations, and private-creditor comparability standards.',
    keyQuestions: [
      'How can climate-disaster pause clauses become standard across sovereign bond issuances?',
      'What governance reforms unlock faster multilateral development bank liquidity?',
    ],
  },
  {
    id: 'icj',
    code: 'ICJ',
    name: 'International Court of Justice',
    track: 'Economic & Legal',
    level: 'Advanced Crisis',
    delegates: 18,
    chair: 'Henri Beaumont · Sciences Po Paris',
    agenda: 'Advisory Opinion on Transboundary Aquifer Sovereignty & Upstream Diversion',
    mandateSummary:
      'Advocates and judges conduct formal oral pleadings, evidentiary cross-examination, and judicial deliberation under the Statute of the Court.',
    keyQuestions: [
      'Does customary international water law supersede bilateral colonial-era basin treaties?',
      'How are equitable utilization and no-significant-harm obligations balanced during severe drought?',
    ],
  },
  {
    id: 'who',
    code: 'WHO',
    name: 'World Health Assembly',
    track: 'General Assembly',
    level: 'Beginner-Friendly',
    delegates: 88,
    chair: 'Dr. Kenji Takahashi · Kyoto University',
    agenda: 'Pathogen Data Sharing & Equitable Biomanufacturing Hubs in the Global South',
    mandateSummary:
      'Representatives draft revisions to the International Health Regulations addressing intellectual property waivers and regional vaccine supply chains.',
    keyQuestions: [
      'How can rapid genomic sequence disclosure be paired with guaranteed countermeasure access?',
      'What financing mechanisms sustain regional mRNA facilities during inter-pandemic periods?',
    ],
  },
  {
    id: 'hcc',
    code: 'HCC · 1956',
    name: 'Historical Crisis: Suez Canal Standoff',
    track: 'Security & Crisis',
    level: 'Advanced Crisis',
    delegates: 24,
    chair: 'Sofia Al-Mansoor · Oxford Diplomatic Society',
    agenda: 'Cabinet Room Simulation — October–November 1956 Tripartite Intervention',
    mandateSummary:
      'A fast-paced joint crisis cabinet spanning Cairo, London, Paris, Washington, and Moscow, complete with intelligence cables and shifting alliances.',
    keyQuestions: [
      'Can back-channel diplomacy avert military escalation prior to the November ultimatum?',
      'How will emergency peacekeeping proposals reshape post-colonial Middle Eastern alignment?',
    ],
    featured: true,
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: 'day-1',
    label: 'Day 01 · Opening',
    date: 'January 15, 2027',
    theme: 'Credentials, Opening Plenary & Agenda Setting',
    items: [
      {
        time: '08:30 — 10:00',
        title: 'Delegate Accreditation & Dossier Pickup',
        venue: 'Grand Rotunda Foyer',
        detail: 'Placard issuance, delegation check-in, and final committee room assignments.',
      },
      {
        time: '10:30 — 12:00',
        title: 'Opening Ceremony & Keynote Address',
        venue: 'Assembly Hall Main Stage',
        detail: 'Official gaveling of the conference by the Secretary-General and multilateral policy address.',
      },
      {
        time: '13:30 — 17:30',
        title: 'Committee Session I: Motioning & General Speakers List',
        venue: 'Assigned Organ Chambers',
        detail: 'Establishment of the agenda order, opening policy statements, and initial bloc formation.',
      },
      {
        time: '18:30 — 20:30',
        title: 'Diplomatic Reception',
        venue: 'Observatory Atrium',
        detail: 'Informal caucus reception for faculty advisors, chairs, and registered delegations.',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 02 · Resolution',
    date: 'January 16, 2027',
    theme: 'Working Papers, Crisis Updates & Draft Negotiations',
    items: [
      {
        time: '09:00 — 12:30',
        title: 'Committee Session II: Unmoderated Caucusing & Drafting',
        venue: 'Assigned Organ Chambers',
        detail: 'Coalition consolidation, working paper sponsorship, and first crisis cabinet directives.',
      },
      {
        time: '14:00 — 18:00',
        title: 'Committee Session III: Formal Amendments & Midnight Crisis',
        venue: 'Assigned Organ Chambers',
        detail: 'Line-by-line operative clause debate and live intelligence briefings for Crisis organs.',
      },
      {
        time: '20:00 — 22:30',
        title: 'Delegates Assembly & Policy Salon',
        venue: 'Blackstone Lounge',
        detail: 'Evening roundtable with guest foreign-service fellows and senior Secretariat chairs.',
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 03 · Plenary',
    date: 'January 17, 2027',
    theme: 'Voting Procedures, Closing Plenary & Honors',
    items: [
      {
        time: '09:30 — 13:00',
        title: 'Committee Session IV: Final Voting & Division of the Question',
        venue: 'Assigned Organ Chambers',
        detail: 'Roll-call votes on draft resolutions, ICJ judgment reading, and crisis resolution.',
      },
      {
        time: '14:30 — 16:30',
        title: 'Closing Plenary & Presentation of Awards',
        venue: 'Assembly Hall Main Stage',
        detail: 'Summary of adopted resolutions, Best Delegate commendations, and official gavel close.',
      },
    ],
  },
];

export const SECRETARIAT: SecretariatMember[] = [
  {
    initials: 'AR',
    name: 'Amara Rao',
    role: 'Secretary-General',
    affiliation: 'M.A. International Law · Geneva',
    statement:
      'CGUMUN was founded on a straightforward premise: strip away spectacle and restore procedural rigor, sharp writing, and serious policy inquiry.',
  },
  {
    initials: 'LK',
    name: 'Lucas Lindholm',
    role: 'Under-Secretary-General for Committees',
    affiliation: 'Former Head Chair · European Circuit',
    statement:
      'Every background guide is peer-reviewed by subject fellows so delegates spend three days debating real constraints rather than surface slogans.',
  },
  {
    initials: 'ND',
    name: 'Nadia Darwish',
    role: 'Director of Crisis Simulations',
    affiliation: 'Conflict Resolution & Intelligence Studies',
    statement:
      'Our crisis backroom operates in real time—rewarding precise diplomatic cables, economic leverage, and disciplined coalition building.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'eligibility',
    question: 'Who is eligible to apply as an individual delegate or delegation?',
    answer:
      'University undergraduates, graduate students, and advanced secondary school delegations aged 16+ are welcome. You may apply independently or register as part of an institutional delegation of 4 to 18 delegates.',
  },
  {
    id: 'papers',
    question: 'Are position papers mandatory prior to the conference?',
    answer:
      'Yes. All delegates—except ICJ advocates who submit formal written memorials—must upload a concise one-page position paper seven days before opening plenary to remain eligible for committee commendations.',
  },
  {
    id: 'experience',
    question: 'Which committee should first-time MUN delegates select?',
    answer:
      'DISEC and the World Health Assembly feature dedicated parliamentary workshops during Session I and structured chair mentorship, making them ideal entry points without lowering substantive rigor.',
  },
  {
    id: 'dress',
    question: 'What is the conference dress code and attendance policy?',
    answer:
      'Western business attire or national formal diplomatic dress is required across all four committee sessions and plenaries. Delegates must attend all scheduled sessions to qualify for certification.',
  },
];
