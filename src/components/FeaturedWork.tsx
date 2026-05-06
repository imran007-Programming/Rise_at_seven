"use client";
import { useRef } from "react";
import Image from "next/image";
import { PROJECTS } from "@/app/data/Projects";
import { useFeaturedAnimation } from "@/animations/featured_animation/useFeaturedAnimation";
import { useSmoothScroll } from "@/animations/featured_work_animation/useSmoothScroll";
import { usePageScroll } from "@/animations/featured_work_animation/usePageScroll";
import { useCursorFollow } from "@/animations/featured_work_animation/useCursorFollow";
import { useSetupLayout } from "@/animations/featured_work_animation/useSetupLayout";
import {
  handleEnter,
  handleLeave,
  handleTextEnter,
  handleTextLeave,
} from "@/animations/featured_work_animation/handlers";
import CustomCursor from "@/shared/CustomCursor";
import Button from "@/shared/Button";

export default function FeaturedWork() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const rightTrackRef = useRef<HTMLDivElement>(null);
  const leftListRef = useRef<HTMLUListElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const rightViewRef = useRef<HTMLDivElement>(null);
  const rippleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftItemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const scrollY = useRef(0);
  const targetY = useRef(0);
  const rafRef = useRef<number>(0);

  useSmoothScroll(
    rightTrackRef,
    rightViewRef,
    leftListRef,
    scrollY,
    targetY,
    rafRef,
  );
  usePageScroll(outerRef, rightTrackRef, rightViewRef, targetY);
  useCursorFollow(cursorRef);
  useSetupLayout(rightTrackRef, rightViewRef, outerRef, leftListRef);

  const refs = { cursorRef, rippleRefs, labelRefs, leftItemRefs };
  const textRefs = { rippleRefs, labelRefs, leftItemRefs };

  const {
    mRippleRefs,
    mLabelRefs,
    mNameRefs,
    mContainerRef,
    mTrackRef,
    handleMobileEnter: _handleMobileEnter,
    handleMobileLeave: _handleMobileLeave,
  } = useFeaturedAnimation();

  const handleMobileEnter = (i: number, e: React.MouseEvent) =>
    _handleMobileEnter(i, e, cursorRef);
  const handleMobileLeave = (i: number, e: React.MouseEvent) =>
    _handleMobileLeave(i, e, cursorRef);

  return (
    <section className="w-full bg-[#EFEEEC]4 py-6 px-3 md:px-4">
      {/* ── MOBILE ─ */}
      <div className="block md:hidden">
        <div className="bg-[#111] rounded-3xl overflow-hidden p-4">
          <p className="text-white text-sm font-bold uppercase tracking-widest mb-4">
            Featured Work
          </p>
          <div
            ref={mContainerRef}
            className="relative overflow-hidden"
            style={{ height: "70vh" }}
          >
            <div
              ref={mTrackRef}
              className="flex flex-col gap-4 will-change-transform"
            >
              {PROJECTS.map((p, i) => (
                <div
                  key={i}
                  className="relative rounded-2xl overflow-hidden shrink-0"
                  onMouseEnter={(e) => handleMobileEnter(i, e)}
                  onMouseLeave={(e) => handleMobileLeave(i, e)}
                >
                  <div
                    ref={(el) => {
                      mRippleRefs.current[i] = el;
                    }}
                    className="absolute pointer-events-none z-10 rounded-full"
                    style={{
                      width: 80,
                      height: 80,
                      top: 0,
                      left: 0,
                      background: p.color,
                      display: "none",
                    }}
                  />
                  <Image
                    src={p.img}
                    alt={p.name}
                    width={800}
                    height={600}
                    className="object-cover w-full"
                  />
                  <div
                    ref={(el) => {
                      mLabelRefs.current[i] = el;
                    }}
                    className="absolute top-5 left-5 z-20 pointer-events-none"
                    style={{ display: "none" }}
                  >
                    <h3 className="text-black text-xl font-bold leading-tight">
                      {p.title}
                    </h3>
                  </div>
                  <div
                    ref={(el) => {
                      mNameRefs.current[i] = el;
                    }}
                    className="absolute bottom-0 left-0 right-0 px-4 py-4 z-20 pointer-events-none"
                    style={{
                      display: "none",
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.80) 0%, transparent 100%)",
                    }}
                  >
                    <span className="text-white font-bold text-xl leading-tight">
                      {p.name}
                      {p.year && (
                        <sup className="text-white/50 text-[0.6rem] font-normal ml-1">
                          ({p.year})
                        </sup>
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <Button
            variant="light"
            className="w-full px-6 py-3 font-semibold border-none text-sm"
          >
            Explore Our Work
          </Button>
        </div>
      </div>

      {/* ── DESKTOP ── */}
      <div className="hidden md:block">
        <div ref={outerRef} style={{ minHeight: "100vh" }}>
          <div
            ref={stickyRef}
            className="w-full"
            style={{ height: "100vh", paddingTop: "7vh" }}
          >
            <div className="bg-[#111] rounded-3xl overflow-hidden flex h-full p-4">
              {/* LEFT */}
              <div className="w-1/2 h-full flex flex-col px-12 py-10 overflow-hidden shrink-0 relative">
                <div
                  className="absolute top-0 left-0 right-0 z-20 pointer-events-none"
                  style={{
                    height: 320,
                    background:
                      "linear-gradient(to bottom, rgba(17,17,17,0.95) 0%, rgba(17,17,17,0.5) 70%, transparent 100%)",
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
                  style={{
                    height: 320,
                    background:
                      "linear-gradient(to top, rgba(17,17,17,0.95) 0%, rgba(17,17,17,0.5) 70%, transparent 100%)",
                  }}
                />
                <p className="text-white text-md font-bold uppercase tracking-widest mb-8 shrink-0 relative z-30">
                  Featured Work
                </p>
                <div className="overflow-hidden flex-1 w-full">
                  <ul
                    ref={leftListRef}
                    className="flex flex-col gap-5 will-change-transform"
                  >
                    {PROJECTS.map((p, i) => (
                      <li
                        key={i}
                        ref={(el) => {
                          leftItemRefs.current[i] = el;
                        }}
                        className="relative will-change-transform cursor-pointer"
                        onMouseEnter={() => handleTextEnter(i, textRefs)}
                        onMouseLeave={() => handleTextLeave(i, textRefs)}
                      >
                        <span className="text-white font-semibold text-7xl">
                          {p.name === "Leading E Sim brand globally" ? (
                            <>
                              Leading E Sim
                              <br />
                              brand globally
                            </>
                          ) : (
                            p.name
                          )}
                          {p.year && (
                            <sup className="text-white/50 text-xs font-normal tracking-wide ml-2 align-top mt-2 inline-block">
                              ({p.year})
                            </sup>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* RIGHT */}
              <div
                ref={rightViewRef}
                className="w-1/2 h-full overflow-hidden relative"
              >
                <div
                  ref={rightTrackRef}
                  className="flex flex-col gap-4 px-8 pt-10 pb-10 will-change-transform"
                >
                  {PROJECTS.map((p, i) => (
                    <div
                      key={i}
                      className="relative rounded-2xl overflow-hidden shrink-0"
                      onMouseEnter={(e) => handleEnter(i, e, refs)}
                      onMouseLeave={(e) => handleLeave(i, e, refs)}
                    >
                      <div
                        ref={(el) => {
                          rippleRefs.current[i] = el;
                        }}
                        className="absolute pointer-events-none z-10 rounded-full"
                        style={{
                          width: 80,
                          height: 80,
                          top: 0,
                          left: 0,
                          background: p.color,
                          display: "none",
                        }}
                      />
                      <Image
                        src={p.img}
                        alt={p.name}
                        width={800}
                        height={750}
                        className="object-cover block"
                      />
                      <div
                        ref={(el) => {
                          labelRefs.current[i] = el;
                        }}
                        className="absolute top-5 left-5 z-20 pointer-events-none"
                        style={{ display: "none" }}
                      >
                        <h3 className="text-black text-5xl font-bold leading-tight">
                          {p.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-center">
          <Button
            variant="light"
            className="px-6 py-3 font-semibold border-none text-sm"
          >
            Explore Our Work
          </Button>
        </div>
      </div>

      <CustomCursor ref={cursorRef} />
    </section>
  );
}
