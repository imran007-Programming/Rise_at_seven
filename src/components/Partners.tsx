"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Button from "../shared/Button";
import Image from "next/image";
import { WEBP_LOGOS } from "@/app/data/Partnersectiondata";

export default function Partners() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const totalWidth = track.scrollWidth / 2;
    const tween = gsap.to(track, {
      x: -totalWidth,
      duration: 20,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
      },
    });
    return () => {
      tween.kill();
    };
  }, []);

  const imgs = [...WEBP_LOGOS, ...WEBP_LOGOS];

  return (
    <section className="w-full py-10 sm:py-12 bg-[#EFEEEC] overflow-hidden relative px-3 md:px-3">
      {/* Right glass edge */}
      <div className="absolute right-0 top-0 h-[140px] w-8 md:w-20 backdrop-blur-md bg-[#EFEEEC]/50 z-10 pointer-events-none" />
      {/* Left glass edge — only on md+, sits after the label column */}
      <div className="hidden md:block absolute left-[200px] top-0 h-[140px] w-30!   backdrop-blur-md bg-[#EFEEEC]/50 z-10 pointer-events-none" />

      {/* Mobile: label on top, logos below. Desktop: label inline-left of logos */}

      {/* Mobile label — visible only below md */}
      <div className="block md:hidden mb-4">
        <span className="text-black font-semibold tracking-[0.15em] uppercase text-[0.65rem]">
          The Agency Behind
        </span>
      </div>

      {/* Logo row */}
      <div className="flex items-center relative">
        {/* Desktop label */}
        <div className="hidden md:block shrink-0  w-[200px]">
          <span className="text-black font-semibold tracking-[0.15em] uppercase text-xs whitespace-nowrap">
            The Agency Behind
          </span>
        </div>

        {/* Scrolling logos */}
        <div className="flex-1 overflow-hidden px-0 md:pr-[140px] relative">
          <div
            ref={trackRef}
            className="flex gap-10 sm:gap-16 items-center w-max"
          >
            {imgs.map((img, i) => (
              <img
                key={`img-${i}`}
                src={img.src}
                alt={img.alt}
                className="h-6 sm:h-8 w-auto shrink-0 object-contain brightness-[0.4]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="flex flex-col md:flex-row md:items-start mt-10 sm:mt-15 py-10 sm:py-16 w-full gap-8 md:gap-0">
        {/* Heading + buttons — top on mobile (order-1), right on desktop (md:order-2) */}
        <div className="md:order-2 md:mr-10 flex flex-col">
          <h2 className="text-4xl md:text-6xl font-bold text-black leading-4 md:leading-4 tracking-tighter">
            Driving Demand &
          </h2>
          <div className="flex items-center gap-3 sm:gap-5 mt-2">
            <h2 className="text-4xl md:text-6xl font-bold text-black leading-snug md:leading-1 tracking-tighter">
              Discovery
            </h2>
            <Image
              src="/design.webp"
              alt="Design"
              width={80}
              height={80}
              className="rounded-xl sm:rounded-2xl mt-4 object-cover w-14 h-14 sm:w-20 sm:h-20"
            />
          </div>
          {/* Paragraph — shown here on mobile only, above buttons */}
          <p className="block md:hidden font-bold text-lg leading-snug mt-6 text-black">
            A global team of search-first content marketers engineering semantic
            relevancy & category signals for both the internet and people.
          </p>
          {/* Buttons: column + full-width on mobile, row on md+ */}
          <div className="flex flex-col md:flex-row gap-3 mt-4 md:w-auto w-full">
            <Button
              className="w-full md:w-auto px-5 py-4 font-semibold border-none text-sm"
              variant="light"
            >
              Our Story
            </Button>
            <Button
              className="w-full md:w-auto px-5 py-3 font-semibold border-none text-sm"
              variant="tranparent"
            >
              Our Services
            </Button>
          </div>
        </div>

        {/* Paragraph — bottom on mobile hidden, left on desktop (md:order-1) */}
        <div className="flex-1 md:order-1 hidden md:flex items-start">
          <p className="font-bold text-lg sm:text-xl md:text-2xl leading-snug text-black">
            A global team of search-first content marketers{" "}
            <br className="hidden md:block" />
            engineering semantic relevancy & category{" "}
            <br className="hidden md:block" />
            signals for both the internet and people.
          </p>
        </div>
      </div>
    </section>
  );
}
