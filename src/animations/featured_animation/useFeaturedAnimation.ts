import { useRef, useEffect } from "react";
import gsap from "gsap";
import {
  handleEnter,
  handleLeave,
} from "@/animations/featured_work_animation/handlers";

type RefsType = {
  cursorRef: React.RefObject<HTMLDivElement | null>;
  rippleRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  labelRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  leftItemRefs: React.MutableRefObject<(HTMLLIElement | null)[]>;
};

export function useFeaturedAnimation() {
  const mRippleRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const mLabelRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const mNameRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const mLeftItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const mContainerRef = useRef<HTMLDivElement>(null);
  const mTrackRef     = useRef<HTMLDivElement>(null);

  const mScrollY  = useRef(0);
  const mTargetY  = useRef(0);
  const mRafRef   = useRef<number>(0);

  useEffect(() => {
    const container = mContainerRef.current;
    const track = mTrackRef.current;
    if (!container || !track) return;

    const tick = () => {
      const maxScroll = Math.max(0, track.scrollHeight - container.clientHeight);
      mTargetY.current = Math.min(Math.max(mTargetY.current, 0), maxScroll);
      mScrollY.current += (mTargetY.current - mScrollY.current) * 0.08;
      gsap.set(track, { y: -mScrollY.current });
      mRafRef.current = requestAnimationFrame(tick);
    };
    mRafRef.current = requestAnimationFrame(tick);

    const onWheel = (e: WheelEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.top >= window.innerHeight || rect.bottom <= 0) return;
      const maxScroll = Math.max(0, track.scrollHeight - container.clientHeight);
      if (mTargetY.current <= 0 && e.deltaY < 0) return;
      if (mTargetY.current >= maxScroll && e.deltaY > 0) return;
      e.preventDefault();
      e.stopPropagation();
      mTargetY.current += e.deltaY;
    };

    const onTouchStart = (e: TouchEvent) => {
      const startY = e.touches[0].clientY;
      const startScroll = mTargetY.current;

      const onTouchMove = (e: TouchEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.top >= window.innerHeight || rect.bottom <= 0) return;
        const maxScroll = Math.max(0, track.scrollHeight - container.clientHeight);
        const deltaY = startY - e.touches[0].clientY;
        const next = startScroll + deltaY;
        if (next <= 0 && deltaY < 0) return;
        if (next >= maxScroll && deltaY > 0) return;
        e.preventDefault();
        mTargetY.current = next;
      };

      const onTouchEnd = () => {
        document.removeEventListener("touchmove", onTouchMove);
        document.removeEventListener("touchend", onTouchEnd);
      };

      document.addEventListener("touchmove", onTouchMove, { passive: false });
      document.addEventListener("touchend", onTouchEnd);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      container.removeEventListener("touchstart", onTouchStart);
      cancelAnimationFrame(mRafRef.current);
    };
  }, []);

  const handleMobileEnter = (i: number, e: React.MouseEvent, cursorRef: React.RefObject<HTMLDivElement | null>) => {
    const mRefs: RefsType = { cursorRef, rippleRefs: mRippleRefs, labelRefs: mLabelRefs, leftItemRefs: mLeftItemRefs };
    handleEnter(i, e, mRefs);
    const name = mNameRefs.current[i];
    if (name) {
      gsap.killTweensOf(name);
      gsap.set(name, { display: "block", y: 20, opacity: 0 });
      gsap.to(name, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" });
    }
  };

  const handleMobileLeave = (i: number, e: React.MouseEvent, cursorRef: React.RefObject<HTMLDivElement | null>) => {
    const mRefs: RefsType = { cursorRef, rippleRefs: mRippleRefs, labelRefs: mLabelRefs, leftItemRefs: mLeftItemRefs };
    handleLeave(i, e, mRefs);
    const name = mNameRefs.current[i];
    if (name) {
      gsap.killTweensOf(name);
      gsap.to(name, {
        y: 20, opacity: 0, duration: 0.25, ease: "power2.in",
        onComplete: () => gsap.set(name, { display: "none" }),
      });
    }
  };

  return {
    mRippleRefs,
    mLabelRefs,
    mNameRefs,
    mLeftItemRefs,
    mContainerRef,
    mTrackRef,
    handleMobileEnter,
    handleMobileLeave,
  };
}
