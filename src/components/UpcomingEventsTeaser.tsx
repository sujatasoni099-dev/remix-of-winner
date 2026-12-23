import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { formatEventDate, partitionEvents } from "@/data/events";
import { useBrowserToday } from "@/hooks/use-browser-today";

export function UpcomingEventsTeaser() {
  const today = useBrowserToday();
  const next = today ? partitionEvents(today).upcoming.slice(0, 2) : [];
  if (!next.length) return null;
  return <section aria-labelledby="home-upcoming-heading" className="border-y border-border py-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><h3 id="home-upcoming-heading" className="font-headline text-2xl font-medium text-foreground">Upcoming events</h3><Link to="/events" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">View all events <ArrowRight aria-hidden="true" className="size-4" /></Link></div>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">{next.map(event => <Link key={event.title} to="/events" className="block border-l-2 border-gold pl-4"><time dateTime={event.date} className="text-xs font-medium text-muted-foreground">{formatEventDate(event.date)}{event.timeLabel ? ` · ${event.timeLabel}` : ""}</time><p className="mt-2 font-headline text-xl font-medium text-foreground">{event.title}</p></Link>)}</div>
  </section>;
}
