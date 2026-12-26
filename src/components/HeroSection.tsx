import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroPhoto from "@/assets/grand-prix.jpg";
import { ResilientImage } from "@/components/ResilientImage";
import { Button } from "@/components/ui/button";
import { officialWhatsAppUrl, organizationFacts } from "@/data/interactUpData";

export function HeroSection() {
  return <section id="home" className="dark-band hero-band py-14 sm:py-20 lg:py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
    <div className="flex min-w-0 flex-col items-start gap-6">
      <p className="hero-eyebrow font-mono text-xs font-semibold uppercase">{organizationFacts.tagline}</p>
      <h1 className="font-headline text-5xl font-medium leading-[1.05] text-foreground sm:text-7xl">InteractUp<span className="mt-3 block text-3xl leading-tight sm:text-5xl">Free public speaking.<br />Shared growth.</span></h1>
      <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">A registered national-level youth NGO helping students find their voice, build leadership skills and connect through free peer learning.</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg"><a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Join the community <ArrowUpRight aria-hidden="true" /></a></Button>
        <Button asChild size="lg" variant="outline"><Link to="/colleges">For Colleges <ArrowRight aria-hidden="true" /></Link></Button>
      </div>
      <p className="max-w-2xl border-t border-border pt-5 text-sm leading-6 text-muted-foreground">6,000+ community members · 45+ campuses · 13 initiatives · 100% free</p>
      <p className="text-xs text-muted-foreground">Founded in 2025 · Based in Delhi</p>
    </div>
    <div className="hero-photo w-full">
      <ResilientImage src={heroPhoto} alt="InteractUp Grand Prix event" width={512} height={279} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
    </div>
    </div>
  </section>;
}
