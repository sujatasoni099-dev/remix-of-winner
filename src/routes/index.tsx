import { createFileRoute } from "@tanstack/react-router";
import { InteractUpApp } from "@/components/InteractUpApp";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "InteractUp: free public speaking and leadership community, registered national NGO" },
    { name: "description", content: "InteractUp: free public speaking and leadership community, registered national NGO" },
    { property: "og:title", content: "InteractUp: free public speaking and leadership community, registered national NGO" },
    { property: "og:description", content: "InteractUp: free public speaking and leadership community, registered national NGO" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return <InteractUpApp />;
}
