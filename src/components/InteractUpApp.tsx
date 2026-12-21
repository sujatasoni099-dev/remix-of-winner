import { ArrowUpRight, Mic2 } from "lucide-react";

import { AssistantWidget } from "@/components/AssistantWidget";
import { Button } from "@/components/ui/button";
import { HomeHighlights } from "@/components/HomeHighlights";
import { HeroSection } from "@/components/HeroSection";
import { LeadershipAndVault } from "@/components/LeadershipAndVault";
import { Navbar } from "@/components/Navbar";
import { PartnerHub } from "@/components/PartnerHub";
import { ResilientImage } from "@/components/ResilientImage";
import { SiteFooter } from "@/components/SiteFooter";
import { SkillArena } from "@/components/SkillArena";
import { StartupAndCircles } from "@/components/StartupAndCircles";
import backgroundImage from "@/assets/interactup-background.jpg";
import { officialWhatsAppUrl } from "@/data/interactUpData";

export function InteractUpApp() {
  return (
    <div className="site-shell">
      <div className="site-wallpaper" aria-hidden="true">
        <ResilientImage src={backgroundImage} alt="" className="size-full" />
      </div>
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <HomeHighlights />
          <SkillArena />
          <StartupAndCircles />
          <LeadershipAndVault />
          <PartnerHub />
          <section className="relative overflow-hidden bg-pine-dark px-4 py-16 text-primary-foreground sm:py-20">
            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
              <p className="rounded-full border border-moss-border bg-moss-sage/40 px-3 py-1 font-mono text-[10px] font-semibold uppercase">The arena awaits</p>
              <h2 className="font-headline text-4xl font-medium leading-tight sm:text-5xl">Do not remain a spectator. Enter the arena.</h2>
              <p className="max-w-2xl text-sm leading-6 text-primary-foreground/80 sm:text-base">
                No admission charge. No corporate sponsors pitching credit cards. A free, peer-directed community for students and ambitious builders ready to speak with unshakeable conviction.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button asChild size="lg" variant="secondary">
                  <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Join official WhatsApp guild <ArrowUpRight aria-hidden="true" /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <a href="#speaker-booth"><Mic2 aria-hidden="true" /> Book an oratory diagnostic</a>
                </Button>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-3 font-mono text-[10px] text-primary-foreground/75">
                <span>Free forever</span><span>Peer direct</span><span>Inter-collegiate</span>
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