import { Container } from "@/components/layout/container";
import { HeroArtwork } from "@/components/three/hero-artwork";
import { getResumeHref } from "@/content/profile";

const headline = ["Think differently.", "Build", "intelligently."];

export function Hero() {
  const resume = getResumeHref();
  return (
    <section className="hero" id="home" data-hero aria-labelledby="hero-heading">
      <Container className="hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span aria-hidden="true" />AI-powered full-stack developer</p>
          <div data-hero-type-drift>
            <h1 id="hero-heading">
              {headline.map((line) => (
                <span className="hero-line" key={line}>
                  <span data-hero-line>{line}{" "}</span>
                </span>
              ))}
            </h1>
          </div>
          <div className="hero-identity">
            <p>Yash Vardhan Trivedi</p>
            <a className="hero-cta" href="#work">
              View work <span aria-hidden="true">↘</span>
            </a>
            {resume && <a className="hero-cta hero-cta-secondary" href={resume} download>Download Résumé <span aria-hidden="true">↓</span></a>}
          </div>
        </div>
        <div className="hero-art" data-hero-art-drift>
          <div data-hero-art-entry>
            <HeroArtwork />
          </div>
        </div>
        <a className="hero-scroll" href="#work"><span aria-hidden="true">↓</span> Selected work</a>
      </Container>
    </section>
  );
}
