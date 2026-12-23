import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { EventsPage } from "@/components/EventsPage";

export const Route = createFileRoute("/events")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({ meta: [
    { title: "Events | InteractUp competitions and summits" },
    { name: "description", content: "National competitions, diplomatic simulations and international summits for students across India. Explore upcoming and past InteractUp events." },
    { property: "og:title", content: "Events | InteractUp competitions and summits" },
    { property: "og:description", content: "Explore InteractUp competitions, summits and live challenges for students across India." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EventsPage,
});
