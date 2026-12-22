import { describe, expect, it } from "vitest";
import { careerVaultItems, initiatives, organizationFacts, stats } from "@/data/interactUpData";
import { formatCollegeInquiry } from "@/data/colleges";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";
import { answerQuestion } from "@/lib/assistantKnowledge";

describe("InteractUp verified facts", () => {
  it("uses 6,000+ community members", () => { expect(organizationFacts.members).toBe("6,000+ community members"); expect(stats[0]?.value).toBe("6,000+"); });
  it("uses 45+ campuses", () => { expect(organizationFacts.campuses).toBe("45+ campuses"); expect(stats[1]?.value).toBe("45+"); });
  it("contains 13 initiatives without removing tool views", () => { expect(initiatives).toHaveLength(13); expect(stats[2]?.value).toBe("13"); });
  it("is 100% free", () => { expect(organizationFacts.access).toBe("100% free"); });
  it("was founded in 2025", () => { expect(organizationFacts.founded).toBe(2025); });
  it("is based in Delhi", () => { expect(organizationFacts.location).toBe("Delhi"); });
  it("is a registered national-level NGO", () => { expect(organizationFacts.status).toBe("Registered national-level NGO"); });
  it("keeps only the four plain committee benefits", () => { expect(careerVaultItems.map(item => item.title)).toEqual(["Official Offer Letter", "Certificate of Tenure Completion", "Letter of Recommendation", "Alumni Network"]); });
  it("answers with the verified organisation facts", () => { expect(answerQuestion("when was the organisation founded").text).toContain("2025"); expect(answerQuestion("community size").text).toContain("6,000+"); });
});

describe("College inquiry", () => {
  it("includes all five fields in the admin WhatsApp draft", () => {
    const details = { college: "Example College", contact: "Asha Example", email: "asha@example.com", city: "Delhi", message: "Please share chapter details & timings." };
    const url = new URL(makeWhatsAppMessageUrl(formatCollegeInquiry(details)));
    expect(url.origin + url.pathname).toBe("https://wa.me/918383848516");
    const message = url.searchParams.get("text");
    expect(message).toContain("College: Example College"); expect(message).toContain("Contact person: Asha Example"); expect(message).toContain("Email: asha@example.com"); expect(message).toContain("City: Delhi"); expect(message).toContain("Message: Please share chapter details & timings.");
  });
});
