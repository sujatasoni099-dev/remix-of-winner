import ananyaPaulAsset from "@/assets/ananya-paul.asset.json";
import bangaloreMixerAsset from "@/assets/bangalore-mixer.asset.json";
import devanshRoyAsset from "@/assets/devansh-roy.asset.json";
import grandPrixAsset from "@/assets/grand-prix.asset.json";
import kabirSharmaAsset from "@/assets/kabir-sharma.asset.json";
import mockPressAsset from "@/assets/mock-press.asset.json";
import newDelhiImmersionAsset from "@/assets/new-delhi-immersion.asset.json";
import rheaSenAsset from "@/assets/rhea-sen.asset.json";
import wellnessRetreatAsset from "@/assets/wellness-retreat.asset.json";

export const officialWhatsAppUrl = "https://chat.whatsapp.com";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Skill Arena", href: "#skill-arena" },
  { label: "Startup & Circles", href: "#startup-circles" },
  { label: "Leadership & Vault", href: "#leadership-vault" },
  { label: "Partner With Us", href: "#partner-with-us" },
] as const;

export const legacyNavItems = [
  { label: "Home Lounge", href: "#home" },
  { label: "Oratory Lab (30s Booth)", href: "#speaker-booth" },
  { label: "Live Pod Radar", href: "#live-pod-radar" },
  { label: "Streak Arena", href: "#streak-arena" },
  { label: "Circle Matchmaker", href: "#circle-matchmaker" },
  { label: "Immersion 2026", href: "#experience-gallery" },
  { label: "Executive Career Vault", href: "#governance-vault" },
  { label: "Impact & Roster", href: "#roster-section" },
  { label: "Mind Nutrients", href: "#intellectual-hub" },
  { label: "Startup Launch", href: "#intellectual-hub" },
] as const;

export const announcements = [
  "New Delhi University Immersion",
  "Bangalore Chapter Meetup",
  "Mrs. Shukla's Fluency Chapters",
] as const;

export const stats = [
  { value: "5,400+", label: "Active members", detail: "Across 180+ universities" },
  { value: "14+", label: "Initiatives", detail: "Sprints, labs, debates" },
  { value: "100% Free", label: "Admission fee", detail: "Zero gatekeeping policy" },
  { value: "400+", label: "Cases solved", detail: "Peer-led strategy sessions" },
] as const;

export const initiatives = [
  { name: "Oratory Lab", group: "Speak", detail: "Build conviction through short, low-stakes practice." },
  { name: "Live Pod Radar", group: "Speak", detail: "Find peer-led sessions and claim an open seat." },
  { name: "30-Second Speaker Booth", group: "Speak", detail: "Practice an impromptu premise and review your delivery." },
  { name: "National Oratory Grand Prix", group: "Compete", detail: "A parliamentary arena for varsity speakers." },
  { name: "Streak Rewards Ladder", group: "Grow", detail: "Keep progress through exams and missed sessions." },
  { name: "LinkedIn Portfolio Builder", group: "Grow", detail: "Turn a real milestone into a shareable career story." },
  { name: "Circle Matchmaker", group: "Connect", detail: "Find active peers around your goals and schedule." },
  { name: "University Immersion", group: "Learn", detail: "Four days of casing, oratory, and policy debate." },
  { name: "Bangalore Chapter Mixer", group: "Connect", detail: "Meet founders, finance aspirants, and debate fellows." },
  { name: "Mock Press Tournament", group: "Compete", detail: "Practice clear answers under cross-examination." },
  { name: "Wellness & Authentic Bonds", group: "Connect", detail: "A non-evaluative space for honest peer support." },
  { name: "Mind Nutrients", group: "Learn", detail: "Peer teaching in cases, economics, and game theory." },
  { name: "Startup Launchpad", group: "Build", detail: "Match complementary skills and test early ideas." },
  { name: "Executive Career Vault", group: "Lead", detail: "Leadership letters, credentials, and alumni access." },
  { name: "Impact & Roster", group: "Lead", detail: "A visible record of elected community leadership." },
  { name: "Peer Strategy Sessions", group: "Learn", detail: "400+ peer-led cases and strategy conversations." },
] as const;

export const communityPillars = [
  { title: "Find your voice", detail: "Oratory practice without ego or corporate noise.", mark: "01" },
  { title: "Find your people", detail: "Support circles built around real student goals.", mark: "02" },
  { title: "Build what matters", detail: "Peer learning, startup tests, and lasting friendships.", mark: "03" },
] as const;

export const livePods = [
  {
    number: "01",
    track: "Oratory Lab",
    title: "Stage Anxiety Breakdown & Physical Anchor",
    host: "Shweta Shukla",
    hostNote: "SRCC, TEDx Speaker",
    time: "18:30 IST",
    availability: "2 seats left",
    action: "Hop in",
  },
  {
    number: "02",
    track: "Venture Pitch",
    title: "Unit Economics Pitching for Campus Founders",
    host: "Rishi Vardhan",
    hostNote: "IIT Delhi E-Cell",
    time: "19:00 IST",
    availability: "1 seat left",
    action: "Reserve seat",
  },
  {
    number: "03",
    track: "Impromptu Arena",
    title: "Impromptu Debate: AI vs Human Agency",
    host: "Tanvi Deshmukh",
    hostNote: "NLSIU Parl Debater",
    time: "19:30 IST",
    availability: "Filling fast",
    action: "Hop in",
  },
  {
    number: "04",
    track: "Consulting Sprint",
    title: "Consulting Case Cracking: Market Entry Sprints",
    host: "Devansh Roy",
    hostNote: "IIM Alum, Ex-McKinsey",
    time: "20:00 IST",
    availability: "Open",
    action: "Hop in",
  },
  {
    number: "05",
    track: "Sanctuary",
    title: "Authentic Wellness: Imposter Syndrome",
    host: "Ananya Paul",
    hostNote: "Sanctuary Trustee",
    time: "20:30 IST",
    availability: "Safe space",
    action: "Join circle",
  },
] as const;

export const speechTopics = {
  leadership: [
    "Will artificial intelligence replace genuine empathy in university leadership circles by 2030?",
    "Is ruthless pragmatism superior to emotional vulnerability in founding team leaders?",
    "Should student government officers be legally liable for allocated campus budgets?",
  ],
  campus: [
    "Should competitive examinations be abolished in favor of peer portfolio audits?",
    "Is university attendance tracking an antiquated industrial control relic?",
    "Can decentralized student guilds replace traditional campus placement cells?",
  ],
  pitch: [
    "Pitch a zero-interest micro-lending guild for university students in 30 seconds.",
    "Defend charging a 5% subscription fee on alumni career mentorship networks.",
    "Pitch an algorithmic peer-casing simulator to a skeptical seed investor.",
  ],
} as const;

export type TopicCategory = keyof typeof speechTopics;

export const progressionStages = [
  {
    number: "01",
    title: "Newcomer Fellow",
    detail: "Complete an initial voice diagnostic and attend 3 impromptu lounges.",
    status: "Completed",
  },
  {
    number: "02",
    title: "Articulate Fellow",
    detail: "10 pod attendances, 1 peer case presentation, zero unexcused skips.",
    status: "Completed",
  },
  {
    number: "03",
    title: "Rhetoric Architect",
    detail: "Host 2 breakout pods and mentor 3 fresh speakers.",
    status: "Current",
  },
  {
    number: "04",
    title: "Sovereign Fellow",
    detail: "Unlocks at 50 pods, with lifetime Core Council eligibility and endowment share.",
    status: "50 pods",
  },
] as const;

export const milestoneOptions = [
  { value: "Rhetoric Architect", label: "Annihilated stage fear in Pod 01" },
  { value: "14-Day Oratory Streak", label: "Maintained a 14-day oratory sprint" },
  { value: "Consulting Market Case Finalist", label: "Finalist in a market-entry simulation" },
  { value: "Mentored 5 University Juniors", label: "Mentored 5 university juniors" },
] as const;

export const galleryFilters = [
  { label: "All Archive", value: "all" },
  { label: "Leader Talks", value: "leader-talks" },
  { label: "Debates & Battles", value: "debates" },
  { label: "Reels & Clips", value: "clips" },
  { label: "Workshops & Meetups", value: "meetups" },
] as const;

export const galleryItems = [
  {
    title: "Stage Anxiety Breakdown & Physical Anchor",
    category: "leader-talks",
    label: "Oratory Lab",
    description: "A short speaker session hosted by Shweta Shukla, SRCC and TEDx Speaker.",
    note: "18:30 IST",
    image: grandPrixAsset.url,
    alt: "University orators presenting on a stage during a debate event.",
  },
  {
    title: "National Oratory Grand Prix 2026",
    category: "debates",
    label: "National stage",
    description: "A parliamentary clash for the top 64 varsity speakers.",
    note: "Registration: Open",
    image: grandPrixAsset.url,
    alt: "A university debate auditorium with student orators at podiums.",
  },
  {
    title: "Offline Bangalore Chapter Mixer",
    category: "meetups",
    label: "Offline fellowship",
    description: "Coffee sessions connecting tech founders, CA rank holders, and debate fellows.",
    note: "Koramangala Hub",
    image: bangaloreMixerAsset.url,
    alt: "Students and early-career builders meeting at a Bangalore campus lounge.",
  },
  {
    title: "University Immersion Program — New Delhi Edition",
    category: "meetups",
    label: "Experiential academy",
    description: "Four days of consulting cases, oratory mastery, and policy debates.",
    note: "Cohort: 40 seats",
    image: newDelhiImmersionAsset.url,
    alt: "University students working together in a New Delhi seminar hall.",
  },
  {
    title: "Mock Press & Adversarial Casing Tournament",
    category: "clips",
    label: "Tournament crucible",
    description: "Simulated crises and cross-examination for clear, composed answers.",
    note: "Recorded vault",
    image: mockPressAsset.url,
    alt: "A mock press conference setup with microphones and student speakers.",
  },
  {
    title: "Wellness & Authentic Bonds Retreat",
    category: "meetups",
    label: "Mental clarity",
    description: "A non-evaluative circle for imposter syndrome, burnout, and social hesitation.",
    note: "Zero pressure",
    image: wellnessRetreatAsset.url,
    alt: "Students in a calm outdoor circle sharing and listening together.",
  },
] as const;

export const profiles = [
  {
    value: "student",
    label: "College undergraduate (all streams)",
    cohort: "Cohort Alpha: Varsity Orators & Debaters",
    description: "Active peers from SRCC, IIT Delhi, NLSIU, and St. Xavier's.",
  },
  {
    value: "mba",
    label: "MBA, CA & finance aspirant",
    cohort: "Cohort Beta: High-Finance & Case Strategists",
    description: "CA rank holders, IIM admits, and consulting club leaders.",
  },
  {
    value: "founder",
    label: "Early-stage campus founder",
    cohort: "Cohort Gamma: University Builders & MVP Foundry",
    description: "Campus founders and technical builders shaping an early MVP.",
  },
  {
    value: "corporate",
    label: "Corporate junior professional",
    cohort: "Cohort Delta: Early Corporate Executives",
    description: "Management trainees and associate consultants refining executive poise.",
  },
  {
    value: "creative",
    label: "Creative, designer & writer",
    cohort: "Cohort Epsilon: Sovereign Writers & Creators",
    description: "Speakers, podcast hosts, and narrative designers practicing storytelling.",
  },
] as const;

export const upskillingPriorities = [
  { value: "speaking", label: "Impromptu speaking & stage fear" },
  { value: "branding", label: "Personal brand & content presence" },
  { value: "wellness", label: "Mental wellness & authentic bonds" },
  { value: "casing", label: "Case interviews & market sprints" },
  { value: "pitching", label: "Venture pitching & angel deck" },
] as const;

export const commitments = [
  { value: "weekly", label: "Weekly active", detail: "2 sessions/week (recommended)" },
  { value: "biweekly", label: "Flexible bi-weekly", detail: "1 session every other week" },
  { value: "casual", label: "Casual weekends", detail: "Saturday drop-in lounges only" },
] as const;

export const learningTopics = [
  { title: "Operations Bottlenecks", detail: "Theory of Constraints & Lean Sprints" },
  { title: "SaaS Growth Economics", detail: "CAC Payback & LTV Deconstruction" },
  { title: "Adversarial Game Theory", detail: "Nash Equilibrium in M&A Bidding" },
  { title: "Behavioral Psychology", detail: "Oratory Persuasion Anchors" },
] as const;

export const startupBenefits = [
  "Zero-commission co-founder matchmaking index",
  "MVP validation teardowns in front of 400+ student early adopters",
  "Pre-seed deck audit with institutional angel networks",
  "Official NGO incubation accreditation for university credits",
] as const;

export const careerVaultItems = [
  {
    number: "01",
    title: "Official Executive Offer Letter",
    detail: "Formal organizational appointment on registered stationery with official stamp and board signatories.",
    note: "Verified ID: NGO-EXEC-2026-A",
  },
  {
    number: "02",
    title: "Certificate of Tenure Completion",
    detail: "Cryptographically signed credential verifying executive hours, initiatives, and leadership impact.",
    note: "Instant LinkedIn syndication",
  },
  {
    number: "03",
    title: "Founder & Board Signed LOR",
    detail: "Personalized letters of recommendation for Ivy League, Y Combinator, Rhodes Scholarship, and tier-1 corporate roles.",
    note: "Authored per fellow impact",
  },
  {
    number: "04",
    title: "20-Year Profit Endowment & Board Share",
    detail: "Long-term reserve honoring foundational contributors across two decades of guild operations.",
    note: "Irrevocable Trust Covenant",
  },
  {
    number: "05",
    title: "Community Fund Ratio Distribution",
    detail: "Annual micro-grants and travel sponsorships for research and national debate summits.",
    note: "100% transparent audit ledger",
  },
  {
    number: "06",
    title: "InteractUp Executive Alum Guild",
    detail: "A lifetime directory linking alumni at McKinsey, Bain, Google, Peak XV, and leading universities.",
    note: "Private concierge channel",
  },
] as const;

export const currentCommittee = [
  {
    name: "Kabir Sharma",
    role: "President • Tech Corridors",
    affiliation: "IIT Delhi • B.Tech CS",
    image: kabirSharmaAsset.url,
  },
  {
    name: "Rhea Sen",
    role: "Chief Debate Marshal",
    affiliation: "St. Xavier's Mumbai",
    image: rheaSenAsset.url,
  },
  {
    name: "Devansh Roy",
    role: "Head of Curriculum",
    affiliation: "Delhi NCR • SRCC Alum",
    image: devanshRoyAsset.url,
  },
  {
    name: "Ananya Paul",
    role: "Sanctuary Trustee",
    affiliation: "Pune Chapter • Psychology",
    image: ananyaPaulAsset.url,
  },
] as const;

export const pastCommittee = [
  { name: "Aarav Mehta", role: "Ex-President (24–25)", affiliation: "Now at McKinsey & Co." },
  { name: "Kavya Iyer", role: "Ex-Debate Marshal", affiliation: "Now at Oxford University" },
  { name: "Sameer Nair", role: "Ex-Head of Pods", affiliation: "Founder at PeerFlow (YC S25)" },
  { name: "Pooja Nambiar", role: "Ex-Trustee", affiliation: "Harvard Law Admit" },
] as const;

export const accountabilityPolicy = [
  {
    title: "Non-Linear Demerit Proportionality & Tiered Multipliers",
    detail: "Unexcused no-shows to reserved pods carry a 2× multiplier on the first offense, 3× on the second, and up to 4× for repeated violations. This protects peer hosts who prepare cases and moderate breakout rooms.",
  },
  {
    title: "32-Point Peer Review Threshold & Standing Reinstatement",
    detail: "Accumulating 32 negative accountability points initiates a temporary 14-day lounge sabbatical. Members can clear points by volunteering for peer diagnostic evaluations or submitting research summaries to Mind Nutrients.",
  },
  {
    title: "Daily Tracker Updates & The Right to Appeal",
    detail: "Daily tracker updates keep commitments visible. Members affected by family emergencies, medical incidents, or official university examinations have an unconditional right to appeal. The elected Sanctuary Trustee reviews appeals within 24 hours.",
  },
] as const;

export const partnerOptions = [
  "Host a University Immersion",
  "Hire student talent",
  "Sponsor a community event",
  "Explore another collaboration",
] as const;