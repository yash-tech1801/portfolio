import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateManifesto } from "./manifesto-motion";

gsap.registerPlugin(ScrollTrigger);

const desktopMotion =
  "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const reveal = { duration: 0.6, ease: "power3.out", scaleX: 0.15 };

export function mountReveals(scope: HTMLElement) {
  const media = gsap.matchMedia(scope);

  media.add(desktopMotion, () => {
    const hero = scope.querySelector<HTMLElement>("[data-hero]");
    if (hero) animateHero(hero);

    const about = scope.querySelector<HTMLElement>("[data-about-reveal]");
    const aboutWords = about?.querySelectorAll<HTMLElement>("[data-about-word]");
    if (about && aboutWords?.length) {
      gsap.from(aboutWords, {
        color: getComputedStyle(about).getPropertyValue("--muted").trim(),
        ease: "none",
        duration: 0.24,
        stagger: 0.08,
        scrollTrigger: { trigger: about.closest("section") ?? about, start: "top 80%", end: "bottom 55%", scrub: true },
      });
    }

    for (const target of scope.querySelectorAll<HTMLElement>('[data-reveal="entry"]')) {
      gsap.from(target, { ...reveal });
    }

    const scrollTargets = scope.querySelectorAll<HTMLElement>('[data-reveal="scroll"]');
    for (const target of scrollTargets) {
      gsap.from(target, {
        ...reveal,
        scrollTrigger: { trigger: target, start: "top 85%", once: true },
      });
    }

    const workMedia = scope.querySelectorAll<HTMLElement>("[data-work-media]");
    for (const media of workMedia) {
      gsap.fromTo(
        media,
        { clipPath: "inset(5% 4% 5% 4% round 1rem)", opacity: 0.76 },
        {
          clipPath: "inset(0% 0% 0% 0% round 1rem)",
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: media, start: "top 92%", end: "top 38%", scrub: 0.4 },
        },
      );
    }

    const processArt = scope.querySelectorAll<HTMLElement>("[data-process-art]");
    for (const art of processArt) {
      gsap.fromTo(art, { opacity: 0.64, y: 14 }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: art.closest("[data-process-step]") ?? art, start: "top 75%", once: true },
      });
    }

    const journey = scope.querySelector<HTMLElement>("[data-journey-list]");
    const restoreJourney = journey && animateJourney(journey);
    const manifesto = scope.querySelector<HTMLElement>("[data-manifesto]");
    const restoreManifesto = manifesto && animateManifesto(manifesto);
    const wordmark = scope.querySelector<HTMLElement>("[data-footer-wordmark]");
    if (wordmark) {
      gsap.fromTo(wordmark, { yPercent: 100 }, {
        yPercent: 0, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: wordmark.parentElement, start: "clamp(top 80%)", once: true },
      });
    }

    // Fonts can shift scroll thresholds after the page has rendered.
    let active = Boolean(hero || about || journey) || scrollTargets.length + workMedia.length + processArt.length > 0;
    if (active) {
      void document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      aboutWords?.forEach((word) => word.style.removeProperty("color"));
      workMedia.forEach((item) => {
        item.style.removeProperty("clip-path");
        item.style.removeProperty("opacity");
      });
      processArt.forEach((art) => {
        art.style.removeProperty("transform");
        art.style.removeProperty("opacity");
      });
      restoreJourney?.();
      restoreManifesto?.();
      wordmark?.style.removeProperty("transform");
    };
  });

  return () => media.revert();
}

function animateJourney(list: HTMLElement) {
  const connectors = list.querySelectorAll<HTMLElement>("[data-journey-connector]");
  if (connectors.length > 0) {
    gsap.fromTo(connectors, { scaleY: 0 }, {
      scaleY: 1,
      duration: 1,
      stagger: 1,
      ease: "none",
      scrollTrigger: { trigger: list, start: "top 78%", end: "clamp(bottom 62%)", scrub: true },
    });
  }

  const entries = list.querySelectorAll<HTMLElement>("[data-journey-content]");
  for (const entry of entries) {
    gsap.fromTo(entry, { y: 12 }, {
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: entry, start: "top 75%", once: true },
    });
  }

  return () => {
    connectors.forEach((line) => line.style.removeProperty("transform"));
    entries.forEach((entry) => entry.style.removeProperty("transform"));
  };
}

function animateHero(hero: HTMLElement) {
  const headingLines = hero.querySelectorAll("[data-hero-line]");
  const artworkEntry = hero.querySelector("[data-hero-art-entry]");
  const typeDrift = hero.querySelector("[data-hero-type-drift]");
  const artDrift = hero.querySelector("[data-hero-art-drift]");

  if (scrollY < hero.offsetTop + 80 && !location.hash) {
    gsap.from(headingLines, { yPercent: 100, stagger: 0.08, duration: 0.88, ease: "power3.out" });
    gsap.from(artworkEntry, { opacity: 0, scale: 0.96, duration: 0.95, ease: "power3.out" });
  }

  gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: () => "+=" + Math.round(innerHeight * 0.6),
      scrub: 0.55,
    },
  })
    .to(typeDrift, { y: -24 }, 0)
    .to(artDrift, { y: 36 }, 0);
}
