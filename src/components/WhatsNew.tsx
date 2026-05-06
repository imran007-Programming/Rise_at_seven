"use client";
import Image from "next/image";
import { Clock } from "lucide-react";
import Button from "@/shared/Button";
import CustomCursor from "@/shared/CustomCursor";
import { POSTS } from "@/app/data/PostSection";
import { usePostCardAnimation } from "@/animations/whats_new_animation/usePostCardAnimation";
import { useMobileCarousel } from "@/animations/whats_new_animation/useMobileCarousel";
import { useCursorMove } from "@/animations/whats_new_animation/useCursorMove";

function PostCard({
  post,
  cursorRef,
}: {
  post: (typeof POSTS)[0];
  cursorRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { rippleRef, onEnter, onLeave } = usePostCardAnimation(cursorRef);

  return (
    <div className="flex flex-col gap-4">
      <div
        className="relative rounded-2xl overflow-hidden cursor-none"
        style={{ height: "320px" }}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <Image src={post.img} alt={post.title} fill className="object-cover" />

        {/* Ripple */}
        <div
          ref={rippleRef}
          className="absolute pointer-events-none z-10 rounded-full"
          style={{
            width: 80,
            height: 80,
            top: 0,
            left: 0,
            display: "none",
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        />
        <div
          className="absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-medium text-white"
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          {post.topBadge}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span
          className="px-3 py-1 rounded-full text-xs font-medium text-black"
          style={{ background: "rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.1)" }}
        >
          {post.author}
        </span>
        <span
          className="px-3 py-1 rounded-full text-xs font-medium text-black flex items-center gap-1"
          style={{ background: "rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.1)" }}
        >
          <Clock size={11} />
          {post.readTime}
        </span>
      </div>

      <h3 className="text-2xl md:text-3xl font-bold text-black" style={{ lineHeight: "0.95" }}>
        {post.title}
      </h3>
    </div>
  );
}

function MobilePostCarousel({
  cursorRef,
}: {
  cursorRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { current, progress, goTo, onTouchStart, onTouchEnd } = useMobileCarousel();

  return (
    <div className="overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {POSTS.map((post, i) => (
          <div key={i} className="min-w-full">
            <PostCard post={post} cursorRef={cursorRef} />
          </div>
        ))}
      </div>

      {/* Progress bar indicators */}
      <div className="flex gap-2 mt-6 w-full">
        {POSTS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="flex-1 h-[3px] rounded-full bg-black/20 overflow-hidden"
          >
            <div
              className="h-full bg-black rounded-full"
              style={{
                width: i === current ? `${progress}%` : i < current ? "100%" : "0%",
                transition: "none",
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function WhatsNew() {
  const { cursorRef, onMouseMove } = useCursorMove();

  return (
    <section className="w-full bg-[#EFEEEC] py-16 px-3 md:px-6" onMouseMove={onMouseMove}>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <h2
          className="font-bold text-black leading-[0.9] flex flex-wrap items-center gap-x-4 gap-y-2"
          style={{ fontSize: "clamp(2.8rem, 6vw, 7rem)" }}
        >
          <span>What&apos;s</span>
          <div
            className="overflow-hidden rounded-2xl shrink-0 inline-block"
            style={{ width: "clamp(4rem, 6vw, 7rem)", height: "clamp(4rem, 6vw, 7rem)" }}
          >
            <Image src="/wn-3.webp" alt="Whats New" width={112} height={112} className="object-cover w-full h-full" priority />
          </div>
          <span>New</span>
        </h2>
        <div className="hidden md:block">
          <Button variant="light">Explore More Thoughts</Button>
        </div>
      </div>

      <div className="hidden md:grid grid-cols-3 gap-6">
        {POSTS.map((post, i) => (
          <PostCard key={i} post={post} cursorRef={cursorRef} />
        ))}
      </div>

      <div className="block md:hidden">
        <MobilePostCarousel cursorRef={cursorRef} />
      </div>

      <div className="mt-8 md:hidden">
        <Button variant="dark" className="w-full py-4">Explore More Thoughts</Button>
      </div>

      <CustomCursor ref={cursorRef} />
    </section>
  );
}
