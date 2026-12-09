import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectLinks } from "@/components/work/project-links";
import { ProjectMedia } from "@/components/work/project-media";
import { getProjectPath, getVisibleProjects, type ProjectCaseStudy } from "@/content/projects";
import { pageMetadata } from "@/lib/site-metadata";

type CasePageProps = { params: Promise<{ slug: string }> };

const sections = [
  ["context", "Context"],
  ["constraints", "Constraints"],
  ["architecture", "Architecture"],
  ["implementation", "Implementation"],
  ["challenges", "Challenges"],
  ["testing", "Testing"],
  ["outcome", "Outcome"],
] as const satisfies readonly (readonly [keyof ProjectCaseStudy, string])[];

export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getVisibleProjects().find((item) => item.slug === slug);
  if (!project) notFound();

  return pageMetadata(`${project.title} | YASH.`,
    project.status === "approved" ? project.summary : `Development preview for the ${project.title} case study.`,
    getProjectPath(project));
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const projects = getVisibleProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <>
      <SiteHeader onHome={false} />
      <main id="main" tabIndex={-1} className="case-page">
        <Container>
          <Link className="case-back" href="/#work"><span aria-hidden="true">←</span> Back to selected work</Link>
          <article aria-labelledby="case-title">
            <header className="case-heading">
              <p className="case-kicker">{project.status === "draft" ? "Development preview" : "Case study"}</p>
              <h1 id="case-title">{project.title}</h1>
              <p className="case-summary">
                {project.status === "draft"
                  ? "This case study is in preparation. Project details and screenshots are pending approval."
                  : project.summary}
              </p>
            </header>
            {project.status === "draft" ? <ProjectMedia draft /> : (
              <>
                <dl className="case-facts">
                  <div><dt>Role</dt><dd>{project.role}</dd></div>
                  <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                  {project.stack.length > 0 && <div><dt>Technologies</dt><dd>{project.stack.join(", ")}</dd></div>}
                </dl>
                {project.screenshots.map((screenshot) => (
                  <ProjectMedia key={screenshot.image.src} screenshot={screenshot} />
                ))}
                <div className="case-sections">
                  {sections.map(([key, title]) => {
                    const text = project.caseStudy[key];
                    return text && (
                      <section key={key} aria-labelledby={`case-${key}`}>
                        <h2 id={`case-${key}`}>{title}</h2>
                        <p>{text}</p>
                      </section>
                    );
                  })}
                </div>
                <ProjectLinks repoUrl={project.repoUrl} liveUrl={project.liveUrl} />
              </>
            )}
          </article>
          {(previous || next) && (
            <nav className="case-pagination" aria-label="Related case studies">
              {previous && <Link href={getProjectPath(previous)}><span>Previous</span>{previous.title}</Link>}
              {next && <Link href={getProjectPath(next)}><span>Next</span>{next.title}</Link>}
            </nav>
          )}
        </Container>
      </main>
    </>
  );
}
