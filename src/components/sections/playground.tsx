import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";
import { AssistantPanel } from "@/components/playground/assistant-panel";
import { CommandPalette } from "@/components/playground/command-palette";
import { GitHubPanel } from "@/components/playground/github-panel";
import { Skills, type VerifiedSkill } from "@/components/playground/skills";
import { Terminal } from "@/components/playground/terminal";
import { getVisibleExperience } from "@/content/experience";
import { getResumeHref, githubUsername, profile } from "@/content/profile";
import { getProjectPath, getVisibleProjects } from "@/content/projects";
import { getAssistantConfig } from "@/lib/ai";
import { getGitHubUsername } from "@/lib/github";

const destinations = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Selected Work", href: "#work" },
  { label: "Engineering Process", href: "#process" },
  { label: "Journey", href: "#journey" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Developer Playground", href: "#playground" },
  { label: "Skills constellation", href: "#playground-skills" },
  { label: "Contact", href: "#contact" },
];

const portfolio = { label: "This portfolio", href: "#home" };
const portfolioStack = ["TypeScript", "Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"];
const featuredSkills = ["Java", "Node.js", "Python", "SQL", "PostgreSQL", "React"];
const javaPractice = { label: "Java DSA practice", href: `https://github.com/${githubUsername}/DSA` };

export function Playground() {
  const approved = getVisibleProjects().filter((project) => project.status === "approved");
  const projectLinks = approved.map((project) => ({ label: project.title, href: getProjectPath(project) }));
  const skillProjects = [portfolio, ...projectLinks, javaPractice];
  const bySkill = new Map<string, VerifiedSkill>();
  for (const name of featuredSkills) bySkill.set(name.toLowerCase(), { name, projects: [] });
  for (const name of portfolioStack) bySkill.set(name.toLowerCase(), { name, projects: [portfolio] });
  bySkill.get("java")?.projects.push(javaPractice);
  approved.forEach((project, index) => {
    for (const label of project.stack) {
      const name = label.trim();
      if (!name) continue;
      const key = name.toLowerCase();
      const skill = bySkill.get(key) ?? { name, projects: [] };
      const link = projectLinks[index];
      if (!skill.projects.some(({ href }) => href === link.href)) skill.projects.push(link);
      bySkill.set(key, skill);
    }
  });
  const skills = [...bySkill.values()];
  const resume = getResumeHref();
  const showAssistant = process.env.ENABLE_PORTFOLIO_ASSISTANT === "true" && Boolean(getAssistantConfig());

  return (
    <section className="playground-chapter" aria-labelledby="playground">
      <Container>
        <ChapterLabel index={8} title="Interactive" />
        <div className="playground-heading">
          <h2 id="playground" className="chapter-heading" tabIndex={-1}>Developer Playground.</h2>
          <CommandPalette links={[...destinations, ...projectLinks, ...(resume ? [{ label: "Résumé", href: resume }] : [])]} />
        </div>
        <div className="playground-grid">
          <section aria-labelledby="playground-terminal" className="playground-card playground-terminal-card">
            <h3 id="playground-terminal" tabIndex={-1}>Terminal</h3>
            <Terminal content={{
              ...profile,
              skills: skills.map(({ name }) => name),
              projects: [portfolio, ...projectLinks],
              experience: getVisibleExperience().filter(({ status }) => status === "approved")
                .map(({ organization, role }) => `${organization}: ${role}`),
              resume,
            }} />
          </section>
          {showAssistant && <section aria-labelledby="playground-assistant" className="playground-card">
            <h3 id="playground-assistant">Ask Yash AI</h3>
            <AssistantPanel initialConfig />
          </section>}
          <section aria-labelledby="playground-github" className="playground-card">
            <h3 id="playground-github">GitHub</h3>
            <GitHubPanel initialConfig={Boolean(getGitHubUsername())} />
          </section>
          <section aria-labelledby="playground-skills" className="playground-card playground-skills-card">
            <h3 id="playground-skills" tabIndex={-1}>Skills constellation</h3>
            <Skills skills={skills} projects={skillProjects} />
          </section>
        </div>
      </Container>
    </section>
  );
}
