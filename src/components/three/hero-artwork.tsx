"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import sculpturePoster from "../../../public/artwork/folded-ribbon.webp";

const SculptureScene = dynamic(() => import("./sculpture-scene"), { ssr: false });
const desktopArt =
  "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function supportsWebGL() {
  try {
    const probe = document.createElement("canvas").getContext("webgl2");
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(probe);
  } catch {
    return false;
  }
}

class ArtworkBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroArtwork() {
  const frame = useRef<HTMLDivElement>(null);
  const [eligible, setEligible] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;

    const media = matchMedia(desktopArt);
    let inView = false;
    let supported: boolean | undefined;
    const syncVisibility = () => {
      const active = media.matches && inView && !document.hidden && !document.querySelector("dialog[open]");
      if (active && supported === undefined) supported = supportsWebGL();
      setVisible(active);
      setEligible(media.matches && supported === true);
      if (!media.matches) setReady(false);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncVisibility();
    });

    observer.observe(element);
    media.addEventListener("change", syncVisibility);
    document.addEventListener("visibilitychange", syncVisibility);
    document.addEventListener("toggle", syncVisibility, true);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", syncVisibility);
      document.removeEventListener("visibilitychange", syncVisibility);
      document.removeEventListener("toggle", syncVisibility, true);
    };
  }, []);

  const showScene = eligible && !contextLost && (visible || ready);

  return (
    <div className="artwork-frame" ref={frame}>
      <Image className="artwork-poster" src={sculpturePoster} alt="" loading="eager"
        sizes="(min-width: 1024px) 44vw, (min-width: 500px) 448px, 90vw" />
      {showScene && (
        <div className="artwork-scene" data-ready={ready} aria-hidden="true">
          <ArtworkBoundary>
            <SculptureScene active={visible} autoRotate={autoRotate} onReady={setReady} onContextLost={setContextLost} />
          </ArtworkBoundary>
        </div>
      )}
      {showScene && ready && (
        <button className="artwork-motion-toggle" type="button" onClick={() => setAutoRotate(!autoRotate)}>
          {autoRotate ? "Pause rotation" : "Resume rotation"}
        </button>
      )}
    </div>
  );
}
