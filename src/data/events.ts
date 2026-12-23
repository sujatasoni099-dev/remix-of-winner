export const eventCategories = [
  "Speaking and Debate", "Case and Strategy", "Global and Diplomacy",
  "Startup and Business", "Social Impact",
] as const;
export type EventCategory = typeof eventCategories[number];
export type InteractUpEvent = {
  title: string;
  date: `${number}-${number}-${number}`;
  timeLabel?: string;
  category: EventCategory;
  venue?: string;
  summary: string;
  note?: string;
};

export const events: readonly InteractUpEvent[] = [
  { title: "Chalo Sansad: National Education Reform Challenge", date: "2026-07-20", venue: "Jantar Mantar, New Delhi", category: "Social Impact", summary: "Students propose practical education reforms.", note: "Best performers get a chance to join the InteractUp core team and receive a special certificate." },
  { title: "SIGNAL: Pan-India Critical Thinking Competition, Grand Final", date: "2026-07-25", timeLabel: "10:00 AM IST", venue: "Online (Zoom)", category: "Speaking and Debate", summary: "Qualifier round followed by a grand final with expert judging." },
  { title: "Your Idea. Our Capital: 50K Sprint", date: "2026-08-07", venue: "Delhi NCR", category: "Startup and Business", summary: "Startup Committee initiative: 90-second pitch, interview round, then funded execution.", note: "Registrations opened on this date. Funding up to Rs 50,000 for selected teams." },
  { title: "Surprise Speaking Arena: September Month Battle", date: "2026-09-26", timeLabel: "8:00 PM to 8:45 PM", category: "Speaking and Debate", summary: "Skill Development Committee competition.", note: "Certificates for winners." },
  { title: "Emergency Spokesperson", date: "2026-10-17", venue: "Online", category: "Speaking and Debate", summary: "Crisis communication and quick thinking challenge." },
  { title: "The Decision Room", date: "2026-10-25", venue: "Online", category: "Case and Strategy", summary: "Real-world challenge simulation: quiz challenge, then case analysis and presentation before a panel of judges." },
  { title: "BRICS 2026: The De-Dollarization Summit", date: "2026-10-31", timeLabel: "10:30 AM IST", venue: "Online (Google Meet)", category: "Global and Diplomacy", summary: "Pan-India diplomatic simulation." },
  { title: "International Youth Summit 2026, November Edition", date: "2026-11-15", timeLabel: "6:30 PM IST", venue: "Online (Google Meet)", category: "Global and Diplomacy", summary: "International dialogue and collaboration conclave." },
  { title: "Shark Tank: On-the-Spot Product Innovation Challenge", date: "2026-11-29", timeLabel: "7:00 PM IST", venue: "Online (Google Meet)", category: "Startup and Business", summary: "Pitch a solution to a problem.", note: "Participation certificate; Rs 1,000 cash prize for the winner." },
  { title: "The Great Debate: Delimitation and the Future of Political Representation", date: "2026-12-13", timeLabel: "from 11:00 AM", category: "Speaking and Debate", summary: "Closed debate with limited seats.", note: "Certificate to the winner." },
  { title: "International Youth Summit 2026, December Edition", date: "2026-12-20", timeLabel: "6:30 PM IST", venue: "Online (Google Meet)", category: "Global and Diplomacy", summary: "16 delegates from 13 countries." },
  { title: "Case Conflict Round", date: "2026-12-20", timeLabel: "10:00 AM", venue: "Online", category: "Case and Strategy", summary: "A challenge built on dilemmas that tests analytical thinking, logical reasoning and decision-making under ambiguity." },
  { title: "Hustle and Market", date: "2026-12-31", timeLabel: "2:00 PM", venue: "Connaught Place, New Delhi", category: "Startup and Business", summary: "Start with Rs 100 and turn it into Rs 1,000 on the ground." },
  { title: "Turncoat", date: "2027-01-04", timeLabel: "11:00 AM", category: "Speaking and Debate", summary: "Practice ground where you argue for and against the same topic." },
];

export const signatureCompetitions = [
  { title: "Intense Speaking Battle", summary: "National-level speaking competition with semi-finals and a top-7 final." },
  { title: "Mock TEDx", summary: "Finalist stage talks and winners." },
  { title: "Brand Wars", summary: "Marketing showdown: Brand Innovation Challenge, then Crisis Management and Strategic Thinking." },
] as const;

export function localDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function eventStatus(event: InteractUpEvent, today: string): "Upcoming" | "Past" {
  return event.date >= today ? "Upcoming" : "Past";
}
export function partitionEvents(today: string, category = "All", source = events) {
  const filtered = source.filter(event => category === "All" || event.category === category);
  return {
    upcoming: filtered.filter(event => eventStatus(event, today) === "Upcoming").sort((a, b) => a.date.localeCompare(b.date)),
    past: filtered.filter(event => eventStatus(event, today) === "Past").sort((a, b) => b.date.localeCompare(a.date)),
  };
}
export function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
