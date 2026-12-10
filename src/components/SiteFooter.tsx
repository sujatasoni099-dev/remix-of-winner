import { ArrowUpRight, AudioLines, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { officialWhatsAppUrl } from "@/data/interactUpData";

const communityHighlights = [
  "5,400+ builders",
  "180+ universities",
  "400+ peer strategy sessions",
  "12 campus startups incubated",
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="ticker-track overflow-hidden border-b border-border py-3">
        <div className="ticker-runner ticker-reverse flex w-max items-center gap-4 pr-4">
          {[...communityHighlights, ...communityHighlights].map((highlight, index) => (
            <span key={`${highlight}-${index}`} className="flex items-center gap-4 font-mono text-[10px] font-medium uppercase text-moss-deep">
              {highlight}<span aria-hidden="true" className="size-1 rounded-full bg-primary" />
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-9 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" className="flex items-center gap-2.5" aria-label="InteractUp home">
            <span className="grid size-9 place-items-center rounded-md bg-moss-tint text-primary"><AudioLines aria-hidden="true" className="size-5" /></span>
            <span className="font-headline text-2xl font-semibold text-foreground">InteractUp</span>
          </a>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button asChild variant="outline">
              <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">WhatsApp Direct Concierge <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="secondary">
              <a href="/downloads/interactup-project.zip" download="interactup-project.zip">Download project ZIP <Download aria-hidden="true" /></a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <FooterColumn title="Ecosystem" links={[
            { label: "Oratory Lab", href: "#speaker-booth" },
            { label: "Live Pods", href: "#live-pod-radar" },
            { label: "Streak Arena", href: "#streak-arena" },
          ]} />
          <FooterColumn title="Initiatives" links={[
            { label: "Circle Matchmaker", href: "#circle-matchmaker" },
            { label: "Immersion 2026", href: "#experience-gallery" },
            { label: "Startup Launch", href: "#intellectual-hub" },
          ]} />
          <FooterColumn title="Intelligence" links={[
            { label: "Executive Career Vault", href: "#governance-vault" },
            { label: "Mind Nutrients", href: "#intellectual-hub" },
            { label: "Impact & Roster", href: "#roster-section" },
          ]} />
          <FooterColumn title="Governance" links={[
            { label: "Leadership Charter", href: "#leadership-vault" },
            { label: "Accountability Policy", href: "#policy-explainer" },
            { label: "Institutional Inquiries", href: "#partner-with-us" },
          ]} />
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 InteractUp Collegiate Executive Council. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span title="No privacy policy page was included in the supplied HTML">Privacy Policy</span>
            <span title="No terms page was included in the supplied HTML">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-mono text-[10px] font-semibold uppercase text-foreground">{title}</h2>
      {links.map((link) => <a key={link.label} href={link.href} className="text-xs text-muted-foreground transition-colors hover:text-primary">{link.label}</a>)}
    </div>
  );
}