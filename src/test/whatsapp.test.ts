import { describe, expect, it } from "vitest";
import { WHATSAPP_INVITE_URL, WHATSAPP_NUMBER, CONTACT_EMAIL, LINKEDIN_URL, INSTAGRAM_URL, INSTAGRAM_EVENTS_URL } from "@/data/contact";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

describe("Official contact destinations", () => {
  it("uses the official invite", () => { expect(WHATSAPP_INVITE_URL).toBe("https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"); });
  it("targets the admin and encodes inquiry details", () => {
    expect(WHATSAPP_NUMBER).toBe("918383848516");
    expect(makeWhatsAppMessageUrl("Hello & welcome")).toBe("https://wa.me/918383848516?text=Hello%20%26%20welcome");
  });
  it("uses the official email", () => { expect(CONTACT_EMAIL).toBe("admin@interactup.in"); });
  it("uses the official LinkedIn", () => { expect(LINKEDIN_URL).toBe("https://www.linkedin.com/company/interactup/"); });
  it("uses the official Instagram", () => { expect(INSTAGRAM_URL).toBe("https://www.instagram.com/interactup/"); });
  it("uses the official events Instagram", () => { expect(INSTAGRAM_EVENTS_URL).toBe("https://www.instagram.com/interactup_competitions_events/"); });
});
