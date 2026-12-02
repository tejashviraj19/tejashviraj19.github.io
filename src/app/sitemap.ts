import type { MetadataRoute } from "next";
import { site, nav } from "@/data/site";
import { projects } from "@/data/projects";
import { internshipWork } from "@/data/internshipWork";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const paths = [...nav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}/`), ...internshipWork.map((p) => `/experience/${p.slug}/`)];
  return paths.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
