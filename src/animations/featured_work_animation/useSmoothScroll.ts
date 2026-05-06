import { useEffect, MutableRefObject } from "react";
import gsap from "gsap";

export function useSmoothScroll(
  rightTrackRef: MutableRefObject<HTMLDivElement | null>,
  rightViewRef: MutableRefObject<HTMLDivElement | null>,
  leftListRef: MutableRefObject<HTMLUListElement | null>,
  scrollY: MutableRefObject<number>,
  targetY: MutableRefObject<number>,
  rafRef: MutableRefObject<number>
) {
  useEffect(() => {
    const tick = () => {
      const track = rightTrackRef.current;
      const view = rightViewRef.current;
      const list = leftListRef.current;

      const maxScroll =
        track && view ? Math.max(0, track.scrollHeight - view.clientHeight) : 0;

      targetY.current = Math.min(targetY.current, maxScroll);
      scrollY.current += (targetY.current - scrollY.current) * 0.08;

      const sy = Math.round(scrollY.current * 100) / 100;

      if (sy > 1) {
        console.log(`[SmoothScroll] sy=${sy} targetY=${targetY.current} maxScroll=${maxScroll}`);
      }

      if (track) gsap.set(track, { y: -sy, overwrite: "auto" });

      if (list && maxScroll > 0) {
        const progress = sy / maxScroll;
        const leftMax = Math.max(
          0,
          list.scrollHeight - (list.parentElement?.clientHeight ?? 0)
        );
        gsap.set(list, { y: -(progress * leftMax), overwrite: "auto" });
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
