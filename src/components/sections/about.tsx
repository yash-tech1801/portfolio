import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";

const statement = "Curiosity starts the work. Useful software gives it direction.";

export function About() {
  return (
    <section className="about-chapter" aria-labelledby="about">
      <Container className="about-grid">
        <ChapterLabel index={2} title="About" />
        <div className="about-story">
          <h2 className="chapter-heading" id="about" tabIndex={-1}>Where software meets intelligence.</h2>
          <p className="about-statement" data-about-reveal>
            {statement.split(" ").map((word, index) => (
              <span key={word} data-about-word>{index > 0 ? " " : ""}{word}</span>
            ))}
          </p>
          <p className="about-context">
            Yash Vardhan Trivedi works across the stack, from application logic and data to the interfaces people use.
            He explores where AI can make those applications more useful.
          </p>
        </div>
      </Container>
    </section>
  );
}
