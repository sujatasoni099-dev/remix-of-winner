import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { ContactLinks } from "@/components/ContactLinks";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL, PARTNER_INQUIRY_URL } from "@/data/contact";
import { brandAudiences, brandCollaborations, brandIntro, formatBrandInquiry } from "@/data/brands";
import { videos } from "@/data/videos";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

export function BrandsPage() {
  const [details, setDetails] = useState({ organization: "", contact: "", email: "", goal: "" });
  const [preparedUrl, setPreparedUrl] = useState("");
  const [status, setStatus] = useState("");
  const update = (key: keyof typeof details, value: string) => {
    setDetails(current => ({ ...current, [key]: value }));
    setPreparedUrl("");
    setStatus("");
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreparedUrl(makeWhatsAppMessageUrl(formatBrandInquiry(details)));
    setStatus("Your details are ready. Open the WhatsApp draft to send your inquiry.");
  };
  const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("InteractUp brand partnership inquiry")}&body=${encodeURIComponent(formatBrandInquiry(details))}`;

  return <div className="site-shell"><Navbar /><main>
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="hero-eyebrow font-mono text-xs font-semibold uppercase">For Brands · Partnerships</p>
      <h1 className="mt-5 max-w-4xl font-headline text-4xl font-medium leading-tight text-foreground sm:text-6xl">Partner with a national youth community</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{brandIntro}</p>
      <Button asChild size="lg" className="mt-7"><a href="#brand-contact">Tell us your goal <ArrowUpRight aria-hidden="true" /></a></Button>
    </section>
    <div className="border-y border-border bg-secondary px-4 py-5 text-center text-sm font-medium leading-6 text-foreground">Registered national NGO · <AnimatedCounter value="6,000+" /> members · <AnimatedCounter value="45+" /> campuses · <AnimatedCounter value="13" /> initiatives</div>
    <Reveal><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 className="font-headline text-3xl font-medium text-foreground sm:text-4xl">Who you reach</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{brandAudiences.map((audience, index) => <article key={audience.title} className="border border-border bg-card p-6">
        <p className="font-mono text-xs text-gold">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-4 font-headline text-2xl text-foreground">{audience.title}</h3>
        {audience.detail ? <p className="mt-3 text-sm leading-7 text-muted-foreground">{audience.detail}</p> : null}
      </article>)}</div>
    </section></Reveal>
    <Reveal><section className="bg-bg-soft py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="font-headline text-3xl font-medium text-foreground sm:text-4xl">Ways to work with InteractUp</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{brandCollaborations.map((collaboration, index) => <article key={collaboration.title} className="border border-border bg-card p-6">
        <p className="font-mono text-xs text-gold">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-4 font-headline text-2xl text-foreground">{collaboration.title}</h3>
        {collaboration.detail ? <p className="mt-3 text-sm leading-7 text-muted-foreground">{collaboration.detail}</p> : null}
      </article>)}</div>
    </div></section></Reveal>
    <Reveal><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 className="font-headline text-3xl font-medium text-foreground sm:text-4xl">See it in action</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <VideoEmbed video={videos.businessExpos} compact className="w-full max-w-sm" />
        <VideoEmbed video={videos.signal} compact className="w-full max-w-sm" />
      </div>
    </section></Reveal>
    <Reveal><section id="brand-contact" className="border-t border-border bg-bg-soft py-14"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <p className="hero-eyebrow font-mono text-xs font-semibold uppercase">Start the conversation</p>
        <h2 className="mt-4 font-headline text-3xl font-medium text-foreground sm:text-4xl">Tell us your goal</h2>
        <p className="mt-4 mb-7 text-sm leading-7 text-muted-foreground">Share your organization and goal to prepare a brand partnership inquiry.</p>
        <ContactLinks />
      </div>
      <div className="border border-border bg-card p-5 sm:p-7">
        {PARTNER_INQUIRY_URL.trim() ? (
          <div className="flex flex-col items-start gap-4">
            <Button asChild><a href={PARTNER_INQUIRY_URL} target="_blank" rel="noreferrer">Open partnership form <ArrowUpRight aria-hidden="true" /></a></Button>
            <Button asChild variant="outline"><a href={mailUrl}><Mail aria-hidden="true" /> Email us instead</a></Button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-foreground sm:col-span-2">Organization name<Input required value={details.organization} onChange={event => update("organization", event.target.value)} /></label>
            <label className="flex flex-col gap-2 text-sm text-foreground">Contact person<Input required autoComplete="name" value={details.contact} onChange={event => update("contact", event.target.value)} /></label>
            <label className="flex flex-col gap-2 text-sm text-foreground">Email<Input required type="email" autoComplete="email" value={details.email} onChange={event => update("email", event.target.value)} /></label>
            <label className="flex flex-col gap-2 text-sm text-foreground sm:col-span-2">Tell us your goal<Textarea required rows={4} value={details.goal} onChange={event => update("goal", event.target.value)} /></label>
            <div className="flex flex-col items-start gap-4 sm:col-span-2">
              {preparedUrl ? (
                <Button asChild><a href={preparedUrl} target="_blank" rel="noreferrer"><Send aria-hidden="true" /> Open WhatsApp draft <ArrowUpRight aria-hidden="true" /></a></Button>
              ) : (
                <Button type="submit"><Send aria-hidden="true" /> Prepare WhatsApp inquiry <ArrowUpRight aria-hidden="true" /></Button>
              )}
              <Button asChild variant="outline"><a href={mailUrl}><Mail aria-hidden="true" /> Email us instead</a></Button>
              <p className="text-xs leading-6 text-muted-foreground">Your details are placed into a WhatsApp message; this page does not store or send them.</p>
              {status ? <p role="status" className="text-sm font-medium text-primary">{status}</p> : null}
            </div>
          </form>
        )}
      </div>
    </div></section></Reveal>
  </main><SiteFooter /></div>;
}
