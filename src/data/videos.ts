export type InteractUpVideo = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
};

export const videos = {
  internationalYouthSummit: {
    id: "DgfC5huvNvr",
    title: "International Youth Summit 2026",
    description: "Delegates from across the world on one online stage.",
  },
  signal: {
    id: "Dc6BUA7yLba",
    title: "SIGNAL: Pan-India Critical Thinking Competition",
    description: "Qualifier and grand final, judged live.",
  },
  brics: {
    id: "DeIs7eISf-u",
    title: "BRICS 2026 Diplomatic Championship",
    description: "A pan-India diplomatic simulation.",
  },
  nationalCommittee: {
    id: "DdIc02dSqRz",
    title: "National Committee 2026-27",
    description: "How InteractUp's national committees work and recruit.",
  },
  groupDiscussions: {
    id: "DcQcsE6ygVR",
    title: "Group discussions, made easier",
    description: "A quick lesson from InteractUp's skills content.",
  },
  businessExpos: {
    id: "DfCoh-ZSksI",
    title: "Looking for business expos?",
    description: "InteractUp's guide to business expos and summits.",
  },
} as const satisfies Record<string, InteractUpVideo>;

export const homeVideos = [
  videos.internationalYouthSummit,
  videos.signal,
  videos.brics,
] as const;
