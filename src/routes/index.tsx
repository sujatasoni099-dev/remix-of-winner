import { createFileRoute } from "@tanstack/react-router";
import { InteractUpApp } from "@/components/InteractUpApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InteractUp | Student Builder Guild & Oratory Studio" },
      {
        name: "description",
        content: "Build spoken conviction, find your student community, and grow through peer-led learning, circles, and startup programs.",
      },
      { property: "og:title", content: "InteractUp | Student Builder Guild & Oratory Studio" },
      {
        property: "og:description",
        content: "Build spoken conviction, find your student community, and grow through peer-led learning, circles, and startup programs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <InteractUpApp />;
}
