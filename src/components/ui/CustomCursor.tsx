"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Dot + trailing ring. The ring grows over links/buttons, and shows a word
 * over anything with data-cursor="Word" (e.g. project cards show "Visit").
 * Uses event delegation, so elements rendered later work too.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    let current: Element | null = null;
    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const target = t?.closest?.("[data-cursor], a, button, [role=tab], .cursor-hover") ?? null;
      if (target === current) return;
      current = target;
      const word = target?.getAttribute("data-cursor") ?? "";
      setLabel(word);
      gsap.to(ring, {
        width: word ? 96 : target ? 56 : 36,
        height: word ? 96 : target ? 56 : 36,
        backgroundColor: word ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(dot, { scale: target ? 0 : 1, duration: 0.25 });
    };
    const leave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    const down = () => gsap.to(ring, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(ring, { scale: 1, duration: 0.3 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden>
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] flex h-9 w-9 items-center justify-center rounded-full border border-white ${label ? "" : "mix-blend-difference"}`}
      >
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-black">{label}</span>
      </div>
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference" />
    </div>
  );
}
