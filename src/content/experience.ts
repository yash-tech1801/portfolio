type ExperienceDate = { value: string; label: string };

type Experience = {
  id: string;
  organization: string;
  role: string;
  status: "draft" | "approved";
  start?: ExperienceDate;
  end?: ExperienceDate;
  summary?: string;
  projects?: readonly string[];
};

const experiences: readonly Experience[] = [
  {
    id: "agnivridhi-india",
    organization: "AgniVridhi India",
    role: "Web development",
    status: "approved",
    projects: ["Agni CRM", "AgniVridhi India company website", "NGO websites"],
  },
  {
    id: "nic",
    organization: "NIC",
    role: "Backend internship",
    status: "approved",
    projects: ["Central Communication System"],
  },
  {
    id: "sisl-infotech",
    organization: "SISL Infotech",
    role: "Frontend internship",
    status: "approved",
    projects: ["Delhi Solar Scheme", "Banknet.com"],
  },
  {
    id: "gla-university",
    organization: "GLA University",
    role: "B.Tech in Computer Science",
    status: "approved",
  },
];

export function getVisibleExperience() {
  return experiences.filter((entry) => entry.status === "approved" || process.env.NODE_ENV === "development");
}
