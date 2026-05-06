import { useEffect, MutableRefObject } from "react";
import gsap from "gsap";

export function useCursorFollow(cursorRef: MutableRefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const move = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX - 40,
        y: e.clientY - 40,
        duration: 0.1,
        ease: "power2.out",
        overwrite: "auto",
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
}
