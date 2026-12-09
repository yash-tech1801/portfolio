import "server-only";
import type { Metadata } from "next";

export function getSiteOrigin() {
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    if (url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const origin = getSiteOrigin();
  const canonical = origin ? new URL(path, origin) : undefined;
  const image = origin ? new URL("/artwork/social-preview.png", origin) : undefined;
  return {
    title, description,
    ...(canonical && { alternates: { canonical } }),
    openGraph: {
      title, description, type: "website", siteName: "YASH.", url: canonical,
      ...(image && { images: [{ url: image, width: 1200, height: 630, alt: "YASH. developer portfolio with a folded steel and red ribbon" }] }),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(image && { images: [image] }) },
  };
}
