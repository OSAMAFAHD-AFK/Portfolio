"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

function overflowX(el: HTMLElement) {
  return Math.max(0, el.scrollWidth - el.clientWidth);
}

export function HRail({
  children,
  auto = false,
  slow = false,
  loop = true,
}: {
  children: ReactNode;
  auto?: boolean;
  slow?: boolean;
  loop?: boolean;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const items = Children.toArray(children);
  const bounce = auto && !loop;

  useEffect(() => {
    if (!bounce) return;
    const el = railRef.current;
    if (!el) return;

    let dir = 1;
    let hovering = false;
    let dragging = false;
    let visible = false;
    let pinned = true;
    let raf = 0;
    let carry = 0;
    const pxPerFrame = slow ? 0.55 : 0.85;

    const goStart = () => {
      el.scrollLeft = 0;
    };

    goStart();

    const step = () => {
      if (visible && !hovering && !dragging && overflowX(el) > 4) {
        pinned = false;
        carry += dir * pxPerFrame;
        const move = carry > 0 ? Math.trunc(carry) : Math.ceil(carry);
        if (move !== 0) {
          carry -= move;
          const before = el.scrollLeft;
          el.scrollLeft = before + move;
          if (el.scrollLeft === before) {
            dir *= -1;
            carry = 0;
          }
        }
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    const io = new IntersectionObserver(
      ([entry]) => {
        const onScreen = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.18);
        if (onScreen && !visible && pinned) goStart();
        visible = onScreen;
      },
      { threshold: [0, 0.18, 0.35] },
    );
    io.observe(el);

    const ro = new ResizeObserver(() => {
      if (pinned) goStart();
    });
    ro.observe(el);

    const onEnter = () => {
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };
    const onDown = () => {
      dragging = true;
      pinned = false;
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (event: WheelEvent) => {
      const sideways = Math.abs(event.deltaX) > 2 || (event.shiftKey && Math.abs(event.deltaY) > 2);
      if (sideways) pinned = false;
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [bounce, slow]);

  return (
    <div
      ref={railRef}
      className={`h-rail ${auto && loop ? "h-rail-auto" : ""} ${bounce ? "h-rail-bounce" : ""} ${
        slow ? "h-rail-slow" : ""
      } ${auto && loop && paused ? "is-paused" : ""}`}
      onMouseEnter={() => auto && loop && setPaused(true)}
      onMouseLeave={() => auto && loop && setPaused(false)}
      onPointerDown={() => auto && loop && setPaused(true)}
      onPointerUp={() => auto && loop && setPaused(false)}
    >
      <div className={`h-rail-track ${auto && loop ? "h-rail-track-auto" : ""}`}>
        {items}
        {auto && loop
          ? items.map((item, index) =>
              isValidElement(item)
                ? cloneElement(item as ReactElement<{ "aria-hidden"?: boolean }>, {
                    key: `loop-${index}`,
                    "aria-hidden": true,
                  })
                : item,
            )
          : null}
      </div>
    </div>
  );
}

export function HRailItem({
  children,
  wide = false,
  ...props
}: {
  children: ReactNode;
  wide?: boolean;
  "aria-hidden"?: boolean;
}) {
  return (
    <div className={`h-rail-item ${wide ? "h-rail-item-wide" : ""}`} {...props}>
      {children}
    </div>
  );
}
