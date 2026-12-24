import { ArrowUpRight, Mic2 } from "lucide-react";

import { AssistantWidget } from "@/components/AssistantWidget";
import { Button } from "@/components/ui/button";
import { HomeHighlights } from "@/components/HomeHighlights";
import { HomeVideoHighlights } from "@/components/HomeVideoHighlights";
import { HeroSection } from "@/components/HeroSection";
import { LeadershipAndVault } from "@/components/LeadershipAndVault";
import { Navbar } from "@/components/Navbar";
import { PartnerHub } from "@/components/PartnerHub";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SkillArena } from "@/components/SkillArena";
import { StartupAndCircles } from "@/components/StartupAndCircles";
import { officialWhatsAppUrl } from "@/data/interactUpData";

export function InteractUpApp() {
  return (
    <div className="site-shell">
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <Reveal><HomeHighlights /></Reveal>
          <Reveal><HomeVideoHighlights /></Reveal>
          <Reveal><SkillArena /></Reveal>
          <Reveal><StartupAndCircles /></Reveal>
          <Reveal><LeadershipAndVault /></Reveal>
          <Reveal><PartnerHub /></Reveal>
          <section className="relative overflow-hidden bg-pine-dark px-4 py-16 text-primary-foreground sm:py-20">
            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
              <p className="rounded-full border border-moss-border bg-moss-sage/40 px-3 py-1 font-mono text-[10px] font-semibold uppercase">Learn. Connect. Grow.</p>
              <h2 className="font-headline text-4xl font-medium leading-tight sm:text-5xl">Find your voice. Grow with your community.</h2>
              <p className="max-w-2xl text-sm leading-6 text-primary-foreground/80 sm:text-base">
                Join a registered national-level NGO bringing free public speaking, peer learning and leadership opportunities to students.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button asChild size="lg" variant="secondary">
                  <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Join the community <ArrowUpRight aria-hidden="true" /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <a href="#speaker-booth"><Mic2 aria-hidden="true" /> Book an oratory diagnostic</a>
                </Button>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-3 font-mono text-[10px] text-primary-foreground/75">
                <span>Free forever</span><span>Peer-led</span><span>Inter-collegiate</span>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
      <AssistantWidget />
    </div>
  );
}