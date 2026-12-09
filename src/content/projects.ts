import type { StaticImageData } from "next/image";
import agniScreenshot from "../../public/work/agni-crm.webp";
import sankalpScreenshot from "../../public/work/sankalp.webp";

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
  caseStudy: Pick<ProjectCaseStudy, "context"> & Partial<ProjectCaseStudy>;
  repoUrl?: string;
  liveUrl?: string;
};

export type Project = ApprovedProject | (ProjectIdentity & { status: "draft" });

const projects: readonly Project[] = [
  {
    slug: "agni-crm", title: "Agni CRM", featured: true, status: "approved",
    summary: "A workspace for client records, dashboards, and template-based PDF agreements.",
    problem: "Teams needed one place to track clients and prepare agreements.",
    role: "I built dashboard and client-tracking workflows and worked on generating PDF agreements from templates.",
    stack: ["React", "Node.js", "Vite", "React Router"],
    screenshots: [{ image: agniScreenshot, alt: "Agni CRM owner dashboard", caption: "Local demo dashboard using sample data." }],
    caseStudy: {
      context: "I built Agni CRM for AgniVridhi India to bring client tracking and agreement preparation into the same workspace.",
      implementation: "The React app organizes work into role-specific dashboards, client records, and agreement screens.",
    },
    repoUrl: "https://github.com/yash-tech1801/agni-crm",
  },
  {
    slug: "nic-central-communication-system", title: "NIC · Central Communication System", featured: true, status: "approved",
    summary: "Backend API work on the Central Communication System during my internship at NIC.",
    problem: "The Central Communication System needed backend APIs to support its application workflows.",
    role: "I worked on backend APIs during my internship at the National Informatics Centre.",
    stack: ["REST APIs"],
    screenshots: [],
    caseStudy: { context: "The Central Communication System was my backend internship project at NIC." },
  },
  {
    slug: "real-time-chat", title: "Real-Time Chat App", featured: true, status: "approved",
    summary: "A messaging app with live delivery, authenticated sessions, and persistent message history.",
    problem: "Users needed messages to arrive without refreshing and remain available after reconnecting.",
    role: "I built the React interface, connected live messaging through Socket.IO, and used JWT authentication and MongoDB for message storage.",
    stack: ["React", "Node.js", "Socket.IO", "JWT", "MongoDB"],
    screenshots: [],
    caseStudy: { context: "I built this project to work through real-time delivery alongside authentication and message persistence." },
  },
  {
    slug: "sankalp-charitable-trust", title: "Sankalp Charitable Trust", featured: true, status: "approved",
    summary: "A public website for the trust’s programs, impact, and ways to get involved.",
    problem: "The trust needed a public home for its programs, impact stories, and contact information.",
    role: "I built the website and its pages for programs, impact, and community involvement.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    screenshots: [{ image: sankalpScreenshot, alt: "Sankalp Charitable Trust homepage" }],
    caseStudy: { context: "The website gives visitors one place to learn about the trust’s work and find ways to get involved." },
    repoUrl: "https://github.com/yash-tech1801/sankalpp",
    liveUrl: "https://sankalpcharitytrust.org/",
  },
  { slug: "smart-complaint-resolution-system", title: "Smart Complaint Resolution System", featured: false, status: "draft" },
  { slug: "notezz", title: "Notezz", featured: false, status: "draft" },
  { slug: "company-complaint-tracker", title: "Company Complaint Tracker", featured: false, status: "draft" },
  { slug: "agnivridhi-india", title: "Agnivridhi India website", featured: false, status: "draft" },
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
