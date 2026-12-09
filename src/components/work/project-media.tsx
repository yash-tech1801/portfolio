import Image from "next/image";
import type { ProjectScreenshot } from "@/content/projects";

type ProjectMediaProps = {
  screenshot?: ProjectScreenshot;
  draft?: boolean;
  showcase?: boolean;
};

export function ProjectMedia({ screenshot, draft, showcase }: ProjectMediaProps) {
  if (!screenshot && !draft) return null;

  return (
    <figure className="project-figure">
      <div className="project-media" data-work-media={showcase || undefined}>
        {screenshot ? (
          <Image
            src={screenshot.image}
            alt={screenshot.alt}
            sizes={showcase ? "(min-width: 1024px) 57vw, 92vw" : "(min-width: 1152px) 65rem, 92vw"}
          />
        ) : (
          <div className="project-placeholder">
            <span>Screenshot pending</span>
          </div>
        )}
      </div>
      {screenshot?.caption && <figcaption>{screenshot.caption}</figcaption>}
    </figure>
  );
}
