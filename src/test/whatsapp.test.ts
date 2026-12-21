import { afterEach, describe, expect, it, vi } from "vitest";

import { WHATSAPP_INVITE_URL, WHATSAPP_NUMBER } from "@/data/contact";

afterEach(() => {
  vi.doUnmock("@/data/contact");
  vi.resetModules();
});

describe("WhatsApp contact configuration", () => {
  it("leaves the owner invite placeholder and recipient empty", () => {
    expect(WHATSAPP_INVITE_URL).toBe("https://chat.whatsapp.com");
    expect(WHATSAPP_NUMBER).toBe("");
  });

  it("keeps the recipient picker when no number is configured", async () => {
    const { makeWhatsAppMessageUrl } = await import("@/lib/whatsapp");
    expect(makeWhatsAppMessageUrl("Hello & welcome")).toBe(
      "https://wa.me/?text=Hello%20%26%20welcome",
    );
  });

  it("targets the configured digits-only number and encodes the message", async () => {
    // Test-only fixture, not a real owner contact.
    vi.doMock("@/data/contact", () => ({ WHATSAPP_NUMBER: "910000000000" }));
    const { makeWhatsAppMessageUrl } = await import("@/lib/whatsapp");
    expect(makeWhatsAppMessageUrl("Pod 01? Yes!")).toBe(
      "https://wa.me/910000000000?text=Pod%2001%3F%20Yes!",
    );
  });

  it("reads the official invite from the shared configuration", async () => {
    vi.doMock("@/data/contact", () => ({ WHATSAPP_INVITE_URL: "https://example.com/test-invite" }));
    const { officialWhatsAppUrl } = await import("@/data/interactUpData");
    expect(officialWhatsAppUrl).toBe("https://example.com/test-invite");
  });
});