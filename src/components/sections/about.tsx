import { Fragment, type CSSProperties } from "react";
import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";

const statement = "I’m Yash Vardhan Trivedi, a full-stack developer.".split(" ");
const context = ("I’m curious about how things work on the web, from what happens when you click a button to how the data gets back to you. " +
  "I like trying out ideas in small prototypes and seeing what holds up when someone else uses them.").split(" ");
const wordCount = statement.length + context.length;

function revealWords(words: string[], offset = 0) {
  return words.map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      {index > 0 ? " " : ""}<span style={{ "--word-reveal-start": `${27 + (index + offset) * (32 / wordCount)}%` } as CSSProperties}>{word}</span>
    </Fragment>
  ));
}

export function About() {
  return (
    <section className="about-chapter" aria-labelledby="about">
      <Container className="about-grid">
        <ChapterLabel index={2} title="About" />
        <div className="about-story">
          <h2 className="chapter-heading" id="about" tabIndex={-1}>About me.</h2>
          <p className="about-statement">{revealWords(statement)}</p>
          <p className="about-context">{revealWords(context, statement.length)}</p>
        </div>
      </Container>
    </section>
  );
}
