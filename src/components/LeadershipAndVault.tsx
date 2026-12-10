import { useState } from "react";
import { ArrowUpRight, ChevronDown, Landmark, ShieldAlert, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ResilientImage } from "@/components/ResilientImage";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SectionHeading } from "@/components/SectionHeading";
import {
  accountabilityPolicy,
  careerVaultItems,
  currentCommittee,
  officialWhatsAppUrl,
  pastCommittee,
} from "@/data/interactUpData";

export function LeadershipAndVault() {
  const [rosterTenure, setRosterTenure] = useState<"current" | "past">("current");
  const [policyOpen, setPolicyOpen] = useState(false);
  const roster = rosterTenure === "current" ? currentCommittee : pastCommittee;

  return (
    <section id="leadership-vault" className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Institutional credibility"
          title="Leadership & Governance — National Core Committee & Career Vault"
          description="InteractUp is a registered non-profit youth organization. Core committee members receive leadership credentials, institutional letters, and access to the community's career network."
        />
        <Button asChild variant="outline" className="shrink-0">
          <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Volunteer for NGO Core <ArrowUpRight aria-hidden="true" /></a>
        </Button>
      </div>

      <div id="governance-vault" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {careerVaultItems.map((item, index) => (
          <article key={item.number} className="paper-soft color-panel flex min-h-48 flex-col justify-between gap-5 p-5" data-panel={(["midnight", "forest", "periwinkle", "plum"] as const)[index % 4]}>
            <div className="flex items-start justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase text-moss-deep">Charter deed {item.number}</span>
              <Landmark aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.detail}</p>
            </div>
            <p className="border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">{item.note}</p>
          </article>
        ))}
      </div>

      <section id="roster-section" className="grid items-center gap-8 border-y border-border py-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-moss-deep">National Core Committee</p>
            <h3 className="mt-1 font-headline text-3xl font-semibold text-foreground">Elected to lead the work.</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">University leaders guide curriculum, pods, and admissions across the guild.</p>
          </div>
          <div className="relative mx-auto grid aspect-square w-full max-w-[19rem] place-items-center" aria-label="National Core Committee orbital showcase">
            <div aria-hidden="true" className="orbit-ring absolute inset-6 rounded-full border border-dashed border-moss-border" />
            <div className="relative z-10 grid size-24 place-items-center rounded-full border border-moss-border bg-moss-tint text-center text-moss-deep shadow-sm">
              <div><Sparkles aria-hidden="true" className="mx-auto size-5" /><span className="mt-1 block font-mono text-[10px] font-semibold">CORE<br />IX</span></div>
            </div>
            {currentCommittee.map((member, index) => {
              const positionClass = [
                "left-1/2 top-0 -translate-x-1/2",
                "right-0 top-1/2 -translate-y-1/2",
                "bottom-0 left-1/2 -translate-x-1/2",
                "left-0 top-1/2 -translate-y-1/2",
              ][index] ?? "left-1/2 top-0 -translate-x-1/2";
              return (
                <div key={member.name} className={`absolute z-20 size-14 overflow-hidden rounded-full border-2 border-card bg-secondary shadow-md ${positionClass}`}>
                  <ResilientImage src={member.image} alt={member.name} loading="lazy" className="size-full object-cover" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-headline text-2xl font-semibold text-foreground">National Core Committee Roster</h3>
              <p className="mt-1 text-xs text-muted-foreground">Tenure {rosterTenure === "current" ? "2025–2026 (Active)" : "2024–2025"}</p>
            </div>
            <div className="flex gap-1 rounded-md border border-border bg-bg-soft p-1" role="group" aria-label="Choose committee tenure">
              <Button size="sm" variant={rosterTenure === "current" ? "secondary" : "ghost"} aria-pressed={rosterTenure === "current"} onClick={() => setRosterTenure("current")}>2025–2026</Button>
              <Button size="sm" variant={rosterTenure === "past" ? "secondary" : "ghost"} aria-pressed={rosterTenure === "past"} onClick={() => setRosterTenure("past")}>2024–2025</Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
            {roster.map((member, index) => (
              <article key={member.name} className="color-panel flex min-h-20 items-center gap-3 p-3" data-panel={(["forest", "periwinkle", "midnight", "plum"] as const)[index % 4]}>
                {"image" in member ? (
                  <ResilientImage src={member.image} alt={member.name} loading="lazy" className="size-12 shrink-0 rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-moss-tint font-headline text-lg font-semibold text-primary">
                    {member.name.split(" ").map((part) => part[0] ?? "").join("")}
                  </span>
                )}
                <div className="min-w-0">
                  <h4 className="truncate font-headline text-lg font-semibold text-foreground">{member.name}</h4>
                  <p className="font-mono text-[10px] font-medium text-primary">{member.role}</p>
                  <p className="text-[11px] text-muted-foreground">{member.affiliation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="policy-explainer" className="flex flex-col gap-5 border-b border-border pb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase text-moss-deep">Uncompromising standards</p>
            <h3 className="mt-1 font-headline text-3xl font-semibold text-foreground">Community Accountability & Demerit Policy</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Zero ego does not mean zero accountability. The peer trust contract keeps InteractUp respectful, timely, and free of freeloaders.</p>
          </div>
          <Button variant="outline" onClick={() => setPolicyOpen(true)} className="shrink-0"><ShieldAlert aria-hidden="true" /> Read the policy <ChevronDown aria-hidden="true" className="rotate-[-90deg]" /></Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-moss-border bg-moss-tint px-3 py-1.5 font-mono text-xs text-moss-deep">2× first offense</span>
          <span className="rounded-full border border-moss-border bg-moss-tint px-3 py-1.5 font-mono text-xs text-moss-deep">3× second offense</span>
          <span className="rounded-full border border-moss-border bg-moss-tint px-3 py-1.5 font-mono text-xs text-moss-deep">4× repeated offenses</span>
          <span className="rounded-full border border-border bg-bg-soft px-3 py-1.5 font-mono text-xs text-foreground">32-point review threshold</span>
        </div>
      </section>

      <Dialog open={policyOpen} onOpenChange={setPolicyOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Community Accountability & Demerit Policy</DialogTitle>
            <DialogDescription>How the peer trust contract protects members and session hosts.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-5">
            {accountabilityPolicy.map((item, index) => (
              <article key={item.title} className="border-t border-border pt-4">
                <p className="font-mono text-[10px] font-semibold uppercase text-moss-deep">Policy {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-headline text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}