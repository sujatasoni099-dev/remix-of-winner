import { SectionHeading } from "@/components/SectionHeading";
import { VideoEmbed } from "@/components/VideoEmbed";
import { homeVideos } from "@/data/videos";

const recentMilestones = [
  {
    title: "BRICS 2026 Diplomatic Championship",
    detail: "Winning delegations: 1st Saudi Arabia, 2nd South Africa, 3rd China.",
  },
  {
    title: "SIGNAL: Pan-India Critical Thinking Competition",
    detail: "Winner Tanushree Joshi, Runner-up Kalyani.",
  },
  {
    title: "National Committee Selection 2026-27",
    detail: "3 national committees, September 2026 to August 2027.",
  },
] as const;

export function HomeVideoHighlights() {
  return (
    <section id="interactup-in-action" aria-labelledby="interactup-in-action-heading" className="dark-band border-y border-border py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Videos and milestones" title="See InteractUp in action" id="interactup-in-action-heading" />
        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:justify-items-center lg:overflow-visible">
          {homeVideos.map((video) => (
            <VideoEmbed key={video.id} video={video} className="reel-home-card shrink-0 snap-center" />
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-headline text-2xl font-medium text-foreground sm:text-3xl">Recent winners and milestones</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {recentMilestones.map((milestone) => (
              <article key={milestone.title} className="border border-border bg-card p-5">
                <h4 className="font-headline text-xl font-medium leading-snug text-foreground">{milestone.title}</h4>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{milestone.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
