import Link from "next/link";
import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";
import { ProjectLinks } from "@/components/work/project-links";
import { ProjectMedia } from "@/components/work/project-media";
import { getProjectPath, getVisibleProjects, type Project } from "@/content/projects";

function projectAnchor(project: Project) {
  return `featured-${project.slug}`;
}

function FeaturedProject({ project }: { project: Project }) {
  const approved = project.status === "approved" ? project : undefined;
  const anchor = projectAnchor(project);
  const caseLabel = approved ? "Read case study" : "Preview case study";

  return (
    <article className="project-card" id={anchor} aria-labelledby={`${anchor}-title`} tabIndex={-1}>
      {(approved?.screenshots.length || !approved) ? (
        <Link className="project-media-link" href={getProjectPath(project)}>
          <ProjectMedia screenshot={approved?.screenshots[0]} draft={!approved} showcase />
        </Link>
      ) : null}
      <div className="project-card-content">
        <h3 id={`${anchor}-title`} className="project-card-title">{project.title}</h3>
        {approved && (
          <>
            <p className="project-problem">{approved.problem}</p>
            <p className="project-role">{approved.role}</p>
            {approved.stack.length > 0 && (
              <ul className="project-stack" aria-label="Technologies">
                {approved.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </>
        )}
        <Link
          href={getProjectPath(project)}
          className="project-case-link"
          aria-label={`${caseLabel} for ${project.title}`}
        >
          {caseLabel} <span aria-hidden="true">↗</span>
        </Link>
        {approved && <ProjectLinks repoUrl={approved.repoUrl} liveUrl={approved.liveUrl} />}
      </div>
    </article>
  );
}

export function SelectedWork() {
  const projects = getVisibleProjects();
  const featured = projects.filter((project) => project.featured);
  const additional = projects.filter((project) => !project.featured);
  const hasDrafts = projects.some((project) => project.status === "draft");

  return (
    <section className="work-chapter" aria-labelledby="work">
      <Container className="work-grid">
        <div className="work-intro">
          <ChapterLabel index={4} title="Selected work" />
          <h2 id="work" className="chapter-heading work-heading" tabIndex={-1}>Less talking.<br />More building.</h2>
          {hasDrafts && <p className="work-preview-note">Development preview. Project details are pending approval.</p>}
          {featured.length > 0 && (
            <nav className="work-index" aria-label="Jump to a featured project">
              <ol>
                {featured.map((project) => (
                  <li key={project.slug}>
                    <a href={`#${projectAnchor(project)}`}>
                      {project.title} <span aria-hidden="true">↘</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
        <div className="work-projects">
          {projects.length === 0 && <p className="work-empty">Case studies are in preparation.</p>}
          {featured.length > 0 && (
            <ol className="work-featured" aria-label="Featured projects">
              {featured.map((project) => <li key={project.slug}><FeaturedProject project={project} /></li>)}
            </ol>
          )}
          {additional.length > 0 && (
            <div className="work-additional">
              <h3>More projects</h3>
              <ul>
                {additional.map((project) => (
                  <li key={project.slug}>
                    <Link href={getProjectPath(project)}>{project.title} <span aria-hidden="true">↗</span></Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
