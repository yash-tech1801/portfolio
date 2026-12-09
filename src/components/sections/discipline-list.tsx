"use client";

import type { MouseEvent, PointerEvent } from "react";

const disciplines = [
  {
    id: "engineering",
    title: "Engineering",
    description: "Build full-stack applications, design APIs, and model the data that keeps the product working.",
  },
  {
    id: "intelligence",
    title: "Intelligence",
    description: "Integrate AI where it makes a task easier. Explore machine learning by testing ideas against concrete use cases.",
  },
  {
    id: "experience",
    title: "Experience",
    description: "Build responsive interfaces around the way people use them, with attention to clarity, accessibility, and feedback.",
  },
] as const;

const panelLayout = "(min-width: 64rem) and (hover: hover) and (pointer: fine)";

function showPanel(summary: HTMLElement) {
  if (summary.parentElement instanceof HTMLDetailsElement) {
    summary.parentElement.open = true;
  }
}

function selectPanel(event: MouseEvent<HTMLElement>) {
  if (!matchMedia(panelLayout).matches) return;
  event.preventDefault();
  showPanel(event.currentTarget);
}

function previewPanel(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "mouse" && matchMedia(panelLayout).matches) showPanel(event.currentTarget);
}

function Artwork({ discipline }: { discipline: string }) {
  return (
    <div className={`discipline-art discipline-art--${discipline}`} aria-hidden="true">
      <i /><i /><i />
    </div>
  );
}

export function DisciplineList() {
  return (
    <div className="discipline-list">
      <div className="discipline-stage" aria-hidden="true">
        {disciplines.map(({ id }) => <Artwork discipline={id} key={id} />)}
      </div>
      {disciplines.map(({ id, title, description }, index) => (
        <details className="discipline-row" data-discipline={id} key={id} name="disciplines" open={index === 0}>
          <summary
            onClick={selectPanel}
            onPointerEnter={previewPanel}
            onFocus={(event) => {
              if (matchMedia(panelLayout).matches) showPanel(event.currentTarget);
            }}
          >
            <span className="discipline-index" aria-hidden="true">0{index + 1}</span>
            <span className="discipline-title">{title}</span>
            <span className="discipline-indicator" aria-hidden="true" />
          </summary>
          <div className="discipline-detail">
            <p>{description}</p>
            <Artwork discipline={id} />
          </div>
        </details>
      ))}
    </div>
  );
}
