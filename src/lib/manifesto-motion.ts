import { gsap } from "gsap";

export function animateManifesto(grid: HTMLElement) {
  const rows = grid.querySelector<HTMLElement>("[data-manifesto-rows]");
  const rail = grid.querySelector<HTMLElement>("[data-manifesto-rail]");
  const follower = grid.querySelector<HTMLElement>("[data-manifesto-follower]");
  if (!rows || !rail || !follower) return;

  const artworks = new Map(Array.from(
    follower.querySelectorAll<HTMLElement>("[data-manifesto-art]"),
    (artwork) => [artwork.dataset.manifestoArt, artwork],
  ));
  const moveX = gsap.quickTo(follower, "x", { duration: 0.28, ease: "power3.out" });
  const moveY = gsap.quickTo(follower, "y", { duration: 0.28, ease: "power3.out" });
  let active: { row: HTMLElement; artwork: HTMLElement } | undefined;

  function findRow(target: EventTarget | null) {
    return target instanceof Element ? target.closest<HTMLElement>("[data-manifesto-row]") : null;
  }

  function hideArtwork() {
    active?.artwork.removeAttribute("data-active");
    active = undefined;
  }

  const showArtwork = (row: HTMLElement, clientX?: number, clientY?: number, snap = false) => {
    const artwork = artworks.get(row.dataset.manifestoRow);
    if (!artwork) return;

    const rowBox = row.getBoundingClientRect();
    const railBox = rail.getBoundingClientRect();
    const maxX = Math.max(0, rail.clientWidth - follower.offsetWidth);
    const maxY = Math.max(0, rail.clientHeight - follower.offsetHeight);
    const x = clientX === undefined ? maxX / 2 : gsap.utils.clamp(0, maxX, maxX * (clientX - rowBox.left) / rowBox.width);
    const centerY = clientY ?? rowBox.top + rowBox.height / 2;
    const y = gsap.utils.clamp(0, maxY, centerY - railBox.top - follower.offsetHeight / 2);

    const immediate = snap || !active;
    moveX(x, immediate ? x : undefined);
    moveY(y, immediate ? y : undefined);
    if (active?.artwork !== artwork) {
      hideArtwork();
      artwork.setAttribute("data-active", "");
      active = { row, artwork };
    }
  };

  function onPointerMove(event: PointerEvent) {
    const row = findRow(event.target);
    if (event.pointerType === "mouse" && row) showArtwork(row, event.clientX, event.clientY);
  }

  const onPointerLeave = () => {
    const focused = findRow(document.activeElement);
    if (focused && rows.contains(focused)) showArtwork(focused);
    else hideArtwork();
  };

  function onFocusIn(event: FocusEvent) {
    const row = findRow(event.target);
    if (row) showArtwork(row);
  }

  const onFocusOut = (event: FocusEvent) => {
    if (event.relatedTarget instanceof Node && rows.contains(event.relatedTarget)) return;
    const hovered = rows.querySelector<HTMLElement>("[data-manifesto-row]:hover");
    if (hovered) showArtwork(hovered);
    else hideArtwork();
  };

  const observer = new ResizeObserver(() => {
    if (active) showArtwork(active.row, undefined, undefined, true);
  });

  observer.observe(rail);
  rows.addEventListener("pointermove", onPointerMove);
  rows.addEventListener("pointerleave", onPointerLeave);
  rows.addEventListener("focusin", onFocusIn);
  rows.addEventListener("focusout", onFocusOut);
  const focused = findRow(document.activeElement);
  if (focused && rows.contains(focused)) showArtwork(focused);
  else {
    const hovered = rows.querySelector<HTMLElement>("[data-manifesto-row]:hover");
    if (hovered) showArtwork(hovered);
  }

  return () => {
    observer.disconnect();
    rows.removeEventListener("pointermove", onPointerMove);
    rows.removeEventListener("pointerleave", onPointerLeave);
    rows.removeEventListener("focusin", onFocusIn);
    rows.removeEventListener("focusout", onFocusOut);
    hideArtwork();
    follower.style.removeProperty("transform");
  };
}
