import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";
import { getVisibleExperience } from "@/content/experience";
import { getResumeHref } from "@/content/profile";

export function Journey() {
  const entries = getVisibleExperience();
  const hasDrafts = entries.some((entry) => entry.status === "draft");
  const resumeHref = getResumeHref();

  return (
    <section className="journey-chapter" aria-labelledby="journey">
      <Container>
        <ChapterLabel index={6} title="Journey" />
        <div className="journey-heading-row">
          <h2 id="journey" className="chapter-heading" tabIndex={-1}>Experience and education.</h2>
          {resumeHref && <a href={resumeHref} className="journey-resume">View résumé <span aria-hidden="true">↗</span></a>}
        </div>
        {hasDrafts && <p className="journey-note">Development preview. Dates and responsibilities are pending confirmation.</p>}
        {entries.length ? (
          <ol className="journey-list" aria-label="Career and education timeline" data-journey-list>
            {entries.map(({ id, organization, role, start, end, summary, projects }, index) => (
              <li className="journey-entry" key={id} data-journey-entry>
                <span className="journey-marker" aria-hidden="true" />
                {index < entries.length - 1 && (
                  <span className="journey-connector" aria-hidden="true"><span data-journey-connector /></span>
                )}
                <div className="journey-entry-content" data-journey-content>
                  <div>
                    <h3>{organization}</h3>
                    {(start || end) && (
                      <p className="journey-dates">
                        {start && <time dateTime={start.value}>{start.label}</time>}
                        {start && end && " – "}
                        {end && <time dateTime={end.value}>{end.label}</time>}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="journey-role">{role}</p>
                    {summary && <p className="journey-detail">{summary}</p>}
                    {projects?.length ? (
                      <ul className="journey-projects" aria-label="Projects">
                        {projects.map((project) => <li key={project}>{project}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="journey-note">Experience and education details are in preparation.</p>
        )}
      </Container>
    </section>
  );
}
