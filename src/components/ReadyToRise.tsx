"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ReadyToRise() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    const startX = window.innerWidth * 0.5;
    const endX = -(track.scrollWidth - window.innerWidth * 0.33);

    gsap.set(track, { x: startX });

    gsap.fromTo(
      track,
      { x: startX },
      {
        x: endX,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${startX - endX}`,
          pin: true,
          scrub: 4,
          anticipatePin: 1,
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div className="hidden md:block overflow-hidden">
      <section
        ref={sectionRef}
        className="flex w-full bg-[#EFEEEC] items-center"
        style={{ height: "100vh" }}
      >
        <div
          ref={trackRef}
          className="whitespace-nowrap will-change-transform"
        >
          <span
            className="font-bold text-black leading-none"
            style={{ fontSize: "clamp(6rem, 16vw, 16rem)", letterSpacing: "-0.02em" }}
          >
            Ready to Rise at Seven?
          </span>
        </div>
      </section>
    </div>
  );
}
