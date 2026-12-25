import { createFileRoute } from "@tanstack/react-router";
import { BrandsPage } from "@/components/BrandsPage";

export const Route = createFileRoute("/brands")({
  head: () => ({ meta: [
    { title: "For Brands | InteractUp partnerships" },
    { name: "description", content: "Partner with InteractUp on live projects, research, campus activations, branded competitions and content creator collaborations across India." },
    { property: "og:title", content: "For Brands | InteractUp partnerships" },
    { property: "og:description", content: "Connect with InteractUp’s national youth community through live projects, research, campus activations and branded competitions." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BrandsPage,
});
