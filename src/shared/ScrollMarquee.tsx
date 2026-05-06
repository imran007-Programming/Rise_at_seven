"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface MarqueeItem {
  text: string;
  img: string;
  imgRounded?: "full" | "2xl";
}

interface ScrollMarqueeProps {
  items: MarqueeItem[];
  duration?: number;
}

export default function ScrollMarquee({
  items,
  duration = 45,
}: ScrollMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const halfWidth = track.scrollWidth / 2;

    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        track,
        { x: 0 },
        {
          x: -halfWidth,
          duration,
          ease: "none",
          repeat: -1,
        },
      );

      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const boost = gsap.utils.clamp(1, 5, 1 + velocity / 800);
          gsap.to(tween, {
            timeScale: boost,
            duration: 0.4,
            ease: "power2.out",
            overwrite: true,
          });
          gsap.delayedCall(0.3, () => {
            gsap.to(tween, { timeScale: 1, duration: 1.2, ease: "power2.out" });
          });
        },
      });
    });

    return () => ctx.revert();
  }, [duration]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX - 90,
      y: e.clientY - 25,
      duration: 0.3,
      overwrite: "auto",
    });

    if (rippleRef.current) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      gsap.to(rippleRef.current, {
        x,
        y,
        duration: 0.3,
        overwrite: "auto",
      });
    }
  };

  const handleMouseEnter = () => {
    if (!cursorRef.current) return;
    gsap.killTweensOf(cursorRef.current);
    gsap.set(cursorRef.current, { scale: 0, opacity: 1 });
    gsap.to(cursorRef.current, { scale: 1, duration: 0.8, ease: "back.out(1.7)" });

    if (rippleRef.current) {
      gsap.killTweensOf(rippleRef.current);
      gsap.set(rippleRef.current, { scale: 0, opacity: 1, display: "block" });
      gsap.to(rippleRef.current, { scale: 1.5, duration: 1.2, ease: "power2.out" });
    }
  };

  const handleMouseLeave = () => {
    if (!cursorRef.current) return;
    gsap.killTweensOf(cursorRef.current);
    gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.5, ease: "power2.in" });

    if (rippleRef.current) {
      gsap.killTweensOf(rippleRef.current);
      gsap.to(rippleRef.current, {
        scale: 0,
        duration: 1.2,
        ease: "power2.in",
        onComplete: () => gsap.set(rippleRef.current, { display: "none" }),
      });
    }
  };

  const repeated = [...items, ...items];

  return (
    <div
      ref={marqueeRef}
      className="w-full overflow-hidden py-4 cursor-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="flex items-center gap-6 w-max">
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center gap-4 shrink-0">
            <span
              className="font-bold text-black whitespace-nowrap"
              style={{ fontSize: "clamp(5rem, 12vw, 14rem)" }}
            >
              {item.text}
            </span>
            <div
              className={`relative shrink-0 overflow-hidden ${
                item.imgRounded === "full" ? "rounded-full" : "rounded-2xl"
              }`}
              style={{
                width: "clamp(5rem, 10vw, 12rem)",
                height: "clamp(5rem, 10vw, 12rem)",
              }}
            >
              <Image
                src={item.img}
                alt={item.text}
                fill
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      <div
        ref={rippleRef}
        className="absolute pointer-events-none z-10 rounded-full"
        style={{
          width: 80,
          height: 80,
          top: 0,
          left: 0,
          background: "rgba(178, 246, 227, 0.3)",
          display: "none",
          transform: "translate(-50%, -50%)",
        } as React.CSSProperties}
      />
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[99999] flex items-center justify-center bg-[#B2F6E3]"
        style={{
          width: "180px",
          height: "50px",
          opacity: 0,
          willChange: "transform",
          borderRadius: "25px",
          scale: 0,
        }}
      >
        <div className="flex items-center justify-between gap-2 px-5 w-full">
          <span className="text-black font-bold text-xs whitespace-nowrap">
            Send Us your Brief
          </span>
          <ArrowUpRight size={14} className="text-black flex-shrink-0" />
        </div>
      </div>
    </div>
  );
}
