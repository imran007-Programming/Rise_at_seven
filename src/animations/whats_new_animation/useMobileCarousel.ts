import { useRef, useState, useEffect } from "react";
import { POSTS } from "@/app/data/PostSection";

export function useMobileCarousel() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const startX    = useRef(0);
  const currentRef = useRef(0);

  const goTo = (index: number) => {
    currentRef.current = index;
    setCurrent(index);
    setProgress(0);
  };

  const next = () => goTo((currentRef.current + 1) % POSTS.length);
  const prev = () => goTo((currentRef.current - 1 + POSTS.length) % POSTS.length);

  useEffect(() => {
    setProgress(0);
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { next(); return 0; }
        return p + 1;
      });
    }, 40);
    return () => clearInterval(id);
  }, [current]);

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    else if (diff < -40) prev();
  };

  return { current, progress, goTo, onTouchStart, onTouchEnd };
}
