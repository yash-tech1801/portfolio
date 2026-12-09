export type TerminalLink = { label: string; href: string };

export type TerminalContent = {
  name: string;
  positioning: string;
  skills: string[];
  projects: TerminalLink[];
  experience: string[];
  resume?: string;
};

type TerminalReply = { text: string; links?: TerminalLink[]; clear?: true };

export function runTerminalCommand(input: string, content: TerminalContent): TerminalReply {
  switch (input.trim().toLowerCase()) {
    case "help":
      return { text: "help, whoami, skills, projects, experience, resume, contact, clear" };
    case "whoami":
      return { text: `${content.name}\n${content.positioning}` };
    case "skills":
      return { text: content.skills.length ? content.skills.join(", ") : "Verified skill-to-project links are in preparation." };
    case "projects":
      return { text: content.projects.length ? "Portfolio and project links" : "Published case studies are in preparation.",
        links: content.projects.length ? content.projects : [{ label: "Selected Work", href: "#work" }] };
    case "experience":
      return { text: content.experience.length ? content.experience.join("\n") : "Published experience details are in preparation.",
        links: [{ label: "Journey", href: "#journey" }] };
    case "resume":
      return content.resume ? { text: "Résumé", links: [{ label: "View résumé", href: content.resume }] }
        : { text: "A public résumé is not available yet." };
    case "contact":
      return { text: "Contact", links: [{ label: "Open Contact", href: "#contact" }] };
    case "clear":
      return { text: "", clear: true };
    default:
      return { text: "Unknown command. Type help for the list of commands." };
  }
}
