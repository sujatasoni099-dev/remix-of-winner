import { ArrowDownRight, ArrowUpRight, Mic2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { officialWhatsAppUrl } from "@/data/interactUpData";

export function HeroSection() {
  return (
    <section id="home" className="mx-auto max-w-7xl px-4 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-10 lg:px-8">
      <div className="paper-cutout color-panel flex flex-col items-start gap-4 p-5 sm:gap-6 sm:p-8 lg:p-10" data-panel="periwinkle">
        <span className="inline-flex items-center gap-2 rounded-full border border-moss-border bg-moss-tint px-3 py-1.5 font-mono text-[11px] font-semibold uppercase text-moss-deep">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          Cohort IX sprints active
        </span>

        <h1 className="max-w-5xl font-headline text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl lg:text-7xl">
          Master the art of <span className="italic text-primary">spoken conviction.</span>
          <span className="mt-2 block text-3xl font-normal sm:text-4xl lg:text-5xl">Zero ego. Zero corporate noise.</span>
        </h1>

        <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
          InteractUp is a peer-directed oratory studio and student builder guild. Conquer stage fear, find wellness support circles, and build lifelong friendships in a 100% free community.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Join official WhatsApp <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href="#circle-matchmaker">Find your circle <ArrowDownRight aria-hidden="true" /></a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#speaker-booth"><Mic2 aria-hidden="true" /> Try the 30-second booth</a>
          </Button>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">5,400+ members · 180+ universities · 100% free</p>
      </div>
    </section>
  );
}
