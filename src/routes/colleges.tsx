import { createFileRoute } from "@tanstack/react-router";
import { CollegesPage } from "@/components/CollegesPage";

export const Route = createFileRoute("/colleges")({
  head: () => ({ meta: [
    { title: "For Colleges | InteractUp campus chapters" },
    { name: "description", content: "Launch an official InteractUp chapter: free student learning, campus competitions, live projects, internships and international delegation pathways." },
    { property: "og:title", content: "For Colleges | InteractUp campus chapters" },
    { property: "og:description", content: "Partner with InteractUp’s National Committees to support students across every stream." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CollegesPage,
});
