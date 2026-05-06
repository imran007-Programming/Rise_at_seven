"use client";
import { useRef } from "react";
import gsap from "gsap";

const DEMO_TEXT = "🚀 Welcome to Rise at Seven — Award-winning creative agency";

export default function TopBar() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    const el = wrapperRef.current;
    if (!el) return;
    const top = el.querySelector<HTMLElement>(".text-top");
    const bottom = el.querySelector<HTMLElement>(".text-bottom");
    gsap.to(top, { y: "-100%", opacity: 0, duration: 0.35, ease: "power2.in" });
    gsap.fromTo(
      bottom,
      { y: "100%", opacity: 0 },
      { y: "0%", opacity: 1, duration: 0.35, ease: "power2.out", delay: 0.05 },
    );
  };

  const handleMouseLeave = () => {
    const el = wrapperRef.current;
    if (!el) return;
    const top = el.querySelector<HTMLElement>(".text-top");
    const bottom = el.querySelector<HTMLElement>(".text-bottom");
    gsap.to(top, { y: "0%", opacity: 1, duration: 0.35, ease: "power2.out" });
    gsap.to(bottom, {
      y: "100%",
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
    });
  };

  return (
    <div className="w-full  bg-[#B2F6E3] flex justify-center  px-4 rounded-2xl  my-1! ">
      <div
        ref={wrapperRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden cursor-pointer bg-white/10 rounded-full px-6 py-1  h-7 flex items-center"
      >
        <span className="text-top absolute inset-0 flex items-center justify-center text-black! text-xs font-medium whitespace-nowrap px-6">
          {DEMO_TEXT}
        </span>
        <span className="text-bottom absolute inset-0 flex items-center justify-center text-black! text-xs font-medium whitespace-nowrap px-6 opacity-0 translate-y-full">
          {DEMO_TEXT}
        </span>
        <span className="invisible text-xs font-medium whitespace-nowrap">
          {DEMO_TEXT}
        </span>
      </div>
    </div>
  );
}
