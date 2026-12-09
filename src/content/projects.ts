import type { StaticImageData } from "next/image";

type ProjectIdentity = {
  slug: string;
  title: string;
  featured: boolean;
};

export type ProjectScreenshot = {
  image: StaticImageData;
  alt: string;
  caption?: string;
};

export type ProjectCaseStudy = {
  context: string;
  constraints: string;
  architecture: string;
  implementation: string;
  challenges: string;
  testing: string;
  outcome?: string;
};

type ApprovedProject = ProjectIdentity & {
  status: "approved";
  summary: string;
  role: string;
  problem: string;
  stack: readonly string[];
  screenshots: readonly ProjectScreenshot[];
  caseStudy: ProjectCaseStudy;
  repoUrl?: string;
  liveUrl?: string;
};

export type Project = ApprovedProject | (ProjectIdentity & { status: "draft" });

const projects: readonly Project[] = [
  { slug: "agni-crm", title: "Agni CRM", featured: true, status: "draft" },
  { slug: "smart-complaint-resolution-system", title: "Smart Complaint Resolution System", featured: true, status: "draft" },
  { slug: "notezz", title: "Notezz", featured: true, status: "draft" },
  { slug: "company-complaint-tracker", title: "Company Complaint Tracker", featured: false, status: "draft" },
  { slug: "agnivridhi-india", title: "Agnivridhi India website", featured: false, status: "draft" },
  { slug: "sankalp-charitable-trust", title: "Sankalp Charitable Trust", featured: false, status: "draft" },
  { slug: "sparsh-seva-sansthan", title: "Sparsh Seva Sansthan", featured: false, status: "draft" },
];

const slugs = new Set<string>();
for (const project of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
    throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
  }
  slugs.add(project.slug);

  if (project.status === "approved") {
    for (const href of [project.repoUrl, project.liveUrl]) {
      if (!href) continue;
      const url = new URL(href);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
        throw new Error(`Invalid public project link for ${project.slug}`);
      }
    }
  }
}

export function getVisibleProjects() {
  return projects.filter((project) => project.status === "approved" || process.env.NODE_ENV === "development");
}

export function getProjectPath(project: ProjectIdentity) {
  return `/work/${project.slug}`;
}
