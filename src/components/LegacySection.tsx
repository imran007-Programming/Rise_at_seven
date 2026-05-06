"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { CARDS } from "@/app/data/LegacyCardData";

gsap.registerPlugin(ScrollTrigger);

function MobileCarousel() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const startX = useRef(0);
  const currentRef = useRef(0);

  const goTo = (index: number) => {
    currentRef.current = index;
    setCurrent(index);
    setProgress(0);
  };

  const next = () => goTo((currentRef.current + 1) % CARDS.length);
  const prev = () =>
    goTo((currentRef.current - 1 + CARDS.length) % CARDS.length);

  useEffect(() => {
    setProgress(0);
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          next();
          return 0;
        }
        return p + 1;
      });
    }, 40);
    return () => clearInterval(id);
  }, [current]);

  return (
    <div className="w-full  py-10">
      <h2 className="font-bold text-xl text-center text-black mb-8">
        Legacy In The Making
      </h2>
      <div
        className="overflow-hidden"
        onTouchStart={(e) => {
          startX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const diff = startX.current - e.changedTouches[0].clientX;
          if (diff > 40) next();
          else if (diff < -40) prev();
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {CARDS.map((card, i) => (
            <div
              key={i}
              className="min-w-full rounded-3xl p-6 flex flex-col items-center text-center"
              style={{
                background: card.bg,
                boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
              }}
            >
              <div
                className="relative rounded-2xl overflow-hidden mb-4"
                style={{ height: "180px", width: "60%" }}
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3
                className="font-bold text-4xl mb-3"
                style={{ color: card.textColor }}
              >
                {card.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: card.textColor, opacity: 0.7 }}
              >
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Loading bar indicators — single line */}
      <div className="flex gap-2 mt-6 w-full">
        {CARDS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="flex-1 h-[3px] rounded-full bg-black/20 overflow-hidden"
          >
            <div
              className="h-full bg-black rounded-full"
              style={{
                width:
                  i === current ? `${progress}%` : i < current ? "100%" : "0%",
                transition: "none",
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function LegacySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the sticky container
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stickyRef.current,
        pinSpacing: false,
      });

      // Each card animates one by one
      cardRefs.current.forEach((card, i) => {
        if (!card) return;

        const initRotate = 3 + i * 4;

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: `top+=${i * 350} top`,
          end: `top+=${i * 350 + 350} top`,
          scrub: 1.5,
          onUpdate(self) {
            const progress = self.progress;
            const targetRotate = initRotate + -45 * progress;
            const targetY = -160 * progress;

            gsap.to(card, {
              rotation: targetRotate,
              y: `${targetY}%`,
              duration: 1,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
          onLeaveBack() {
            gsap.to(card, {
              rotation: initRotate,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Mobile carousel */}
      <div className="block md:hidden bg-[#EFEEEC] overflow-hidden">
        <MobileCarousel />
      </div>

      {/* Desktop stacked cards */}
      <section
        ref={sectionRef}
        className="hidden md:block w-full bg-[#EFEEEC] px-6 md:px-12"
        style={{ height: `${CARDS.length * 70}vh` }}
      >
        <div
          ref={stickyRef}
          className="w-full h-screen flex flex-col justify-center"
        >
          <div className="max-w-5xl mx-auto w-full">
            <h2 className="font-bold text-xl text-center text-black mb-16">
              Legacy In The Making
            </h2>

            <div
              className="relative flex justify-center"
              style={{ height: "600px" }}
            >
              {CARDS.map((card, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="absolute rounded-3xl p-8 flex flex-col items-center text-center"
                  style={{
                    background: card.bg,
                    top: `${i * 18}px`,
                    zIndex: CARDS.length - i,
                    rotate: `${3 + i * 4}deg`,
                    translate: `${(i + 1) * 18}px ${(i + 1) * 12}px`,
                    transformOrigin: "center center",
                    boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
                    width: "clamp(340px, 69%, 560px)",
                    minHeight: "540px",
                  }}
                >
                  {/* Image */}
                  <div
                    className="relative rounded-2xl overflow-hidden mb-6 mx-auto"
                    style={{
                      height: "200px",
                      width: "50%",
                      objectFit: "cover",
                    }}
                  >
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className="font-bold text-5xl mb-4"
                    style={{ color: card.textColor }}
                  >
                    {card.title}
                  </h3>

                  {/* Text */}
                  <p
                    className="leading-relaxed text-sm"
                    style={{ color: card.textColor, opacity: 0.7 }}
                  >
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
