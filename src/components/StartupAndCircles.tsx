import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Clock3, RotateCcw, Rocket, UsersRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ResilientImage } from "@/components/ResilientImage";
import { SectionHeading } from "@/components/SectionHeading";
import {
  commitments,
  galleryFilters,
  galleryItems,
  learningTopics,
  profiles,
  startupBenefits,
  upskillingPriorities,
} from "@/data/interactUpData";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

function formatTimer(seconds: number): string {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export function StartupAndCircles() {
  const [profileValue, setProfileValue] = useState("student");
  const [priorityValue, setPriorityValue] = useState("speaking");
  const [commitmentValue, setCommitmentValue] = useState("weekly");
  const [galleryFilter, setGalleryFilter] = useState("all");
  const galleryRef = useRef<HTMLDivElement>(null);
  const selectedProfile = profiles.find((profile) => profile.value === profileValue);
  const selectedPriority = upskillingPriorities.find((priority) => priority.value === priorityValue);
  const selectedCommitment = commitments.find((commitment) => commitment.value === commitmentValue);
  const filteredGallery = galleryFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === galleryFilter);

  const scrollGallery = (direction: "left" | "right") => {
    galleryRef.current?.scrollBy({ left: direction === "left" ? -360 : 360, behavior: "smooth" });
  };

  return (
    <section id="startup-circles" className="flex flex-col gap-16 py-16 sm:gap-20 sm:py-20">
      <div id="experience-gallery" className="bg-bg-soft py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Atmosphere & proof of work"
              title="Live experiences and active competitions"
              description="From national oratory arenas in New Delhi to closed-door Bangalore builder retreats."
            />
            <div className="hidden gap-2 sm:flex">
              <Button variant="outline" size="icon" title="Previous gallery items" aria-label="Previous gallery items" onClick={() => scrollGallery("left")}><ArrowLeft aria-hidden="true" /></Button>
              <Button variant="outline" size="icon" title="Next gallery items" aria-label="Next gallery items" onClick={() => scrollGallery("right")}><ArrowRight aria-hidden="true" /></Button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter experiences">
            {galleryFilters.map((filter) => (
              <Button
                key={filter.value}
                size="sm"
                variant={galleryFilter === filter.value ? "default" : "outline"}
                aria-pressed={galleryFilter === filter.value}
                onClick={() => setGalleryFilter(filter.value)}
                className="shrink-0"
              >
                {filter.label}
              </Button>
            ))}
          </div>

          <div ref={galleryRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-5 pt-2" aria-live="polite">
            {filteredGallery.length ? filteredGallery.map((item, index) => (
              <article key={item.title} className="photo-cutout color-panel relative flex w-[min(84vw,370px)] shrink-0 snap-start flex-col" data-panel={(["midnight", "forest", "periwinkle", "plum"] as const)[index % 4]}>
                <span aria-hidden="true" className="tape-strip left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rotate-1" />
                <div className="relative aspect-[1.65] overflow-hidden bg-pine-dark">
                  <ResilientImage src={item.image} alt={item.alt} loading="lazy" className="size-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 font-mono text-[10px] font-semibold text-primary-foreground">{item.label}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-5 p-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase text-moss-deep">{item.note}</p>
                    <h3 className="mt-1 font-headline text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.description}</p>
                  </div>
                  <a href="#live-pod-radar" className="inline-flex items-center gap-1 border-t border-border pt-3 text-xs font-semibold text-primary">
                    Explore this initiative <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
              </article>
            )) : (
              <p className="py-10 text-sm text-muted-foreground">No archived experiences in this category yet.</p>
            )}
          </div>
          <div className="flex justify-center gap-2 sm:hidden">
            <Button variant="outline" size="icon" title="Previous gallery items" aria-label="Previous gallery items" onClick={() => scrollGallery("left")}><ArrowLeft aria-hidden="true" /></Button>
            <Button variant="outline" size="icon" title="Next gallery items" aria-label="Next gallery items" onClick={() => scrollGallery("right")}><ArrowRight aria-hidden="true" /></Button>
          </div>
        </div>
      </div>

      <div id="circle-matchmaker" className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Precision placement"
          title="Find your perfect circle"
          description="Choose your background, the skill you want to grow, and the time you can give. Get a cohort suggestion straight away."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <ChoiceGroup
            step="01"
            title="Current profile"
            palette="forest"
            options={profiles.map((profile) => ({ value: profile.value, label: profile.label }))}
            value={profileValue}
            onChange={setProfileValue}
          />
          <ChoiceGroup
            step="02"
            title="Priority upskilling"
            palette="periwinkle"
            options={upskillingPriorities.map((priority) => ({ value: priority.value, label: priority.label }))}
            value={priorityValue}
            onChange={setPriorityValue}
          />
          <ChoiceGroup
            step="03"
            title="Weekly commitment"
            palette="midnight"
            options={commitments.map((commitment) => ({ value: commitment.value, label: commitment.label, detail: commitment.detail }))}
            value={commitmentValue}
            onChange={setCommitmentValue}
          />
        </div>

        <div className="paper-cutout color-panel flex flex-col gap-5 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6" data-panel="plum">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-moss-tint text-primary"><UsersRound aria-hidden="true" className="size-6" /></span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-secondary-foreground">Optimal match found</span>
                <span className="font-mono text-xs text-muted-foreground">98.4% affinity</span>
              </div>
              <h3 className="mt-2 font-headline text-2xl font-semibold text-foreground">{selectedProfile?.cohort ?? "Your InteractUp circle"}</h3>
              <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">
                {selectedProfile?.description ?? "Peers with shared goals are active across the InteractUp community."} Focus: {selectedPriority?.label ?? "Choose a priority"}. Schedule: {selectedCommitment?.detail ?? "Choose a cadence"}.
              </p>
            </div>
          </div>
          <Button asChild className="shrink-0">
            <a href={makeWhatsAppMessageUrl(`Hi InteractUp, please help me find a circle. Profile: ${selectedProfile?.label ?? profileValue}. Priority: ${selectedPriority?.label ?? priorityValue}. Commitment: ${selectedCommitment?.detail ?? commitmentValue}.`)} target="_blank" rel="noreferrer">Claim seat via WhatsApp <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div id="intellectual-hub" className="bg-bg-soft py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Intellectual capital"
            title="Peer Intellectual Hub & Builder Launchpad"
            description="Two pillars of actionable student excellence: analytical peer teaching and cross-discipline venture co-founding."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <article className="paper-cutout color-panel flex flex-col gap-6 p-5 sm:p-7" data-panel="midnight">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-md bg-moss-tint text-primary"><BookOpen aria-hidden="true" className="size-5" /></span>
                  <div><p className="font-mono text-[10px] font-semibold uppercase text-moss-deep">Every Wednesday · 21:00 IST</p><h3 className="font-headline text-2xl font-semibold text-foreground">Mind Nutrients</h3></div>
                </div>
                <span className="hidden rounded-full border border-border bg-bg-soft px-3 py-1 font-mono text-[10px] text-muted-foreground sm:inline">10 min peer lesson</span>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">Builders take turns teaching corporate casing, fintech unit economics, game theory, and modern valuation fundamentals. No professors, pure peer dissection.</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {learningTopics.map((topic) => (
                  <div key={topic.title} className="border-l border-moss-border py-1 pl-3">
                    <h4 className="font-mono text-xs font-semibold text-foreground">{topic.title}</h4>
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">{topic.detail}</p>
                  </div>
                ))}
              </div>
              <PeerTeachingTimer />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="font-mono text-[10px] text-muted-foreground">Curator: Academic Directorate</span>
                <Button asChild variant="outline"><a href={makeWhatsAppMessageUrl("Hi InteractUp, I would like to apply for a Mind Nutrients peer-teaching invite.")} target="_blank" rel="noreferrer">Apply for invite allocation</a></Button>
              </div>
            </article>

            <article className="paper-cutout color-panel flex flex-col gap-6 p-5 sm:p-7" data-panel="forest">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-md bg-moss-tint text-primary"><Rocket aria-hidden="true" className="size-5" /></span>
                  <div><p className="font-mono text-[10px] font-semibold uppercase text-moss-deep">12 campus startups incubated</p><h3 className="font-headline text-2xl font-semibold text-foreground">Startup Launchpad</h3></div>
                </div>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">A multi-discipline matchmaker pairing technical builders, finance strategists, and strong storytellers to help ideas find execution.</p>
              <ul className="flex flex-col gap-3">
                {startupBenefits.map((benefit) => <li key={benefit} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />{benefit}</li>)}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="font-mono text-[10px] text-muted-foreground">Quarterly Pitch Arena · March 2026 (past session)</span>
                <Button asChild><a href={makeWhatsAppMessageUrl("Hi InteractUp, I would like to share a startup pitch deck for the Launchpad.")} target="_blank" rel="noreferrer">Submit pitch deck <ArrowUpRight aria-hidden="true" /></a></Button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

type ChoiceOption = { value: string; label: string; detail?: string };

function ChoiceGroup({
  step,
  title,
  palette,
  options,
  value,
  onChange,
}: {
  step: string;
  title: string;
  palette: "midnight" | "forest" | "periwinkle" | "plum";
  options: ChoiceOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="paper-cutout color-panel flex flex-col gap-3 p-4 sm:p-5" data-panel={palette}>
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-full bg-primary font-mono text-[10px] font-semibold text-primary-foreground">{step}</span>
        <h3 className="font-headline text-xl font-semibold text-foreground">{title}</h3>
      </div>
      <div className="flex flex-col gap-2">
        {options.map((option) => (
          <Button
            key={option.value}
            type="button"
            variant={value === option.value ? "secondary" : "outline"}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className="h-auto min-h-11 justify-between whitespace-normal px-3 py-2.5 text-left text-xs"
          >
            <span className="flex flex-col items-start gap-0.5"><span>{option.label}</span>{option.detail ? <span className="font-mono text-[10px] text-muted-foreground">{option.detail}</span> : null}</span>
            {value === option.value ? <Check aria-hidden="true" className="size-4 shrink-0 text-primary" /> : null}
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

function PeerTeachingTimer() {
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((remaining) => {
        if (remaining <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          return 0;
        }
        return remaining - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSecondsLeft(600);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-4">
      <div className="flex items-center gap-3">
        <Clock3 aria-hidden="true" className="size-5 text-primary" />
        <div><p className="font-mono text-[10px] uppercase text-muted-foreground">Peer-teaching countdown</p><p className="font-mono text-xl font-semibold tabular-nums text-foreground" aria-live="polite">{formatTimer(secondsLeft)}</p></div>
      </div>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => setRunning((current) => !current)} disabled={secondsLeft === 0}>{running ? "Pause" : secondsLeft === 600 ? "Start 10 min" : "Resume"}</Button>
        <Button size="icon" variant="outline" title="Reset 10-minute timer" aria-label="Reset 10-minute timer" onClick={reset}><RotateCcw aria-hidden="true" /></Button>
      </div>
      {secondsLeft === 0 ? <p className="w-full text-xs font-medium text-primary" role="status">Peer lesson complete.</p> : null}
    </div>
  );
}