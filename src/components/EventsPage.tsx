import { getRouteApi } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_EVENTS_URL } from "@/data/contact";
import { eventCategories, events, formatEventDate, partitionEvents, signatureCompetitions, type InteractUpEvent } from "@/data/events";
import { useBrowserToday } from "@/hooks/use-browser-today";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

const route = getRouteApi("/events");

function EventCard({ event, upcoming }: { event: InteractUpEvent; upcoming: boolean }) {
  const date = formatEventDate(event.date);
  return <article aria-label={event.title} className="grid gap-5 border border-border bg-card p-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:p-7">
    <div className="border-l-2 border-gold bg-bg-soft px-4 py-3 sm:self-start">
      <time dateTime={event.date} className="block font-headline text-xl font-medium text-foreground">{date}</time>
      {event.timeLabel ? <p className="mt-2 text-xs leading-5 text-muted-foreground">{event.timeLabel}</p> : null}
    </div>
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"><p className="font-medium text-muted-foreground">{event.category}</p><span className={upcoming ? "text-gold" : "text-muted-foreground"}>{upcoming ? "Upcoming" : "Completed"}</span></div>
      <h3 className="mt-3 font-headline text-2xl font-medium leading-tight text-foreground sm:text-3xl">{event.title}</h3>
      {event.venue ? <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-muted-foreground"><MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />{event.venue}</p> : null}
      <p className="mt-4 text-sm leading-7 text-muted-foreground">{event.summary}</p>
      {event.note ? <p className="mt-3 border-l border-border pl-3 text-xs leading-6 text-muted-foreground">{event.note}</p> : null}
      {upcoming ? <div className="mt-5 flex flex-wrap gap-3"><Button asChild><a href={INSTAGRAM_EVENTS_URL} target="_blank" rel="noreferrer">Register on Instagram <ArrowUpRight aria-hidden="true" /></a></Button><Button asChild variant="outline"><a href={makeWhatsAppMessageUrl(`Hello InteractUp, I would like to ask about ${event.title}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a></Button></div> : null}
    </div>
  </article>;
}

export function EventsPage() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const category = eventCategories.find(item => item === search.category) ?? "All";
  const today = useBrowserToday();
  const lists = today ? partitionEvents(today, category) : null;
  return <div className="site-shell"><Navbar /><main>
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pt-20 lg:px-8">
      <p className="hero-eyebrow font-mono text-xs font-semibold uppercase">InteractUp events</p>
      <h1 className="mt-5 max-w-4xl font-headline text-4xl font-medium leading-tight text-foreground sm:text-6xl">Competitions, summits and live challenges</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">InteractUp runs national competitions, diplomatic simulations and international summits for students across India.</p>
      <p className="mt-5 text-sm font-medium text-foreground">{events.length} events listed</p>
    </section>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div role="group" aria-label="Filter events by category" className="flex gap-2 overflow-x-auto border-y border-border py-4">{["All", ...eventCategories].map(item => <Button key={item} variant={category === item ? "default" : "outline"} aria-pressed={category === item} className="shrink-0 rounded-none" onClick={() => navigate({ search: { category: item === "All" ? undefined : item }, replace: true, resetScroll: false })}>{item}</Button>)}</div></div>
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      {lists ? <>
        <section aria-labelledby="upcoming-events-heading"><h2 id="upcoming-events-heading" className="mb-6 font-headline text-3xl font-medium text-foreground">Upcoming</h2>{lists.upcoming.length ? <div className="grid gap-4">{lists.upcoming.map(event => <Reveal key={event.title}><EventCard event={event} upcoming /></Reveal>)}</div> : <div className="border border-border bg-bg-soft p-6"><p className="text-sm text-muted-foreground">New events are announced on Instagram</p><a href={INSTAGRAM_EVENTS_URL} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4">Follow event announcements <ArrowUpRight aria-hidden="true" className="size-4" /></a></div>}</section>
        <section aria-labelledby="past-events-heading"><h2 id="past-events-heading" className="mb-6 font-headline text-3xl font-medium text-foreground">Past</h2>{lists.past.length ? <div className="grid gap-4">{lists.past.map(event => <Reveal key={event.title}><EventCard event={event} upcoming={false} /></Reveal>)}</div> : <p className="text-sm text-muted-foreground">No past events in this category.</p>}</section>
      </> : <p role="status" className="text-sm text-muted-foreground">Checking event dates…</p>}
      <Reveal><section aria-labelledby="signature-competitions-heading" className="border-t border-border pt-10"><h2 id="signature-competitions-heading" className="font-headline text-3xl font-medium text-foreground">Signature competitions</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{signatureCompetitions.map(item => <article key={item.title} className="border border-border bg-bg-soft p-6"><h3 className="font-headline text-2xl font-medium text-foreground">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.summary}</p></article>)}</div></section></Reveal>
    </div>
  </main><SiteFooter /></div>;
}
