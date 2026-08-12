import { site } from "@/lib/site";

export default function sitemap() {
  return [
    "",
    "/projects",
    "/projects/epic-games",
    "/projects/o-rat",
    "/projects/ai-assistant",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
