import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, GraduationCap, Handshake, Send } from "lucide-react";

import { ContactLinks } from "@/components/ContactLinks";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SectionHeading } from "@/components/SectionHeading";
import { PARTNER_INQUIRY_URL } from "@/data/contact";
import { partnerOptions } from "@/data/interactUpData";
import { videos } from "@/data/videos";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

export function PartnerHub() {
  const [organization, setOrganization] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [organizationType, setOrganizationType] = useState("college");
  const [interest, setInterest] = useState<string>(partnerOptions[0] ?? "Explore another collaboration");
  const [status, setStatus] = useState("");
  const [preparedUrl, setPreparedUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Hello InteractUp, I would like to explore a partnership.",
      `Organization: ${organization}`,
      `Organization type: ${organizationType === "college" ? "College / University" : "Brand / Company"}`,
      `Contact: ${contactName}`,
      `Email: ${email}`,
      `Interest: ${interest}`,
    ].join("\n");
    setPreparedUrl(makeWhatsAppMessageUrl(message));
    setStatus("Your details are ready. Open the WhatsApp draft to send your inquiry.");
  };

  return (
    <section id="partner-with-us" className="bg-bg-soft py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading
            eyebrow="Partnership desk"
            title="Partner with InteractUp"
            description="Colleges can host University Immersion. Brands and companies can meet emerging talent or support a student-led event."
          />
          <Link to="/brands" className="w-fit text-sm font-medium text-primary underline decoration-gold decoration-2 underline-offset-4">Read the brand partnership overview</Link>
          <div className="grid grid-cols-2 gap-3">
            <div className="color-panel p-4" data-panel="forest">
              <p className="font-headline text-3xl font-semibold text-foreground">45+</p>
              <p className="mt-1 text-xs text-muted-foreground">campuses</p>
            </div>
            <div className="color-panel p-4" data-panel="plum">
              <p className="font-headline text-3xl font-semibold text-foreground">6,000+</p>
              <p className="mt-1 text-xs text-muted-foreground">community members</p>
            </div>
          </div>
          <ContactLinks />
          <VideoEmbed video={videos.businessExpos} compact className="w-full max-w-sm" />
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3 border-t border-border pt-4">
              <GraduationCap aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div><h3 className="font-semibold text-foreground">Colleges & universities</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Host an immersion, workshop, or inter-collegiate learning session.</p></div>
            </div>
            <div className="flex items-start gap-3 border-t border-border pt-4">
              <Building2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div><h3 className="font-semibold text-foreground">Brands & companies</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Hire student talent or sponsor a community event.</p></div>
            </div>
          </div>
        </div>

        <div className="paper-cutout color-panel relative p-5 sm:p-7 lg:col-span-7" data-panel="midnight">
          <span aria-hidden="true" className="tape-strip right-6 top-0 -translate-y-1/2 rotate-2" />
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-md bg-moss-tint text-primary"><Handshake aria-hidden="true" className="size-5" /></span>
            <div>
              <h3 className="font-headline text-2xl font-semibold text-foreground">Start a collaboration</h3>
              <p className="text-xs text-muted-foreground">Share a few details to prepare your introduction.</p>
            </div>
          </div>

          {PARTNER_INQUIRY_URL.trim() ? (
            <Button asChild><a href={PARTNER_INQUIRY_URL} target="_blank" rel="noreferrer">Open partnership form <ArrowUpRight aria-hidden="true" /></a></Button>
          ) : (
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground">
              Organization type
              <Select value={organizationType} onValueChange={(value) => { setOrganizationType(value); setPreparedUrl(""); setStatus(""); }}>
                <SelectTrigger aria-label="Organization type"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="college">College / University</SelectItem>
                  <SelectItem value="company">Brand / Company</SelectItem>
                </SelectContent>
              </Select>
            </label>
            <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground">
              Collaboration interest
              <Select value={interest} onValueChange={(value) => { setInterest(value); setPreparedUrl(""); setStatus(""); }}>
                <SelectTrigger aria-label="Collaboration interest"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {partnerOptions.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
                </SelectContent>
              </Select>
            </label>
            <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground sm:col-span-2">
              Organization name
              <Input required value={organization} onChange={(event) => { setOrganization(event.target.value); setPreparedUrl(""); setStatus(""); }} placeholder="College, university, or company" />
            </label>
            <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground">
              Contact name
              <Input required value={contactName} onChange={(event) => { setContactName(event.target.value); setPreparedUrl(""); setStatus(""); }} autoComplete="name" />
            </label>
            <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground">
              Email address
              <Input required type="email" value={email} onChange={(event) => { setEmail(event.target.value); setPreparedUrl(""); setStatus(""); }} autoComplete="email" />
            </label>
            <div className="flex flex-col gap-3 border-t border-border pt-4 sm:col-span-2">
              {preparedUrl ? (
                <Button asChild className="sm:self-start"><a href={preparedUrl} target="_blank" rel="noreferrer"><Send aria-hidden="true" /> Open WhatsApp draft <ArrowUpRight aria-hidden="true" /></a></Button>
              ) : (
                <Button type="submit" className="sm:self-start"><Send aria-hidden="true" /> Prepare WhatsApp inquiry <ArrowUpRight aria-hidden="true" /></Button>
              )}
              <p className="text-[11px] leading-5 text-muted-foreground">Your details are placed into a WhatsApp message; this page does not store or send them.</p>
              {status ? <p role="status" className="text-sm font-medium text-primary">{status}</p> : null}
            </div>
          </form>
          )}
        </div>
      </div>
    </section>
  );
}