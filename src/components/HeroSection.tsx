import { useRef } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Mic2, UsersRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { communityPillars, initiatives, livePods, officialWhatsAppUrl, stats } from "@/data/interactUpData";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const podsRef = useRef<HTMLDivElement>(null);
  const doubledInitiatives = [...initiatives, ...initiatives];
  const doubledAnnouncements = [
    "New Delhi University Immersion",
    "Bangalore Chapter Meetup",
    "Mrs. Shukla's Fluency Chapters",
    "New Delhi University Immersion",
    "Bangalore Chapter Meetup",
    "Mrs. Shukla's Fluency Chapters",
  ];

  const scrollPods = (direction: "left" | "right") => {
    podsRef.current?.scrollBy({ left: direction === "left" ? -340 : 340, behavior: "smooth" });
  };

  return (
    <>
      <section id="home" className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-14 pt-7 sm:px-6 sm:pt-10 lg:px-8 lg:pb-20">
        <div className="ticker-track -mx-4 overflow-hidden border-y border-border bg-secondary/60 py-2.5 sm:-mx-6 lg:-mx-8">
          <div className="ticker-runner flex w-max items-center gap-5 pr-5" aria-label="Community announcements">
            {doubledAnnouncements.map((announcement, index) => (
              <span key={`${announcement}-${index}`} className="flex items-center gap-5 font-mono text-[11px] font-medium uppercase text-moss-deep">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                {announcement}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-6 py-2 sm:py-5">
          <div className="paper-cutout color-panel flex flex-col gap-6 p-5 sm:p-8 lg:p-10" data-panel="periwinkle">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-moss-border bg-moss-tint px-3 py-1.5 font-mono text-[11px] font-semibold uppercase text-moss-deep">
                <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                Cohort IX sprints active
              </span>
              <span className="font-mono text-[11px] uppercase text-muted-foreground">14+ initiatives · 5,400+ confident builders</span>
            </div>

            <h1 className="max-w-5xl font-headline text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl lg:text-7xl">
              Master the art of <span className="italic text-primary">spoken conviction.</span>
              <span className="mt-2 block text-3xl font-normal sm:text-4xl lg:text-5xl">Zero ego. Zero corporate noise.</span>
            </h1>

            <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
              InteractUp is a peer-directed oratory studio and student builder guild. Conquer stage fear, find wellness support circles, and build lifelong friendships in a 100% free community.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#circle-matchmaker">Find your circle <ArrowDownRight aria-hidden="true" /></a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Join official WhatsApp <ArrowUpRight aria-hidden="true" /></a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#speaker-booth"><Mic2 aria-hidden="true" /> Try the 30-second booth</a>
              </Button>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-3 border-y border-border py-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
            {communityPillars.map((pillar) => (
              <div key={pillar.mark} className="flex gap-3 px-0 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-xs font-semibold text-moss-deep">{pillar.mark}</span>
                <div>
                  <h2 className="font-headline text-lg font-semibold text-foreground">{pillar.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className="paper-soft color-panel relative flex min-h-28 flex-col justify-between p-4" data-panel={(["midnight", "forest", "periwinkle", "plum"] as const)[index % 4]}>
                <span className="font-mono text-[10px] font-semibold uppercase text-muted-foreground">{stat.label}</span>
                <strong className="font-headline text-2xl font-semibold text-foreground sm:text-3xl">{stat.value}</strong>
                <span className="text-[11px] text-muted-foreground">{stat.detail}</span>
              </div>
            ))}
          </div>

          <div className="ticker-track overflow-hidden rounded-md border-y border-border py-3">
            <div className="ticker-runner flex w-max items-center gap-3 pr-3">
              {doubledInitiatives.map((initiative, index) => (
                <span key={`${initiative.name}-${index}`} className="rounded-full border border-moss-border bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                  {initiative.name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4" id="live-pod-radar">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase text-moss-deep">Live Pod Radar</p>
                <h2 className="mt-1 font-headline text-2xl font-semibold text-foreground sm:text-3xl">Starting in the next 45 minutes</h2>
              </div>
              <div className="hidden gap-2 sm:flex">
                <Button variant="outline" size="icon" title="Previous pods" aria-label="Previous pods" onClick={() => scrollPods("left")}><ArrowLeft aria-hidden="true" /></Button>
                <Button variant="outline" size="icon" title="Next pods" aria-label="Next pods" onClick={() => scrollPods("right")}><ArrowRight aria-hidden="true" /></Button>
              </div>
            </div>
            <div ref={podsRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-5 pt-2">
              {livePods.map((pod, index) => (
                <article key={pod.number} className="paper-cutout color-panel relative flex min-h-56 w-[min(84vw,340px)] shrink-0 snap-start flex-col justify-between gap-5 p-5" data-panel={(["forest", "midnight", "plum", "periwinkle"] as const)[index % 4]}>
                  <span aria-hidden="true" className="tape-strip left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rotate-1" />
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase text-moss-deep">Pod {pod.number} · {pod.track}</span>
                      <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-medium text-secondary-foreground">{pod.availability}</span>
                    </div>
                    <h3 className="font-headline text-xl font-semibold leading-snug text-foreground">{pod.title}</h3>
                    <p className="text-xs text-muted-foreground">Host: <span className="font-semibold text-foreground">{pod.host}</span> · {pod.hostNote}</p>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                    <span className="font-mono text-xs text-muted-foreground">{pod.time}</span>
                    <Button asChild size="sm">
                      <a href={makeWhatsAppMessageUrl(`Hi InteractUp, I would like to join Pod ${pod.number}: ${pod.title}.`)} target="_blank" rel="noreferrer">{pod.action}</a>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
            <div className="flex justify-center gap-2 sm:hidden">
              <Button variant="outline" size="icon" title="Previous pods" aria-label="Previous pods" onClick={() => scrollPods("left")}><ArrowLeft aria-hidden="true" /></Button>
              <Button variant="outline" size="icon" title="Next pods" aria-label="Next pods" onClick={() => scrollPods("right")}><ArrowRight aria-hidden="true" /></Button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <UsersRound aria-hidden="true" className="size-4 text-primary" />
            <span>Peer-led. Inter-collegiate. Free forever.</span>
          </div>
        </div>
      </section>
    </>
  );
}