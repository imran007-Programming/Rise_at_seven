import { useEffect, MutableRefObject } from "react";
import gsap from "gsap";

export function useNavScroll(
  navRef: MutableRefObject<HTMLElement | null>,
  lastScrollY: MutableRefObject<number>,
  setScrolled: (v: boolean) => void
) {
  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      const nav = navRef.current;
      if (!nav) return;

      if (current > lastScrollY.current && current > 80) {
        gsap.to(nav, { y: -120, duration: 0.3, ease: "power3.in" });
      } else {
        gsap.to(nav, { y: 0, duration: 0.3, ease: "power3.out" });
      }

      setScrolled(current > 10);
      lastScrollY.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
