import { useRef } from "react";
import gsap from "gsap";

export function usePostCardAnimation(cursorRef: React.RefObject<HTMLDivElement | null>) {
  const rippleRef = useRef<HTMLDivElement>(null);

  const onEnter = (e: React.MouseEvent) => {
    (e.currentTarget as HTMLElement).style.cursor = "none";

    const cursor = cursorRef.current;
    if (cursor) {
      gsap.killTweensOf(cursor);
      const cs = gsap.getProperty(cursor, "scale") as number;
      if (cs < 0.5) {
        gsap.set(cursor, { x: e.clientX - 75, y: e.clientY - 75, scale: 0, opacity: 1 });
        gsap.to(cursor, { scale: 1, duration: 0.45, ease: "back.out(1.7)" });
      } else {
        gsap.to(cursor, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
      }
    }

    const ripple = rippleRef.current;
    if (ripple) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const scale = Math.ceil((Math.sqrt(rect.width ** 2 + rect.height ** 2) / 40) * 1.2);
      gsap.killTweensOf(ripple);
      gsap.set(ripple, { x, y, xPercent: -50, yPercent: -50, scale: 0, opacity: 1, display: "block" });
      gsap.to(ripple, { scale, duration: 0.65, ease: "power2.out" });
    }
  };

  const onLeave = (e: React.MouseEvent) => {
    (e.currentTarget as HTMLElement).style.cursor = "";

    const cursor = cursorRef.current;
    if (cursor) {
      gsap.killTweensOf(cursor);
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in" });
    }

    const ripple = rippleRef.current;
    if (ripple) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxScale = Math.ceil((Math.sqrt(rect.width ** 2 + rect.height ** 2) / 40) * 1.2);
      const liveScale = gsap.getProperty(ripple, "scale") as number;
      const ratio = Math.max(liveScale / maxScale, 0.1);
      gsap.killTweensOf(ripple);
      gsap.set(ripple, { x, y, xPercent: -50, yPercent: -50, scale: liveScale, opacity: 1, display: "block" });
      gsap.to(ripple, {
        scale: 0,
        duration: 0.65 * ratio,
        ease: "power2.in",
        onComplete: () => gsap.set(ripple, { display: "none" }),
      });
    }
  };

  return { rippleRef, onEnter, onLeave };
}
