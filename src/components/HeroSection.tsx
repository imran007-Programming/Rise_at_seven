"use client";
import Image from "next/image";
import { useState } from "react";
import { SVG1, SVG2 } from "@/svg_icons/Hero_icons/Heroicons";
import { useHeroAnimation } from "@/animations/hero_animation/heroAnimation";
import { AWARD_IMAGES } from "@/app/data/AwardImages";

const IMAGES = ["/img1.webp", "/img2.webp", "/img3.webp"];

export default function HeroSection() {
  const [img] = useState(
    () => IMAGES[Math.floor(Math.random() * IMAGES.length)],
  );

  const {
    overlayRef,
    badgeRef,
    awardsRef,
    titleRef,
    subtextRef,
    centerImgRef,
    bottomLeftRef,
    bottomRightRef,
  } = useHeroAnimation();

  return (
    <section className="relative min-h-screen rounded-3xl overflow-hidden flex items-center justify-center">
      <Image
        src={img}
        alt="Hero background"
        fill
        className="object-cover"
        priority
      />

      {/* Glassmorphism backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[10px]" />

      {/* Overlay — morphing curved swipe */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none z-20"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            className="morph-path"
            fill="#B2F6E3"
            d="M 0 900 V 900 Q 720 900 1440 900 V 900 z"
          />
        </svg>
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-4 sm:px-6 flex flex-col items-center gap-3 sm:gap-4 w-full max-w-6xl mx-auto">
        {/* Badge */}
        <span
          ref={badgeRef}
          className="text-xs sm:text-sm leading-4 capitalize font-semibold text-white"
          style={{ willChange: "transform, opacity" }}
        >
          #1 Most recommended <br /> content marketing agency
        </span>

        {/* Awards row */}
        <div
          ref={awardsRef}
          className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center max-w-xs sm:max-w-none"
          style={{ willChange: "transform, opacity" }}
        >
          <SVG1 />
          {AWARD_IMAGES.map((award, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={award.alt}
              src={award.src}
              alt={award.alt}
              className={`h-4 sm:h-5 object-contain ${i >= 3 ? "hidden sm:block" : ""}`}
            />
          ))}
          <SVG2 />
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-bold tracking-tight leading-[0.92] text-white w-full"
          style={{ fontSize: "clamp(3.8rem, 15vw, 8rem)" }}
        >
          {/* Line 1 — We Create */}
          <span className="title-line block" style={{ paddingBlock: "0.12em" }}>
            <span
              className="title-inner block"
              style={{ willChange: "transform, opacity" }}
            >
              We Create
            </span>
          </span>

          {/* Line 2 — Category · image · Leaders */}
          <span
            className="title-line flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4"
            style={{ paddingBlock: "0.12em" }}
          >
            <span
              className="title-inner flex items-center justify-center gap-2 sm:gap-4"
              style={{ willChange: "transform, opacity" }}
            >
              <span>Category</span>

              {/* Center image */}
              <div
                ref={centerImgRef}
                className="overflow-hidden rounded-xl sm:rounded-2xl flex-shrink-0"
                style={{
                  width: 0,
                  height: "clamp(3.8rem, 15vw, 8rem)",
                  opacity: 0,
                  willChange: "width, opacity",
                }}
              >
                <Image
                  src={img}
                  alt="accent"
                  width={152}
                  height={152}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>

              <span className="hidden sm:inline">Leaders</span>
            </span>

            {/* Leaders — mobile only */}
            <span
              className="title-inner sm:hidden block"
              style={{ willChange: "transform, opacity" }}
            >
              Leaders
            </span>
          </span>
        </h1>

        {/* Subtext */}
        <p
          ref={subtextRef}
          className="text-white/90 text-lg sm:text-2xl md:text-3xl font-medium tracking-tighter mt-1! sm:mt-2!"
          style={{ willChange: "transform, opacity" }}
        >
          on every searchable platform.
        </p>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
          {/* Left — hidden on mobile */}
          <p
            ref={bottomLeftRef}
            className="hidden sm:block text-white text-md sm:text-sm font-medium leading-relaxed"
            style={{ willChange: "transform, opacity" }}
          >
            Organic media planners creating, distributing & optimising{" "}
            <span className="hidden sm:inline">
              <br />
            </span>
            search-first content for SEO, Social, PR, Ai and LLM search
          </p>

          {/* Right */}
          <p
            ref={bottomRightRef}
            className="text-white text-xs sm:text-sm font-medium text-center sm:text-right sm:max-w-xs leading-relaxed"
            style={{ willChange: "transform, opacity" }}
          >
            4 Global Offices serving <br className="block sm:hidden" />
            UK, USA (New York) & EU.
          </p>
        </div>
      </div>
    </section>
  );
}
