"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import Button from "@/shared/Button";
import ScrollMarquee from "@/shared/ScrollMarquee";
import type { MarqueeItem } from "@/shared/ScrollMarquee";

const MARQUEE_ITEMS: MarqueeItem[] = [
  {
    text: "Chasing Customers",
    img: "/chasing_customer.webp",
    imgRounded: "2xl",
  },
  { text: "Not Algorithm", img: "/Not_algorithm.webp", imgRounded: "2xl" },
];

const COL1 = [
  { number: "01", title: "Digital PR", img: "/svc-1.webp" },
  { number: "02", title: "Search And Growth Strategy", img: "/svc-2.webp" },
  { number: "03", title: "Data Insight", img: "/svc-3.webp" },
];

const COL2 = [
  { number: "04", title: "Organic And Social Content", img: "/svc-4.webp" },
  { number: "05", title: "Content Experience", img: "/svc-5.webp" },
  { number: "06", title: "Onsite SEO", img: "/svc-6.webp" },
];

const ROW_H = 100;

function ServiceRow({ s, isLast }: { s: (typeof COL1)[0]; isLast?: boolean }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const defaultLayerRef = useRef<HTMLDivElement>(null);
  const imageLayerRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    gsap.killTweensOf([
      wrapperRef.current,
      defaultLayerRef.current,
      imageLayerRef.current,
      arrowRef.current,
      titleRef.current,
    ]);

    gsap.to(defaultLayerRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.to(wrapperRef.current, {
      borderBottomColor: "transparent",
      duration: 0.3,
    });
    gsap.to(imageLayerRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.inOut",
    });
    gsap.fromTo(
      arrowRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", delay: 0.15 },
    );
    gsap.fromTo(
      titleRef.current,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.35, ease: "power3.out", delay: 0.15 },
    );
  };

  const onLeave = () => {
    gsap.killTweensOf([
      wrapperRef.current,
      defaultLayerRef.current,
      imageLayerRef.current,
      arrowRef.current,
      titleRef.current,
    ]);

    gsap.to(arrowRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
    });
    gsap.to(titleRef.current, {
      x: -30,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
    });
    gsap.to(imageLayerRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
      delay: 0.05,
    });
    gsap.to(defaultLayerRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.inOut",
      delay: 0.05,
    });
    gsap.to(wrapperRef.current, {
      borderBottomColor: "rgb(209, 213, 219)",
      duration: 0.3,
      delay: 0.05,
    });
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`relative cursor-pointer overflow-hidden ${!isLast ? "border-b border-gray-300" : ""}`}
      style={{ height: ROW_H }}
    >
      {/* Image layer — starts hidden (opacity 0), rounded-full on hover */}
      <div
        ref={imageLayerRef}
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{ opacity: 0 }}
      >
        <Image src={s.img} alt={s.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center gap-3 px-8 ">
          <div ref={arrowRef} style={{ opacity: 0 }}>
            <ArrowUpRight size={24} className="text-white md:w-9 md:h-9" />
          </div>
          <span
            ref={titleRef}
            className="text-white font-bold"
            style={{
              opacity: 0,
              fontSize: "clamp(0.9rem, 2.2vw, 2.2rem)",
              whiteSpace: "nowrap",
            }}
          >
            {s.title}
          </span>
        </div>
      </div>

      {/* Default layer — visible at y=0 */}
      <div
        ref={defaultLayerRef}
        className="absolute inset-0 flex items-center px-1"
      >
        <h3
          className="font-bold text-black whitespace-nowrap"
          style={{ fontSize: "clamp(1rem, 2.5vw, 3rem)" }}
        >
          {s.title}
        </h3>
      </div>
    </div>
  );
}

export default function OurServices() {
  return (
    <section className="w-full bg-[#EFEEEC] py-16 px-3 md:px-6">
      {/* Title */}
      <div className="mb-6 flex items-end justify-between">
        <h2
          className="font-bold text-black leading-[0.9] flex flex-wrap items-center gap-x-3 gap-y-2"
          style={{ fontSize: "clamp(2.8rem, 5vw, 6rem)" }}
        >
          <span>Our</span>
          <div
            className="overflow-hidden rounded-2xl shrink-0 inline-block"
            style={{
              width: "clamp(4rem, 5vw, 6rem)",
              height: "clamp(4rem, 5vw, 6rem)",
            }}
          >
            <Image
              src="/services-img.webp"
              alt="Our Services"
              width={144}
              height={144}
              className="object-cover w-full h-full"
              priority
            />
          </div>
          <span>Services</span>
        </h2>
        <div className="hidden md:block">
          <Button variant="light">View all Services</Button>
        </div>
      </div>

      {/* Full-width border under title */}
      <div className="w-full border-b border-gray-300 mb-0" />

      {/* 2-col 3-row grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
        <div>
          {COL1.map((s, i) => (
            <ServiceRow key={i} s={s} isLast={i === COL1.length - 1} />
          ))}
        </div>
        <div>
          {COL2.map((s, i) => (
            <ServiceRow key={i} s={s} isLast={i === COL2.length - 1} />
          ))}
        </div>
      </div>

      {/* Button visible only on mobile, below all rows */}
      <div className="mt-8 flex justify-center md:hidden">
        <Button variant="light" className="w-full py-4">
          View all Services
        </Button>
      </div>

      {/* Scroll Marquee */}
      <ScrollMarquee items={MARQUEE_ITEMS} />
    </section>
  );
}
