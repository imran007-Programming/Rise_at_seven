"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  open: boolean;
  onClick: () => void;
  color?: string;
};

export default function HamburgerIcon({ open, onClick, color = "#fff" }: Props) {
  const topRef = useRef<HTMLSpanElement>(null);
  const midRef = useRef<HTMLSpanElement>(null);
  const botRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (open) {
      gsap.to(topRef.current, { y: 6, rotate: 45, duration: 0.35, ease: "power2.inOut" });
      gsap.to(midRef.current, { opacity: 0, scaleX: 0, duration: 0.2, ease: "power2.in" });
      gsap.to(botRef.current, { y: -6, rotate: -45, duration: 0.35, ease: "power2.inOut" });
    } else {
      gsap.to(topRef.current, { y: 0, rotate: 0, duration: 0.35, ease: "power2.inOut" });
      gsap.to(midRef.current, { opacity: 1, scaleX: 1, duration: 0.25, ease: "power2.out" });
      gsap.to(botRef.current, { y: 0, rotate: 0, duration: 0.35, ease: "power2.inOut" });
    }
  }, [open]);

  const bar: React.CSSProperties = {
    display: "block",
    width: "22px",
    height: "2px",
    background: color,
    borderRadius: "2px",
    transformOrigin: "center",
  };

  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative z-[60] flex flex-col justify-center items-center w-10 h-10 gap-[4px] focus:outline-none"
    >
      <span ref={topRef} style={bar} />
      <span ref={midRef} style={bar} />
      <span ref={botRef} style={bar} />
    </button>
  );
}
