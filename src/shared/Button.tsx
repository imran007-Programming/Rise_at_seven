"use client";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant = "default" | "dark" | "light" | "tranparent";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  showIcon?: boolean;
}

export default function Button({
  variant = "default",
  children,
  showIcon = true,
  className = "",
  ...props
}: ButtonProps & { className?: string }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const enterBtn = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el.querySelector(".gi-top"), {
      y: "-130%",
      duration: 0.28,
      ease: "power2.in",
    });
    gsap.fromTo(
      el.querySelector(".gi-bot"),
      { y: "130%" },
      { y: "0%", duration: 0.28, ease: "power2.out", delay: 0.05 },
    );
    gsap.to(el, { borderRadius: "8px", duration: 0.3, ease: "power3.out" });
  };

  const leaveBtn = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el.querySelector(".gi-top"), {
      y: "0%",
      duration: 0.28,
      ease: "power2.out",
    });
    gsap.to(el.querySelector(".gi-bot"), {
      y: "130%",
      duration: 0.28,
      ease: "power2.in",
    });
    gsap.to(el, { borderRadius: "9999px", duration: 0.3, ease: "power3.out" });
  };

  const getStyles = () => {
    switch (variant) {
      case "dark":
        return { background: "#171717", color: "#fff" };
      case "light":
        return { background: "#fff", color: "#000" };
      case "tranparent":
        return { background: "transparent", color: "#000" };
      default:
        return {
          background: isScrolled ? "#171717" : "#fff",
          color: isScrolled ? "#fff" : "#000",
        };
    }
  };

  const styles = getStyles();

  return (
    <button
      ref={btnRef}
      onMouseEnter={enterBtn}
      onMouseLeave={leaveBtn}
      className={`overflow-hidden inline-flex items-center justify-center px-7 py-4 text-sm font-medium cursor-pointer rounded-full border-none outline-none ${className}`}
      style={{
        ...styles,
        transition: "background 0.3s ease, color 0.3s ease",
      }}
      {...props}
    >
      <span
        className="relative flex items-center"
        style={{ height: "1.3em", overflow: "hidden" }}
      >
        <span
          className="gi-top flex items-center gap-1 whitespace-nowrap leading-none"
          style={{
            color: styles.color,
            transition: "color 0.3s ease",
            transform: "translateY(0%)",
          }}
        >
          {children}
          {showIcon && <ArrowUpRight size={14} />}
        </span>
        <span
          className="gi-bot absolute inset-0 flex items-center justify-center gap-1 whitespace-nowrap leading-none"
          style={{
            transform: "translateY(130%)",
            color: styles.color,
            transition: "color 0.3s ease",
          }}
        >
          {children}
          {showIcon && <ArrowUpRight size={14} />}
        </span>
      </span>
    </button>
  );
}
