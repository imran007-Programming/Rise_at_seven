"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { DROPDOWN_ITEMS, DROPDOWN_IMAGES } from "@/app/data/NavLinks";

type Props = {
  activeLink: string | null;
  anchorRect: DOMRect | null;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

export default function DropdownMenu({ activeLink, anchorRect, onMouseEnter, onMouseLeave }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isOpen = !!activeLink && !!anchorRect;
  const [currentImg, setCurrentImg] = useState<string>("");
  const imgRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  const switchImage = (next: string) => {
    const imgEl = imgRef.current;
    if (!next) return;
    if (imgEl && currentImg) {
      gsap.to(imgEl, {
        opacity: 0, duration: 0.15, ease: "power2.in",
        onComplete: () => {
          setCurrentImg(next);
          gsap.to(imgEl, { opacity: 1, duration: 0.2, ease: "power2.out" });
        },
      });
    } else {
      setCurrentImg(next);
    }
  };

  // Pick a random image when activeLink changes
  useEffect(() => {
    if (activeLink) {
      const imgs = DROPDOWN_IMAGES[activeLink] ?? [];
      if (imgs.length === 0) return;
      switchImage(imgs[Math.floor(Math.random() * imgs.length)]);
    }
  }, [activeLink]);

  // Update position via GSAP — never via React style re-render
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !anchorRect) return;
    const rawLeft = anchorRect.left + anchorRect.width / 2;
    const leftPx = Math.max(220, rawLeft);
    gsap.set(panel, { top: anchorRect.bottom + 8, left: leftPx });
  }, [anchorRect]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = isOpen;

    if (isOpen && !wasOpen) {
      gsap.killTweensOf(panel);
      gsap.set(panel, { display: "flex", pointerEvents: "auto" });
      gsap.fromTo(
        panel,
        { opacity: 0, y: -6, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "power2.out" }
      );
    } else if (!isOpen && wasOpen) {
      gsap.killTweensOf(panel);
      gsap.to(panel, {
        opacity: 0, y: -6, scale: 0.97, duration: 0.18, ease: "power2.in",
        onComplete: () => gsap.set(panel, { display: "none", pointerEvents: "none" }),
      });
    }
  }, [isOpen, activeLink]);

  const items = activeLink ? DROPDOWN_ITEMS[activeLink] ?? [] : [];

  return (
    <div
      ref={panelRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        transform: "translateX(-50%)",
        display: "none",
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        className="bg-white rounded-2xl flex gap-6 p-6"
        style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.13)" }}
      >
        {/* Left — links */}
        <ul className="flex flex-col gap-3 min-w-[160px]">
          {items.map((item, i) => (
            <li key={item} className="overflow-hidden">
              <a
                href="#"
                className="text-2xl font-semibold text-black whitespace-nowrap block relative"
                onMouseEnter={(e) => {
                  const imgs = DROPDOWN_IMAGES[activeLink!] ?? [];
                  if (imgs[i]) switchImage(imgs[i]);
                  const top = e.currentTarget.querySelector<HTMLElement>(".dd-top");
                  const bot = e.currentTarget.querySelector<HTMLElement>(".dd-bot");
                  gsap.to(top, { y: "-100%", duration: 0.3, ease: "power2.inOut" });
                  gsap.fromTo(bot, { y: "100%" }, { y: "0%", duration: 0.3, ease: "power2.inOut" });
                }}
                onMouseLeave={(e) => {
                  const top = e.currentTarget.querySelector<HTMLElement>(".dd-top");
                  const bot = e.currentTarget.querySelector<HTMLElement>(".dd-bot");
                  gsap.to(top, { y: "0%", duration: 0.3, ease: "power2.inOut" });
                  gsap.to(bot, { y: "100%", duration: 0.3, ease: "power2.inOut" });
                }}
              >
                <span className="dd-top block">{item}</span>
                <span className="dd-bot block absolute inset-0 text-black/60" style={{ transform: "translateY(100%)" }}>{item}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right — image */}
        {currentImg && (
          <div
            ref={imgRef}
            className="rounded-2xl overflow-hidden flex-shrink-0"
            style={{ width: 220, height: 260 }}
          >
            <Image
              src={currentImg}
              alt="dropdown"
              width={220}
              height={260}
              className="object-cover w-full h-full"
            />
          </div>
        )}
      </div>
    </div>
  );
}
