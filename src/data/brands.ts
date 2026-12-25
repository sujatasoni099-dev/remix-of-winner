export const brandIntro = "InteractUp is a registered national-level NGO founded in 2025 and based in Delhi. It connects students, young professionals, creators and aspiring entrepreneurs across India with competitions, live projects and international summits.";

type BrandCard = {
  readonly title: string;
  readonly detail?: string;
};

export const brandAudiences: readonly BrandCard[] = [
  { title: "Students on 45+ campuses" },
  { title: "Young professionals and city circles" },
  { title: "Aspiring entrepreneurs and startup teams" },
  { title: "Content creators" },
  { title: "International delegates", detail: "The December 2026 International Youth Summit had 16 delegates from 13 countries." },
];

export const brandCollaborations: readonly BrandCard[] = [
  { title: "Live projects", detail: "Industry projects executed by student teams, such as mystery audits, fixed asset audits and stock audits." },
  { title: "Research", detail: "Pan-India market and youth research." },
  { title: "Campus activation", detail: "Youth awareness and brand activations on partner campuses." },
  { title: "Branded competitions and corporate collaborations", detail: "For example Brand Wars, a marketing showdown with a Brand Innovation Challenge and a Crisis Management and Strategic Thinking round." },
  { title: "Content creator community", detail: "Video content projects for real estate, cafes and food businesses, event promotions and other industries." },
  { title: "AI Builders and Founders community" },
];

export type BrandInquiry = {
  organization: string;
  contact: string;
  email: string;
  goal: string;
};

export function formatBrandInquiry(details: BrandInquiry): string {
  return [
    "Hello InteractUp, I would like to explore a brand partnership.",
    `Organization: ${details.organization}`,
    `Contact: ${details.contact}`,
    `Email: ${details.email}`,
    `Goal: ${details.goal}`,
  ].join("\n");
}
