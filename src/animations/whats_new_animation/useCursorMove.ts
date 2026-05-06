import { useRef } from "react";
import gsap from "gsap";

export function useCursorMove() {
  const cursorRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    gsap.to(cursorRef.current, {
      x: e.clientX - 75,
      y: e.clientY - 75,
      duration: 0.1,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return { cursorRef, onMouseMove };
}
