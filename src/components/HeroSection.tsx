import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { officialWhatsAppUrl, organizationFacts } from "@/data/interactUpData";

export function HeroSection() {
  return <section id="home" className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pt-20 lg:px-8">
    <div className="flex max-w-5xl flex-col items-start gap-6">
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
  </section>;
}
