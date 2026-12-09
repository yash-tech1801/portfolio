import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";

const steps = [
  {
    name: "Understand",
    art: "focus",
    description: "Define who the work is for, what they need to do, and what a useful result would look like.",
  },
  {
    name: "Architect",
    art: "plan",
    description: "Map the data and interfaces, then choose the simplest design that handles the constraints.",
  },
  {
    name: "Build",
    art: "layers",
    description: "Get one workflow working end to end. Test the boundaries as the interface, API, and data come together.",
  },
  {
    name: "Refine",
    art: "finish",
    description: "Use feedback and test results to remove friction, address edge cases, and measure performance.",
  },
] as const;

export function EngineeringProcess() {
  return (
    <section className="process-chapter" aria-labelledby="process">
      <Container className="process-grid">
        <div className="process-intro">
          <ChapterLabel index={5} title="Engineering process" />
          <h2 id="process" className="chapter-heading process-heading" tabIndex={-1}>Great things aren’t built by accident.</h2>
          <p>A proposed approach to taking a problem from idea to working software.</p>
        </div>
        <ol className="process-steps" aria-label="Engineering steps">
          {steps.map(({ name, art, description }, index) => (
            <li className="process-step" key={name} data-process-step>
              <div className="process-step-copy">
                <span className="process-step-index" aria-hidden="true">0{index + 1}</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <div className={`process-art process-art--${art}`} data-process-art aria-hidden="true">
                <i /><i /><i />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
