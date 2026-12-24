import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { ContactLinks } from "@/components/ContactLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/data/contact";
import { collegeBenefits, collegeIntro, collegeReasons, formatCollegeInquiry } from "@/data/colleges";
import { videos } from "@/data/videos";
import { VideoEmbed } from "@/components/VideoEmbed";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

export function CollegesPage() {
  const [details, setDetails] = useState({ college: "", contact: "", email: "", city: "", message: "" });
  const [preparedUrl, setPreparedUrl] = useState("");
  const update = (key: keyof typeof details, value: string) => { setDetails(current => ({ ...current, [key]: value })); setPreparedUrl(""); };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = makeWhatsAppMessageUrl(formatCollegeInquiry(details));
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("InteractUp partner chapter inquiry")}&body=${encodeURIComponent(formatCollegeInquiry(details))}`;
  return <div className="site-shell"><Navbar /><main>
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="hero-eyebrow font-mono text-xs font-semibold uppercase">For Colleges · Learn. Connect. Grow.</p>
      <h1 className="mt-5 max-w-4xl font-headline text-4xl font-medium leading-tight text-foreground sm:text-6xl">Launch an official InteractUp chapter on your campus</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{collegeIntro}</p>
      <Button asChild size="lg" className="mt-7"><a href="#college-contact">Request partner chapter details <ArrowUpRight aria-hidden="true" /></a></Button>
    </section>
    <div className="border-y border-border bg-secondary px-4 py-5 text-center text-sm font-medium leading-6 text-foreground">Registered national NGO · 6,000+ members · 45+ campuses · Free for students</div>
    <Reveal><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"><h2 className="font-headline text-3xl font-medium text-foreground sm:text-4xl">Why start an InteractUp club</h2><div className="mt-8 grid gap-7 md:grid-cols-3">{collegeReasons.map((reason) => <div key={reason.title} className="border-t border-border pt-5"><Check aria-hidden="true" className="mb-4 size-5 text-gold" /><h3 className="font-headline text-2xl text-foreground">{reason.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{reason.detail}</p></div>)}</div></section></Reveal>
    <Reveal><section className="bg-bg-soft py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="font-headline text-3xl font-medium text-foreground sm:text-4xl">What your college gets</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{collegeBenefits.map((benefit, index) => <article key={benefit.title} className="border border-border bg-card p-6"><p className="font-mono text-xs text-gold">{String(index + 1).padStart(2, "0")}</p><h3 className="mt-4 font-headline text-2xl text-foreground">{benefit.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{benefit.detail}</p></article>)}</div></div></section></Reveal>
    <Reveal><section aria-labelledby="national-committees-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"><div className="grid items-center gap-8 md:grid-cols-2"><div><p className="hero-eyebrow font-mono text-xs font-semibold uppercase">National Committees</p><h2 id="national-committees-heading" className="mt-4 font-headline text-3xl font-medium text-foreground sm:text-4xl">How our national committees work</h2></div><VideoEmbed video={videos.nationalCommittee} compact className="w-full max-w-sm" /></div></section></Reveal>
    <Reveal><section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8"><h2 className="font-headline text-3xl font-medium text-foreground sm:text-4xl">Support you can expect</h2><p className="text-base leading-8 text-muted-foreground">The National Committees work with your campus team. Students across Engineering, Medical, Law, Management, Commerce, Arts and Sciences are welcome.</p></section></Reveal>
    <Reveal><section id="college-contact" className="border-t border-border bg-bg-soft py-14"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p className="hero-eyebrow font-mono text-xs font-semibold uppercase">Get started</p><h2 className="mt-4 font-headline text-3xl font-medium text-foreground sm:text-4xl">Bring InteractUp to your campus</h2><p className="mt-4 mb-7 text-sm leading-7 text-muted-foreground">Tell us about your college and connect with the National Committees.</p><ContactLinks /></div>
      <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-foreground sm:col-span-2">College name<Input required value={details.college} onChange={e => update("college", e.target.value)} /></label>
        <label className="flex flex-col gap-2 text-sm text-foreground">Contact person<Input required autoComplete="name" value={details.contact} onChange={e => update("contact", e.target.value)} /></label>
        <label className="flex flex-col gap-2 text-sm text-foreground">Email<Input required type="email" autoComplete="email" value={details.email} onChange={e => update("email", e.target.value)} /></label>
        <label className="flex flex-col gap-2 text-sm text-foreground sm:col-span-2">City<Input required autoComplete="address-level2" value={details.city} onChange={e => update("city", e.target.value)} /></label>
        <label className="flex flex-col gap-2 text-sm text-foreground sm:col-span-2">Message<Textarea required rows={4} value={details.message} onChange={e => update("message", e.target.value)} /></label>
        <div className="flex flex-col items-start gap-4 sm:col-span-2"><Button type="submit" className="h-auto min-h-11 whitespace-normal text-left">Request partner chapter details <ArrowUpRight aria-hidden="true" /></Button><Button asChild variant="outline"><a href={mailUrl}><Mail aria-hidden="true" /> Email us instead</a></Button><p className="text-xs leading-6 text-muted-foreground">Opens a prefilled WhatsApp message. You choose when to send; this page does not store your details.</p>{preparedUrl ? <p role="status" className="text-sm text-foreground">Your WhatsApp message is ready. <a className="underline" href={preparedUrl} target="_blank" rel="noreferrer">Open it again</a></p> : null}</div>
      </form>
    </div></section></Reveal>
  </main><SiteFooter /></div>;
}
