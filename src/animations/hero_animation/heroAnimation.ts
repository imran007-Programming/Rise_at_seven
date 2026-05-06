import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useHeroAnimation() {
  const overlayRef     = useRef<HTMLDivElement>(null);
  const badgeRef       = useRef<HTMLSpanElement>(null);
  const awardsRef      = useRef<HTMLDivElement>(null);
  const titleRef       = useRef<HTMLHeadingElement>(null);
  const subtextRef     = useRef<HTMLParagraphElement>(null);
  const centerImgRef   = useRef<HTMLDivElement>(null);
  const bottomLeftRef  = useRef<HTMLParagraphElement>(null);
  const bottomRightRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const overlay     = overlayRef.current;
    const badge       = badgeRef.current;
    const awards      = awardsRef.current;
    const title       = titleRef.current;
    const subtext     = subtextRef.current;
    const centerImg   = centerImgRef.current;
    const bottomLeft  = bottomLeftRef.current;
    const bottomRight = bottomRightRef.current;

    if (!overlay || !badge || !awards || !title || !subtext || !centerImg || !bottomLeft || !bottomRight) return;

    const lines = title.querySelectorAll<HTMLElement>(".title-inner");
    const morphPath = overlay.querySelector(".morph-path");

    if (!morphPath) return;

    // ── Initial hidden states ──────────────────────────────────────────────
    gsap.set(overlay, { opacity: 1 });
    gsap.set(morphPath, { attr: { d: "M 0 900 V 700 Q 720 500 1440 700 V 900 z" } });
    gsap.set([badge, awards, subtext], { y: 40, opacity: 0 });
    gsap.set(lines, { opacity: 0 });
    gsap.set(centerImg, { width: 0, opacity: 0 });
    gsap.set([bottomLeft, bottomRight], { y: 30, opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl
      // ── Phase 1 · Show full overlay with pronounced convex curve at bottom (0–0.3s) ───────────────────────
      .to(morphPath, { attr: { d: "M 0 900 V 700 Q 720 500 1440 700 V 900 z" }, duration: 0.3, ease: "sine.out" }, 0)

      // ── Phase 2 · Pronounced convex curve spreads to top (0.3–0.8s) ───────────────────────────
      .to(morphPath, { attr: { d: "M 0 900 V 0 Q 720 -200 1440 0 V 900 z" }, duration: 0.5, ease: "sine.inOut" }, 0.3)

      // ── Phase 3 · Fade out overlay (0.7–0.9s) ──────────────────────────────────────
      .to(overlay, { opacity: 0, duration: 0.2, ease: "sine.out", onComplete: () => gsap.set(overlay, { display: "none" }) }, 0.7)

      // ── Phase 4 · Badge slides up ──────────────────────────────────────
      .to(badge, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.4)

      // ── Phase 5 · Awards row slides up ────────────────────────────────
      .to(awards, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.55)

      // ── Phase 6 · Title lines fade in, staggered ──────────────────────
      .to(lines, { y: "0%", opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.65)

      // ── Phase 7 · Center image width expand ───────────────────────────
      .to(centerImg, { width: "clamp(3.8rem, 15vw, 8rem)", opacity: 1, duration: 0.7, ease: "expo.out" }, 0.8)

      // ── Phase 8 · Subtext slides up ───────────────────────────────────
      .to(subtext, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 1.0)

      // ── Phase 9 · Bottom bar — staggered left then right ──────────────
      .to([bottomLeft, bottomRight], { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 1.2);

    return () => { tl.kill(); };
  }, []);

  return { overlayRef, badgeRef, awardsRef, titleRef, subtextRef, centerImgRef, bottomLeftRef, bottomRightRef };
}
