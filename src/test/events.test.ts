import { describe, expect, it } from "vitest";
import { eventCategories, eventStatus, events, localDateKey, partitionEvents, signatureCompetitions } from "@/data/events";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

describe("Supplied event calendar", () => {
  it("contains the 14 supplied events and three undated signature competitions", () => {
    expect(events).toHaveLength(14);
    expect(signatureCompetitions.map(item => item.title)).toEqual(["Intense Speaking Battle", "Mock TEDx", "Brand Wars"]);
    expect(events.find(event => event.title === "Turncoat")?.date).toBe("2027-01-04");
  });
  it("keeps an event upcoming for its entire calendar date", () => {
    const event = events.find(item => item.title === "Hustle and Market")!;
    expect(eventStatus(event, "2026-12-31")).toBe("Upcoming");
    expect(eventStatus(event, "2027-01-01")).toBe("Past");
  });
  it("uses the local calendar date, with zero-padded month and day", () => {
    expect(localDateKey(new Date(2027, 0, 4, 23, 59))).toBe("2027-01-04");
  });
  it("shows the next two upcoming events soonest first on December 23", () => {
    expect(partitionEvents("2026-12-23").upcoming.map(event => event.title)).toEqual(["Hustle and Market", "Turncoat"]);
  });
  it("sorts past events most recent first", () => {
    const past = partitionEvents("2026-12-23").past;
    expect(past.slice(0, 2).map(event => event.date)).toEqual(["2026-12-20", "2026-12-20"]);
    expect(past.at(-1)?.date).toBe("2026-07-20");
    expect(past.every((event, index) => index === 0 || (past[index - 1]?.date ?? "") >= event.date)).toBe(true);
  });
  it.each(eventCategories)("filters both lists to %s", category => {
    const lists = partitionEvents("2026-12-23", category);
    const combined = [...lists.upcoming, ...lists.past];
    expect(combined.length).toBe(events.filter(event => event.category === category).length);
    expect(combined.every(event => event.category === category)).toBe(true);
  });
  it("has no upcoming events after the final supplied date", () => {
    expect(partitionEvents("2027-01-05").upcoming).toHaveLength(0);
    expect(partitionEvents("2027-01-05").past).toHaveLength(14);
  });
  it("prefills an event-specific question to the shared WhatsApp admin", () => {
    const title = "Hustle and Market";
    const url = new URL(makeWhatsAppMessageUrl(`Hello InteractUp, I would like to ask about ${title}.`));
    expect(url.origin + url.pathname).toBe("https://wa.me/918383848516");
    expect(url.searchParams.get("text")).toContain(title);
  });
});