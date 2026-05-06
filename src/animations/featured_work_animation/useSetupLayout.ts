import { useEffect, MutableRefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useSetupLayout(
  rightTrackRef: MutableRefObject<HTMLDivElement | null>,
  rightViewRef: MutableRefObject<HTMLDivElement | null>,
  outerRef: MutableRefObject<HTMLDivElement | null>,
  leftListRef: MutableRefObject<HTMLUListElement | null>
) {
  useEffect(() => {
    const track = rightTrackRef.current;
    const view = rightViewRef.current;
    const outer = outerRef.current;
    const list = leftListRef.current;
    if (!track || !view || !outer || !list) return;

    const setup = (label: string) => {
      list.style.paddingTop = "0px";
      list.style.paddingBottom = "0px";
      void track.offsetHeight;

      const trackH = track.scrollHeight;
      const viewH = view.clientHeight;
      const maxScroll = Math.max(0, trackH - viewH);

      console.log(`[FeaturedWork][${label}] trackH=${trackH} viewH=${viewH} maxScroll=${maxScroll} outerH=calc(100vh+${maxScroll})`);

      if (maxScroll === 0) {
        console.warn(`[FeaturedWork][${label}] maxScroll=0, skipping`);
        return;
      }

      outer.style.height = `calc(100vh + ${maxScroll}px)`;

      const parentH = list.parentElement?.clientHeight ?? 0;
      list.style.paddingTop = `${parentH / 2}px`;
      list.style.paddingBottom = `${parentH / 2}px`;

      ScrollTrigger.refresh();
    };

    setup("mount");

    if (document.readyState !== "complete") {
      window.addEventListener("load", () => setup("load"), { once: true });
    } else {
      requestAnimationFrame(() => setup("raf"));
    }

    const t1 = setTimeout(() => setup("500ms"), 500);
    const t2 = setTimeout(() => setup("1500ms"), 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
