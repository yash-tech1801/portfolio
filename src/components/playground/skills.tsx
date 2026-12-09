"use client";

import { useEffect, useRef, useState } from "react";
import type { TerminalLink } from "@/lib/terminal";

export type VerifiedSkill = { name: string; projects: TerminalLink[] };

const positions = [
  [20, 68], [22, 30], [50, 20], [76, 28], [80, 63], [51, 78],
] as const;
const center = 50;

export function Skills({ skills, projects }: { skills: VerifiedSkill[]; projects: TerminalLink[] }) {
  const [selected, setSelected] = useState<string>();
  const [paused, setPaused] = useState(false);
  const sky = useRef<HTMLDivElement>(null);
  const elapsed = useRef<number[]>([]);
  const matching = skills.find(({ name }) => name === selected)?.projects ?? projects;
  const starCount = Math.min(skills.length, positions.length);

  useEffect(() => {
    const field = sky.current;
    if (!field || paused) return;
    const buttons = [...field.querySelectorAll<HTMLButtonElement>(".skill-star")];
    const lines = [...field.querySelectorAll("line")];
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;

    function draw(delta: number, reduceMotion = false) {
      buttons.forEach((button, index) => {
        if (!reduceMotion && button.matches(":hover, :focus-visible")) return;
        const time = reduceMotion ? 0 : (elapsed.current[index] ?? 0) + delta;
        elapsed.current[index] = time;
        const [baseX, baseY] = positions[index];
        const horizontal = 6 * Math.sin(time * (0.31 + index * 0.041)) * Math.cos(index * 1.8);
        const vertical = 8 * Math.sin(time * (0.43 - index * 0.025)) * Math.cos(index * 2.4);
        const depth = 0.18 * Math.sin(time * (0.29 + index * 0.029)) * Math.cos(index * 2.9);
        const perspective = 1 / (1 - depth);
        const x = center + (baseX - center + horizontal) * perspective;
        const y = center + (baseY - center + vertical) * perspective;
        button.style.left = `${x}%`;
        button.style.top = `${y}%`;
        button.style.setProperty("--star-scale", String(perspective));
        button.style.setProperty("--star-opacity", String(Math.min(1, perspective * 0.87)));
        lines[index].setAttribute("x2", String(x));
        lines[index].setAttribute("y2", String(y));
      });
    }

    function animate(now: number) {
      if (last) draw(Math.min(now - last, 50) / 1000);
      last = now;
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      last = 0;
      if (preference.matches) draw(0, true);
      else if (visible && !document.hidden) frame = requestAnimationFrame(animate);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    observer.observe(field);
    preference.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, [paused, starCount]);

  if (!skills.length) return <p className="playground-muted">Skill-to-project links will appear when their case studies are approved.</p>;
  const stars = skills.slice(0, positions.length);

  return (
    <>
      <div ref={sky} className="skill-sky" role="group" aria-label="Select a constellation star to filter projects">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="skill-connections" aria-hidden="true">
          {stars.map(({ name }, index) => (
            <line key={name}
              x1={center} y1={center} x2={positions[index][0]} y2={positions[index][1]}
              data-active={selected === name || undefined}
              vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <span className="skill-center" aria-hidden="true" />
        {stars.map(({ name }, index) => (
          <button className="skill-star" key={name} type="button"
            style={{ left: `${positions[index][0]}%`, top: `${positions[index][1]}%` }}
            aria-pressed={selected === name} onClick={() => setSelected(selected === name ? undefined : name)}>
            <span className="skill-star-dot" aria-hidden="true" />
            <span className="skill-star-name">{name}</span>
          </button>
        ))}
      </div>
      <div className="skills-filter" role="group" aria-label="Filter projects by skill">
        <button type="button" aria-pressed={selected === undefined} onClick={() => setSelected(undefined)}>All skills</button>
        <button className="star-motion-toggle" type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Resume stars" : "Pause stars"}
        </button>
        {skills.slice(positions.length).map(({ name }) => (
          <button key={name} type="button" aria-pressed={selected === name} onClick={() => setSelected(name)}>{name}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{matching.length} {matching.length === 1 ? "project" : "projects"} shown.</p>
      <ul className="playground-links" aria-label={selected ? `Projects using ${selected}` : "Projects with verified skills"}>
        {matching.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
      </ul>
    </>
  );
}
