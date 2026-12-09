export function ProjectLinks({ repoUrl, liveUrl }: { repoUrl?: string; liveUrl?: string }) {
  if (!repoUrl && !liveUrl) return null;

  return (
    <ul className="project-links">
      {repoUrl && <li><a href={repoUrl}>Source code <span aria-hidden="true">↗</span></a></li>}
      {liveUrl && <li><a href={liveUrl}>Live project <span aria-hidden="true">↗</span></a></li>}
    </ul>
  );
}
