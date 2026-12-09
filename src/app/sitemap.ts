import type { MetadataRoute } from "next";
import { getProjectPath, getVisibleProjects } from "@/content/projects";
import { getSiteOrigin } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) return [];
  const paths = ["/", ...getVisibleProjects().filter((project) => project.status === "approved").map(getProjectPath)];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
