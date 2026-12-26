import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Brand } from "@/components/Brand";
import { ContactLinks } from "@/components/ContactLinks";
import { Button } from "@/components/ui/button";
import { officialWhatsAppUrl } from "@/data/interactUpData";

export function SiteFooter() {
  return <footer className="dark-band border-t border-border">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-8 border-b border-border pb-8 sm:flex-row">
        <div className="flex flex-col gap-3"><Link to="/" hash="home" aria-label="InteractUp home"><Brand /></Link><p className="font-headline text-xl italic text-muted-foreground">Learn. Connect. Grow.</p><p className="max-w-sm text-sm leading-6 text-muted-foreground">Registered national-level youth NGO.<br />Founded in 2025 · Based in Delhi.</p></div>
        <div className="flex flex-col items-start gap-4"><Button asChild><a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">Join WhatsApp <ArrowUpRight aria-hidden="true" /></a></Button><Link to="/colleges" className="text-sm font-semibold text-primary">For Colleges</Link><Link to="/" hash="partner-with-us" className="text-sm text-muted-foreground">Brand partnerships</Link></div>
      </div>
      <div className="flex flex-col gap-6 py-7"><ContactLinks /><p className="text-xs leading-6 text-muted-foreground">6,000+ community members · 45+ campuses · 13 initiatives · 100% free</p></div>
      <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground"><p>© 2026 InteractUp. All rights reserved.</p><Link to="/" hash="speaker-booth">Speaking practice</Link><Link to="/" hash="circle-matchmaker">Find your circle</Link><Link to="/" hash="leadership-vault">Leadership</Link></div>
    </div>
  </footer>;
}
