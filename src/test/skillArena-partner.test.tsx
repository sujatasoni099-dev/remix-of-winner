import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const configuration = vi.hoisted(() => ({ partnerUrl: "" }));
vi.mock("@/data/contact", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/data/contact")>(),
  get PARTNER_INQUIRY_URL() { return configuration.partnerUrl; },
}));

import { SkillArena } from "@/components/SkillArena";
import { PartnerHub } from "@/components/PartnerHub";

beforeEach(() => {
  configuration.partnerUrl = "";
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(max-width: 1023px)",
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

describe("Compact Skill Arena", () => {
  it("keeps booth, streak, and certificate state across tab switches", () => {
    render(<SkillArena />);
    fireEvent.click(screen.getByRole("button", { name: "Use sample take" }));
    const transcript = screen.getByText(/Good leadership starts by listening/).textContent;
    fireEvent.click(screen.getByRole("tab", { name: "Streak Ladder" }));
    fireEvent.click(screen.getByRole("button", { name: "Simulate win (+1)" }));
    expect(screen.getByText("15 days")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Post & Certificate" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Certificate name" }), { target: { value: "Test Fellow" } });
    fireEvent.click(screen.getByRole("tab", { name: "Speaker Booth" }));
    expect(screen.getByText(/Good leadership starts by listening/).textContent).toBe(transcript);
    expect(screen.getByText("00:00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Streak Ladder" }));
    expect(screen.getByText("15 days")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Post & Certificate" }));
    expect(screen.getByRole("textbox", { name: "Certificate name" })).toHaveValue("Test Fellow");
  });

  it("reveals both existing hash targets and direct assistant scroll targets", () => {
    render(<SkillArena />);
    act(() => {
      window.history.replaceState(null, "", "/#streak-arena");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("tab", { name: "Streak Ladder" })).toHaveAttribute("aria-selected", "true");
    act(() => document.getElementById("speaker-booth")?.scrollIntoView());
    expect(screen.getByRole("tab", { name: "Speaker Booth" })).toHaveAttribute("aria-selected", "true");
  });

  it("shows all activities without tabs at desktop sizes", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
    render(<SkillArena />);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Use sample take" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Simulate win (+1)" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy post" })).toBeInTheDocument();
  });
});

describe("Partner inquiry destination", () => {
  it("preserves the WhatsApp draft when the external link is empty", () => {
    render(<PartnerHub />);
    fireEvent.change(screen.getByLabelText("Organization name"), { target: { value: "Test College" } });
    fireEvent.change(screen.getByLabelText("Contact name"), { target: { value: "Test Contact" } });
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "test@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Prepare WhatsApp inquiry/ }));
    const link = screen.getByRole("link", { name: /Open WhatsApp draft/ });
    expect(decodeURIComponent(link.getAttribute("href") ?? "")).toContain("Organization: Test College");
    expect(screen.queryByRole("link", { name: /Open partnership form/ })).not.toBeInTheDocument();
  });

  it("uses the configured external link without in-page fields", () => {
    configuration.partnerUrl = "https://example.com/test-partner-form";
    render(<PartnerHub />);
    const link = screen.getByRole("link", { name: /Open partnership form/ });
    expect(link).toHaveAttribute("href", configuration.partnerUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});