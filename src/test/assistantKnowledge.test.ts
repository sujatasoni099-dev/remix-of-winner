import { describe, expect, it } from "vitest";

import { initiatives } from "@/data/interactUpData";
import { answerQuestion, starterQuestions } from "@/lib/assistantKnowledge";

describe("InteractUp AI answers", () => {
  it("says a loss pauses the streak instead of resetting it", () => {
    const reply = answerQuestion("What happens to my streak if I lose?");
    expect(reply.topicId).toBe("streak");
    expect(reply.text).toContain("a loss pauses your streak, it never resets it");
    expect(reply.actions[0]?.href).toBe("#streak-arena");
  });

  it("explains the 2x/3x/4x multipliers and the 32-point threshold", () => {
    const reply = answerQuestion("how do demerit multipliers work");
    expect(reply.topicId).toBe("policy");
    expect(reply.text).toContain("2× multiplier on the first offense, 3× on the second and 4×");
    expect(reply.text).toContain("32 negative accountability points");
  });

  it("lists every initiative from the site data", () => {
    const reply = answerQuestion("Tell me all the initiatives");
    for (const item of initiatives) expect(reply.text).toContain(item.name);
  });

  it.each([
    ["How does the 30-Second Speaker Booth work?", "speaker-booth", "#speaker-booth"],
    ["What do Core Committee members get?", "career-vault", "#governance-vault"],
    ["Tell me about the New Delhi immersion", "immersion", "#experience-gallery"],
    ["bangalore meetup?", "bangalore", "#experience-gallery"],
    ["Mrs. Shukla's Fluency Chapters", "shukla", "#live-pod-radar"],
    ["help me find my circle", "circle", "#circle-matchmaker"],
    ["what is mind nutrients", "mind-nutrients", "#intellectual-hub"],
    ["I need a co-founder for my startup", "startup", "#intellectual-hub"],
    ["Can my college partner with you?", "partner", "#partner-with-us"],
    ["is it free to join", "join", "https://chat.whatsapp.com"],
  ])("routes %j to %s", (question, topicId, href) => {
    const reply = answerQuestion(question);
    expect(reply.topicId).toBe(topicId);
    expect(reply.actions[0]?.href).toBe(href);
  });

  it("gives every starter question a real answer with a scroll button", () => {
    for (const question of starterQuestions) {
      const reply = answerQuestion(question);
      expect(reply.topicId).not.toBe("fallback");
      expect(reply.actions.length).toBeGreaterThan(0);
    }
  });

  it("falls back with section buttons for unrelated questions", () => {
    const reply = answerQuestion("xyzzy quantum pizza");
    expect(reply.topicId).toBe("fallback");
    expect(reply.actions.length).toBeGreaterThan(0);
  });
});
