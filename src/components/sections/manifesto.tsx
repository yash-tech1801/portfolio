import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";
import { getVisibleManifesto } from "@/content/manifesto";

export function Manifesto() {
  const { principles, draft } = getVisibleManifesto();

  return (
    <section className="manifesto-chapter" aria-labelledby="manifesto">
      <Container>
        <ChapterLabel index={7} title="Principles" />
        <h2 className="chapter-heading manifesto-heading" id="manifesto" tabIndex={-1}>Manifesto.</h2>
        {principles.length ? (
          <>
            {draft && <p className="manifesto-note">Draft principles for review.</p>}
            <div className="manifesto-grid" data-manifesto>
              <div className="manifesto-rows" data-manifesto-rows>
                {principles.map(({ id, title, description }) => (
                  <details key={id} className="manifesto-row" data-manifesto-row={id}>
                    <summary>
                      <span>{title}</span>
                      <span className="manifesto-indicator" aria-hidden="true" />
                    </summary>
                    <p>{description}</p>
                  </details>
                ))}
              </div>
              <div className="manifesto-rail" aria-hidden="true" data-manifesto-rail>
                <div className="manifesto-follower" data-manifesto-follower>
                  {principles.map(({ id }) => (
                    <div key={id} className={`manifesto-art manifesto-art--${id}`} data-manifesto-art={id}>
                      <i /><i /><i />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : <p className="manifesto-note">The manifesto is in preparation.</p>}
      </Container>
    </section>
  );
}
