import { Instagram, Linkedin, Mail, CalendarDays } from "lucide-react";
import { CONTACT_EMAIL, INSTAGRAM_URL, INSTAGRAM_EVENTS_URL, LINKEDIN_URL } from "@/data/contact";

export function ContactLinks() {
  return <div aria-label="Contact InteractUp" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
    <a className="inline-flex items-center gap-2 hover:text-primary" href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin className="size-4" aria-hidden="true" />LinkedIn</a>
    <a className="inline-flex items-center gap-2 hover:text-primary" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram className="size-4" aria-hidden="true" />Instagram</a>
    <a className="inline-flex items-center gap-2 hover:text-primary" href={INSTAGRAM_EVENTS_URL} target="_blank" rel="noreferrer"><CalendarDays className="size-4" aria-hidden="true" />Events</a>
    <a className="inline-flex items-center gap-2 break-all hover:text-primary" href={`mailto:${CONTACT_EMAIL}`}><Mail className="size-4 shrink-0" aria-hidden="true" />{CONTACT_EMAIL}</a>
  </div>;
}
