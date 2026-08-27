"use client";

import { useEffect, useRef, useState } from "react";

const HOT =
  "a, button, [role='button'], input, textarea, select, .btn-primary, .btn-glass, [data-cursor='hot']";

function lerp(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

export function BrandCursor() {
  const [on, setOn] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const haloRef = useRef<HTMLSpanElement>(null);
  const smearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setOn(true);
    document.documentElement.classList.add("has-brand-cursor");
    return () => document.documentElement.classList.remove("has-brand-cursor");
  }, []);

  useEffect(() => {
    if (!on) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const core = { x: mouse.x, y: mouse.y };
    const ring = { x: mouse.x, y: mouse.y };
    const halo = { x: mouse.x, y: mouse.y };
    let hovering = false;
    let raf = 0;

    const setHover = (next: boolean) => {
      if (hovering === next) return;
      hovering = next;
      rootRef.current?.classList.toggle("is-hot", next);
    };

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      const target = event.target;
      setHover(target instanceof Element && Boolean(target.closest(HOT)));
    };

    const onDown = () => rootRef.current?.classList.add("is-down");
    const onUp = () => rootRef.current?.classList.remove("is-down");

    const tick = () => {
      core.x = lerp(core.x, mouse.x, 0.62);
      core.y = lerp(core.y, mouse.y, 0.62);
      ring.x = lerp(ring.x, mouse.x, 0.34);
      ring.y = lerp(ring.y, mouse.y, 0.34);
      halo.x = lerp(halo.x, mouse.x, 0.2);
      halo.y = lerp(halo.y, mouse.y, 0.2);

      const dx = mouse.x - ring.x;
      const dy = mouse.y - ring.y;
      const speed = Math.min(Math.hypot(dx, dy), 56);
      const angle = Math.atan2(dy, dx);
      const stretch = 1 + speed * 0.022;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${core.x}px, ${core.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${halo.x}px, ${halo.y}px, 0) translate(-50%, -50%)`;
      }
      if (smearRef.current) {
        smearRef.current.style.opacity = hovering ? "0" : String(Math.min(0.7, speed * 0.024));
        smearRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${stretch}, ${Math.max(0.35, 1 - speed * 0.01)})`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div ref={rootRef} className="brand-cursor" aria-hidden>
      <span ref={haloRef} className="brand-cursor-halo" />
      <span ref={smearRef} className="brand-cursor-smear" />
      <span ref={ringRef} className="brand-cursor-ring" />
      <span ref={coreRef} className="brand-cursor-dot" />
    </div>
  );
}
