import { useEffect, MutableRefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function usePageScroll(
  outerRef: MutableRefObject<HTMLDivElement | null>,
  rightTrackRef: MutableRefObject<HTMLDivElement | null>,
  rightViewRef: MutableRefObject<HTMLDivElement | null>,
  targetY: MutableRefObject<number>
) {
  useEffect(() => {
    const outer = outerRef.current;
    const track = rightTrackRef.current;
    const view = rightViewRef.current;
    if (!outer || !track || !view) return;

    let st: ScrollTrigger | null = null;

    const init = () => {
      if (st) st.kill();

      const maxScroll = Math.max(0, track.scrollHeight - view.clientHeight);
      if (maxScroll === 0) return;

      st = ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: () => `+=${maxScroll}`,
        pin: outer,
        pinSpacing: false,
        scrub: false,
        onUpdate: (self) => {
          targetY.current = self.progress * maxScroll;
        },
      });
    };

    // wait for layout to be set before creating ScrollTrigger
    const t1 = setTimeout(init, 400);
    const t2 = setTimeout(init, 1200);

    if (document.readyState === "complete") {
      requestAnimationFrame(init);
    } else {
      window.addEventListener("load", init, { once: true });
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("load", init);
      if (st) st.kill();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
