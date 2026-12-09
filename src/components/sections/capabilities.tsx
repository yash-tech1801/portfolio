import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";
import { DisciplineList } from "./discipline-list";

export function Capabilities() {
  return (
    <section className="capabilities-chapter" aria-labelledby="capabilities">
      <Container>
        <ChapterLabel index={3} title="Capabilities" />
        <h2 className="chapter-heading capabilities-heading" id="capabilities" tabIndex={-1}>What I do.</h2>
        <DisciplineList />
      </Container>
    </section>
  );
}
