import {
  announcements,
  careerVaultItems,
  commitments,
  currentCommittee,
  galleryItems,
  initiatives,
  learningTopics,
  livePods,
  officialWhatsAppUrl,
  partnerOptions,
  pastCommittee,
  profiles,
  progressionStages,
  startupBenefits,
  stats,
  organizationFacts,
  collegeIntro,
  collegeBenefits,
  upskillingPriorities,
} from "@/data/interactUpData";
import { simulateStreakResult } from "@/lib/interactUpRules";

export type AssistantAction = { label: string; href: string };

export type AssistantReply = {
  topicId: string;
  text: string;
  actions: AssistantAction[];
};

type Topic = AssistantReply & { keywords: string[] };

const list = (items: readonly string[]) => items.map((item) => `• ${item}`).join("\n");

const galleryLine = (needle: string) => {
  const item = galleryItems.find((entry) => entry.title.includes(needle));
  return item ? `${item.title} — ${item.description} (${item.note})` : needle;
};

const initiativeHref: Record<string, string> = {
  "Oratory Lab": "#skill-arena",
  "Live Pod Radar": "#live-pod-radar",
  "30-Second Speaker Booth": "#speaker-booth",
  "National Oratory Grand Prix": "#experience-gallery",
  "Streak Rewards Ladder": "#streak-arena",
  "LinkedIn Post Builder": "#streak-arena",
  "Circle Matchmaker": "#circle-matchmaker",
  "University Immersion": "#experience-gallery",
  "Bangalore Chapter Mixer": "#experience-gallery",
  "Mock Press Tournament": "#experience-gallery",
  "Wellness & Authentic Bonds": "#experience-gallery",
  "Mind Nutrients": "#intellectual-hub",
  "Startup Launchpad": "#intellectual-hub",
  "Committee Benefits": "#governance-vault",
  "Impact & Roster": "#roster-section",
  "Peer Strategy Sessions": "#intellectual-hub",
};

const pausedStreak = simulateStreakResult({ days: 14, pods: 41, paused: false }, "loss");
const shuklaPod = livePods.find((pod) => pod.host.includes("Shukla"));

const topics: Topic[] = [
  {
    topicId: "organisation",
    keywords: ["founded", "registered", "national ngo", "organisation", "organization", "based", "community size", "campuses"],
    text: `${organizationFacts.status}. Founded in ${organizationFacts.founded}, based in ${organizationFacts.location}. ${organizationFacts.members} · ${organizationFacts.campuses} · ${organizationFacts.initiatives} · ${organizationFacts.access}. ${organizationFacts.tagline}`,
    actions: [{ label: "About InteractUp", href: "#home" }],
  },
  {
    topicId: "initiatives",
    keywords: ["initiative", "program", "offer", "everything", "all 13", "what do you do", "what is interactup", "about interactup", "activities"],
    text: `${organizationFacts.status}, founded ${organizationFacts.founded} and based in ${organizationFacts.location}. ${organizationFacts.members} · ${organizationFacts.campuses} · ${organizationFacts.access}. InteractUp runs ${initiatives.length} initiatives:\n${list(initiatives.map((item) => `${item.name} (${item.group}) — ${item.detail}`))}`,
    actions: [
      { label: "Skill Arena", href: "#skill-arena" },
      { label: "Startup & Circles", href: "#startup-circles" },
      { label: "Leadership", href: "#leadership-vault" },
    ],
  },
  {
    topicId: "speaker-booth",
    keywords: ["speaker booth", "booth", "30 second", "30-second", "30s", "stage fear", "stage anxiety", "anxiety", "mic", "impromptu", "diagnostic", "scorecard", "oratory", "speaking", "speak"],
    text: "The 30-Second Speaker Booth gives you an impromptu premise (leadership, campus or pitch), 30 seconds on the mic, and then a diagnostic scorecard on your delivery. If your browser has no speech recognition, a sample take lets you try the review anyway. It is low-stakes practice — nobody is judging you.",
    actions: [{ label: "Open the Speaker Booth", href: "#speaker-booth" }],
  },
  {
    topicId: "streak",
    keywords: ["streak", "certificate", "pause", "loss", "lose", "reset", "ladder", "honors", "ledger", "rank", "stage", "fellow", "architect", "sovereign fellow", "miss a session", "exam"],
    text: `The Streak Rewards Ladder is non-punitive: a loss pauses your streak, it never resets it. Example: a ${pausedStreak.days}-day streak with ${pausedStreak.pods} pods stays at ${pausedStreak.days} days and ${pausedStreak.pods} pods after a loss, and resumes on your next win. You can also download a practice certificate there.\n\nLadder stages:\n${list(progressionStages.map((stage) => `${stage.number} ${stage.title} — ${stage.detail}`))}`,
    actions: [{ label: "Try the Streak Simulator", href: "#streak-arena" }],
  },
  {
    topicId: "linkedin",
    keywords: ["linkedin", "portfolio post", "post builder", "share milestone"],
    text: "The LinkedIn Post Builder turns a real milestone (for example a 14-day oratory sprint or a market-entry case final) into a ready-to-copy post for your profile.",
    actions: [{ label: "Build a LinkedIn post", href: "#streak-arena" }],
  },
  {
    topicId: "live-pods",
    keywords: ["live pod", "pod radar", "pod", "session", "seat", "today", "tonight", "host", "schedule", "timing"],
    text: `Live Pod Radar — peer-led sessions starting soon:\n${list(livePods.map((pod) => `${pod.time} · ${pod.title} — ${pod.host}, ${pod.hostNote} (${pod.availability})`))}`,
    actions: [{ label: "See live pods", href: "#live-pod-radar" }],
  },
  {
    topicId: "immersion",
    keywords: ["immersion", "delhi", "new delhi", "university immersion", "du "],
    text: `${galleryLine("University Immersion")}\n\nIt is also a current announcement on the site: "${announcements[0]}". Colleges can host an immersion through the partnership form.`,
    actions: [
      { label: "View the Immersion", href: "#experience-gallery" },
      { label: "Host an Immersion", href: "#partner-with-us" },
    ],
  },
  {
    topicId: "bangalore",
    keywords: ["bangalore", "bengaluru", "meetup", "mixer", "koramangala", "offline"],
    text: `${galleryLine("Bangalore")}\n\nIt is listed in the site announcements as "${announcements[1]}".`,
    actions: [{ label: "View the Bangalore mixer", href: "#experience-gallery" }],
  },
  {
    topicId: "shukla",
    keywords: ["shukla", "mrs", "fluency", "fluency chapter", "shweta"],
    text: `"${announcements[2]}" is a current announcement on the site.${shuklaPod ? ` ${shuklaPod.host} (${shuklaPod.hostNote}) hosts the ${shuklaPod.track} pod "${shuklaPod.title}" at ${shuklaPod.time} — ${shuklaPod.availability}.` : ""} The site does not list more detail on the chapters yet, so ask in the WhatsApp guild for dates.`,
    actions: [
      { label: "See her live pod", href: "#live-pod-radar" },
      { label: "Ask on WhatsApp", href: officialWhatsAppUrl },
    ],
  },
  {
    topicId: "events",
    keywords: ["grand prix", "mock press", "tournament", "debate", "wellness", "retreat", "gallery", "event", "competition", "burnout", "imposter"],
    text: `Live experiences and competitions:\n${list(galleryItems.map((item) => `${item.title} — ${item.description} (${item.note})`))}`,
    actions: [{ label: "Open the experience gallery", href: "#experience-gallery" }],
  },
  {
    topicId: "circle",
    keywords: ["circle", "matchmaker", "match", "quiz", "cohort", "find my", "find your", "peers", "group", "friends"],
    text: `Find Your Circle is a 3-step quiz that matches you to a cohort.\n\n1. Current profile:\n${list(profiles.map((profile) => `${profile.label} → ${profile.cohort}`))}\n\n2. Priority upskilling:\n${list(upskillingPriorities.map((item) => item.label))}\n\n3. Weekly commitment:\n${list(commitments.map((item) => `${item.label} — ${item.detail}`))}`,
    actions: [{ label: "Take the Circle quiz", href: "#circle-matchmaker" }],
  },
  {
    topicId: "mind-nutrients",
    keywords: ["mind nutrient", "nutrient", "peer teaching", "10 min", "10-min", "ten minute", "batch", "game theory", "economics", "teach", "timer", "case"],
    text: `Mind Nutrients is the peer teaching engine: one peer teaches a topic in a 10-minute batch, with a timer on the page to keep it tight. Current topics:\n${list(learningTopics.map((topic) => `${topic.title} — ${topic.detail}`))}`,
    actions: [{ label: "Start a 10-minute batch", href: "#intellectual-hub" }],
  },
  {
    topicId: "startup",
    keywords: ["startup", "launchpad", "co-founder", "cofounder", "founder", "mvp", "pitch deck", "deck", "angel", "incubation", "venture", "idea"],
    text: `Startup Launchpad matches complementary skills and tests early ideas:\n${list(startupBenefits)}`,
    actions: [{ label: "Open Startup Launchpad", href: "#intellectual-hub" }],
  },
  {
    topicId: "career-vault",
    keywords: ["benefit", "offer letter", "lor", "recommendation", "alum", "alumni", "vault", "career", "credential", "core committee", "what do i get", "perks", "tenure"],
    text: `National Core Committee benefits (Committee Benefits):\n${list(careerVaultItems.map((item) => `${item.title} — ${item.detail} (${item.note})`))}`,
    actions: [
      { label: "Open the Career Vault", href: "#governance-vault" },
      { label: "Meet the committee", href: "#roster-section" },
    ],
  },
  {
    topicId: "roster",
    keywords: ["president", "committee", "roster", "leader", "who runs", "who leads", "team", "marshal", "trustee", "curriculum"],
    text: `Current National Core Committee:\n${list(currentCommittee.map((member) => `${member.name} — ${member.role} (${member.affiliation})`))}\n\nPast committee:\n${list(pastCommittee.map((member) => `${member.name} — ${member.role}, ${member.affiliation}`))}`,
    actions: [
      { label: "See the roster", href: "#roster-section" },
      { label: "Committee benefits", href: "#governance-vault" },
    ],
  },
  {
    topicId: "partner",
    keywords: ["partner", "college", "brand", "sponsor", "hire", "collaborat", "company", "companies", "talent", "recruit", "university tie"],
    text: `${collegeIntro}\n\nWhat your college gets:\n${list(collegeBenefits.map(item => `${item.title} — ${item.detail}`))}\n\nBrands and companies can also explore a collaboration:\n${list(partnerOptions)}`,
    actions: [{ label: "For Colleges", href: "/colleges" }, { label: "Start a collaboration", href: "#partner-with-us" }],
  },
  {
    topicId: "join",
    keywords: ["join", "free", "fee", "cost", "price", "pay", "whatsapp", "sign up", "register", "member", "how many", "universities", "how do i start", "get started"],
    text: `Joining is free — no admission charge and no gatekeeping.\n${list(stats.map((stat) => `${stat.value} ${stat.label} — ${stat.detail}`))}\n\nJoin through the official WhatsApp guild, or warm up first in the Speaker Booth.`,
    actions: [
      { label: "Join on WhatsApp", href: officialWhatsAppUrl },
      { label: "Try the Speaker Booth", href: "#speaker-booth" },
    ],
  },
];

for (const item of initiatives) {
  topics.push({
    topicId: `initiative:${item.name}`,
    keywords: [item.name.toLowerCase()],
    text: `${item.name} (${item.group}) — ${item.detail}`,
    actions: [{ label: `Go to ${item.name}`, href: initiativeHref[item.name] ?? "#home" }],
  });
}

const greeting: AssistantReply = {
  topicId: "greeting",
  text: "Hi! I'm InteractUp AI — I answer from everything on this page: 13 initiatives, the Speaker Booth, streaks, circles, the Core Committee and partnerships. What would you like to know?",
  actions: [
    { label: "Speaker Booth", href: "#speaker-booth" },
    { label: "Find your circle", href: "#circle-matchmaker" },
  ],
};

const fallback: AssistantReply = {
  topicId: "fallback",
  text: "I couldn't find that on the InteractUp page. Try asking about the Speaker Booth, streaks and certificates, live pods, Find Your Circle, Mind Nutrients, Startup Launchpad, Core Committee benefits, or partnerships.",
  actions: [
    { label: "Skill Arena", href: "#skill-arena" },
    { label: "Startup & Circles", href: "#startup-circles" },
    { label: "Leadership", href: "#leadership-vault" },
    { label: "Partner With Us", href: "#partner-with-us" },
  ],
};

export const starterQuestions = [
  "What happens to my streak if I lose?",
  "How does the 30-Second Speaker Booth work?",
  "What do Core Committee members get?",
  "Can my college partner with InteractUp?",
] as const;

export const assistantGreeting = greeting;

function normalize(input: string): string {
  return ` ${input
    .toLowerCase()
    .replace(/[^a-z0-9&×\-\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
}

export function answerQuestion(question: string): AssistantReply {
  const text = normalize(question);
  if (text.trim() === "") return fallback;

  let best: Topic | undefined;
  let bestScore = 0;
  for (const topic of topics) {
    let score = 0;
    for (const keyword of topic.keywords) {
      // Match at a word start so "pod" finds "pods" but "32" does not match "132".
      if (text.includes(` ${keyword}`)) score += keyword.trim().split(" ").length * 2 + keyword.length / 20;
    }
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  if (best) return { topicId: best.topicId, text: best.text, actions: best.actions };
  if (/ (hi|hello|hey|namaste|hii) /.test(text)) return greeting;
  return fallback;
}
