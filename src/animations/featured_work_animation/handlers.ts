import React, { MutableRefObject } from "react";
import gsap from "gsap";

interface HandlersRefs {
  cursorRef: MutableRefObject<HTMLDivElement | null>;
  rippleRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  labelRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  leftItemRefs: MutableRefObject<(HTMLLIElement | null)[]>;
}

export function handleEnter(
  i: number,
  e: React.MouseEvent,
  { cursorRef, rippleRefs, labelRefs, leftItemRefs }: HandlersRefs
) {
  (e.currentTarget as HTMLElement).style.cursor = "none";
  gsap.killTweensOf(cursorRef.current);
  const cs = gsap.getProperty(cursorRef.current, "scale") as number;
  if (cs < 0.5) {
    gsap.set(cursorRef.current, { x: e.clientX - 40, y: e.clientY - 40, scale: 0, opacity: 1 });
    gsap.to(cursorRef.current, { scale: 1, duration: 0.45, ease: "back.out(1.7)" });
  } else {
    gsap.to(cursorRef.current, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
  }

  const ripple = rippleRefs.current[i];
  if (ripple) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const scale = Math.ceil((Math.sqrt(rect.width ** 2 + rect.height ** 2) / 40) * 1.2);
    gsap.killTweensOf(ripple);
    gsap.set(ripple, { x, y, xPercent: -50, yPercent: -50, scale: 0, opacity: 1, display: "block" });
    gsap.to(ripple, { scale, duration: 0.65, ease: "power2.out" });
  }

  const label = labelRefs.current[i];
  if (label) {
    gsap.killTweensOf(label);
    gsap.set(label, { x: -24, opacity: 0, display: "block" });
    gsap.to(label, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
  }

  const leftItem = leftItemRefs.current[i];
  if (leftItem) {
    gsap.killTweensOf(leftItem);
    gsap.to(leftItem, { x: 16, duration: 0.35, ease: "power3.out" });
  }
}

export function handleLeave(
  i: number,
  e: React.MouseEvent,
  { cursorRef, rippleRefs, labelRefs, leftItemRefs }: HandlersRefs
) {
  (e.currentTarget as HTMLElement).style.cursor = "";
  gsap.killTweensOf(cursorRef.current);
  gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in" });

  const ripple = rippleRefs.current[i];
  if (ripple) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxScale = Math.ceil((Math.sqrt(rect.width ** 2 + rect.height ** 2) / 40) * 1.2);
    const liveScale = gsap.getProperty(ripple, "scale") as number;
    const ratio = Math.max(liveScale / maxScale, 0.1);
    gsap.killTweensOf(ripple);
    gsap.set(ripple, { x, y, xPercent: -50, yPercent: -50, scale: liveScale, opacity: 1, display: "block" });
    gsap.to(ripple, { scale: 0, duration: 0.65 * ratio, ease: "power2.in", onComplete: () => gsap.set(ripple, { display: "none" }) });
  }

  const label = labelRefs.current[i];
  if (label) {
    gsap.killTweensOf(label);
    gsap.to(label, { x: -24, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: () => gsap.set(label, { display: "none" }) });
  }

  const leftItem = leftItemRefs.current[i];
  if (leftItem) {
    gsap.killTweensOf(leftItem);
    gsap.to(leftItem, { x: 0, duration: 0.35, ease: "power3.out" });
  }
}

export function handleTextEnter(
  i: number,
  { rippleRefs, labelRefs, leftItemRefs }: Omit<HandlersRefs, "cursorRef">
) {
  const leftItem = leftItemRefs.current[i];
  if (leftItem) {
    gsap.killTweensOf(leftItem);
    gsap.to(leftItem, { x: 16, duration: 0.35, ease: "power3.out" });
  }

  const ripple = rippleRefs.current[i];
  const imageEl = ripple?.parentElement;
  if (ripple && imageEl) {
    const rect = imageEl.getBoundingClientRect();
    const x = rect.width / 2;
    const y = rect.height / 2;
    const scale = Math.ceil((Math.sqrt(rect.width ** 2 + rect.height ** 2) / 40) * 1.2);
    gsap.killTweensOf(ripple);
    gsap.set(ripple, { x, y, xPercent: -50, yPercent: -50, scale: 0, opacity: 1, display: "block" });
    gsap.to(ripple, { scale, duration: 0.65, ease: "power2.out" });
  }

  const label = labelRefs.current[i];
  if (label) {
    gsap.killTweensOf(label);
    gsap.set(label, { x: -24, opacity: 0, display: "block" });
    gsap.to(label, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
  }
}

export function handleTextLeave(
  i: number,
  { rippleRefs, labelRefs, leftItemRefs }: Omit<HandlersRefs, "cursorRef">
) {
  const leftItem = leftItemRefs.current[i];
  if (leftItem) {
    gsap.killTweensOf(leftItem);
    gsap.to(leftItem, { x: 0, duration: 0.35, ease: "power3.out" });
  }

  const ripple = rippleRefs.current[i];
  const imageEl = ripple?.parentElement;
  if (ripple && imageEl) {
    const rect = imageEl.getBoundingClientRect();
    const x = rect.width / 2;
    const y = rect.height / 2;
    const maxScale = Math.ceil((Math.sqrt(rect.width ** 2 + rect.height ** 2) / 40) * 1.2);
    const liveScale = gsap.getProperty(ripple, "scale") as number;
    const ratio = Math.max(liveScale / maxScale, 0.1);
    gsap.killTweensOf(ripple);
    gsap.set(ripple, { x, y, xPercent: -50, yPercent: -50, scale: liveScale, opacity: 1, display: "block" });
    gsap.to(ripple, { scale: 0, duration: 0.65 * ratio, ease: "power2.in", onComplete: () => gsap.set(ripple, { display: "none" }) });
  }

  const label = labelRefs.current[i];
  if (label) {
    gsap.killTweensOf(label);
    gsap.to(label, { x: -24, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: () => gsap.set(label, { display: "none" }) });
  }
}
