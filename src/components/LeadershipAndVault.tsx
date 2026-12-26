import { ArrowUpRight, Landmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import {
  careerVaultItems,
  officialWhatsAppUrl,
} from "@/data/interactUpData";

export function LeadershipAndVault() {
  return (
    <section id="leadership-vault" className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Institutional credibility"
          title="Leadership & committee benefits"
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
              <span className="font-mono text-xs font-semibold uppercase text-moss-deep">Benefit {item.number}</span>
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



    </section>
  );
}
