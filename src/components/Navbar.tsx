import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";

import { Link, useLocation } from "@tanstack/react-router";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { legacyNavItems, navItems, officialWhatsAppUrl } from "@/data/interactUpData";

export function Navbar() {
  const pathname = useLocation().pathname;
  const isHome = pathname === "/";
  const [searchOpen, setSearchOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeHref, setActiveHref] = useState("#home");
  const pendingHref = useRef<string | null>(null);
  const searchItems = useMemo(() => [...navItems, ...legacyNavItems], []);
  const filteredItems = searchItems.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const header = document.querySelector("header");
    const updateActiveSection = () => {
      const activationLine = (header?.getBoundingClientRect().height ?? 0) + 16;
      const pendingItem = navItems.find((item) => item.href === pendingHref.current);
      if (pendingItem) {
        const pendingSection = document.getElementById(pendingItem.href.slice(1));
        if (pendingSection) {
          const bounds = pendingSection.getBoundingClientRect();
          if (bounds.top > activationLine) {
            setActiveHref(pendingItem.href);
            return;
          }
          if (bounds.bottom > activationLine) {
            pendingHref.current = null;
            setActiveHref(pendingItem.href);
            return;
          }
        }
        pendingHref.current = null;
      }
      const activeItem = [...navItems].reverse().find((item) => {
        const section = document.getElementById(item.href.slice(1));
        return section !== null && section.getBoundingClientRect().top <= activationLine;
      });
      setActiveHref(activeItem?.href ?? "#home");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, []);

  const paletteByHref: Record<string, string> = {
    "#home": "forest",
    "#skill-arena": "periwinkle",
    "#startup-circles": "midnight",
    "#leadership-vault": "plum",
    "#partner-with-us": "forest",
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-12 items-center sm:min-h-16 justify-between gap-3">
          <Link to="/" hash="home" aria-label="InteractUp home"><Brand /></Link>

          <div className="hidden items-center gap-2 rounded-full border border-moss-border bg-moss-tint px-3 py-1.5 text-xs font-medium text-moss-deep lg:flex">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span>Registered national NGO · Founded 2025</span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Search InteractUp"
              title="Search InteractUp"
              onClick={() => setSearchOpen(true)}
            >
              <Search aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              className="hidden sm:inline-flex"
              onClick={() => setTeamOpen(true)}
            >
              Team login
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">
                Join WhatsApp <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <nav aria-label="Main navigation" className="-mx-1 flex gap-1 overflow-x-auto pb-2">
          {navItems.map((item) => (
            <Button key={item.href} asChild size="sm" variant="ghost" className="main-nav-link h-8 shrink-0 px-3 text-xs" data-active={isHome && activeHref === item.href} data-palette={paletteByHref[item.href]}>
              <Link to="/" hash={item.href.slice(1)} aria-current={isHome && activeHref === item.href ? "location" : undefined} onClick={() => { pendingHref.current = item.href; setActiveHref(item.href); }}>{item.label}</Link>
            </Button>
          ))}
          <Button asChild size="sm" variant="ghost" className="main-nav-link shrink-0" data-active={pathname === "/colleges"}><Link to="/colleges" aria-current={pathname === "/colleges" ? "page" : undefined}>For Colleges</Link></Button>
          <Button asChild size="sm" variant="ghost" className="main-nav-link shrink-0" data-active={pathname === "/brands"}><Link to="/brands" aria-current={pathname === "/brands" ? "page" : undefined}>For Brands</Link></Button>
          <Button asChild size="sm" variant="ghost" className="main-nav-link shrink-0" data-active={pathname === "/events"}><Link to="/events" aria-current={pathname === "/events" ? "page" : undefined}>Events</Link></Button>
        </nav>
      </div>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Find your next step</DialogTitle>
            <DialogDescription>Search programs, pods, leadership, and community links.</DialogDescription>
          </DialogHeader>
          <Input
            autoFocus
            aria-label="Search pages and programs"
            placeholder="Try “Mind Nutrients” or “Career Vault”"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="flex max-h-72 flex-col gap-1 overflow-y-auto" role="listbox" aria-label="Search results">
            {filteredItems.length ? (
              filteredItems.map((item) => (
                <a
                  key={`${item.label}-${item.href}`}
                  href={isHome ? item.href : `/${item.href}`}
                  onClick={() => setSearchOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </a>
              ))
            ) : (
              <p className="px-3 py-5 text-sm text-muted-foreground">No matching sections found.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={teamOpen} onOpenChange={setTeamOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Team access</DialogTitle>
            <DialogDescription>
              Team access is for InteractUp committee members. Message the team on the official WhatsApp community to request access.
            </DialogDescription>
          </DialogHeader>
          <Button asChild>
            <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer">
              Open WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </header>
  );
}