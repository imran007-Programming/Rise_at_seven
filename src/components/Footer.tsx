"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const COL2 = ["Services", "Work", "About", "Culture", "Meet the Risers"];
const COL3 = ["Testimonials", "Blog", "Webinars", "Careers"];
const COL4 = ["Sheffield", "Manchester", "London", "New York", "Contact"];

const SOCIALS = [
  {
    label: "Facebook",
    svg: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: "X",
    svg: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L2.25 2.25h6.988l4.26 5.632 4.746-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "LinkedIn",
    svg: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "YouTube",
    svg: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon
          points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
          fill="white"
        />
      </>
    ),
  },
  {
    label: "TikTok",
    svg: (
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    ),
  },
  {
    label: "Instagram",
    svg: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" fill="white" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
      </>
    ),
  },
];

function NavCol({ items }: { items: string[] }) {
  return (
    <div className="border-l border-white/20 pl-4" data-fade>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="overflow-hidden">
            <a
              href="#"
              className="text-white/70 text-base md:text-2xl flex items-center gap-1 group relative"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">
                {item}
              </span>
              <span className="absolute left-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-[#B2F6E3]">
                {item}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [hoverArrow, setHoverArrow] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-fade]",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#EFEEEC] px-3 md:px-6 pb-6 pt-4"
    >
      <div className="bg-black rounded-3xl text-white px-5 md:px-10 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-10">
          {/* Col 1 — Newsletter + Socials */}
          <div className="flex flex-col gap-4 col-span-2" data-fade>
            <p className="text-white font-semibold text-base md:text-lg leading-snug">
              Stay updated with Rise news
            </p>

            <div className="flex items-center bg-white/10 rounded-full px-4 py-3 md:py-4 gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-transparent flex-1 text-base md:text-xl text-white placeholder:text-white/40 outline-none"
              />
              <button
                onMouseEnter={() => setHoverArrow(true)}
                onMouseLeave={() => setHoverArrow(false)}
                className="rounded-full p-3 md:p-5 transition-colors duration-300 flex items-center justify-center"
                style={{ backgroundColor: hoverArrow ? "#ffffff" : "#B2F6E3" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300"
                  style={{
                    transform: hoverArrow ? "rotate(90deg)" : "rotate(0deg)",
                  }}
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {SOCIALS.map(({ svg, label }) => (
                <a
                  key={label}
                  href="#"
                  title={label}
                  className="bg-white text-black flex items-center gap-2 px-2 py-1"
                  style={{ borderRadius: "9999px" }}
                  onMouseEnter={(e) =>
                    gsap.to(e.currentTarget, {
                      borderRadius: "5px",
                      duration: 0.1,
                      ease: "power3.out",
                    })
                  }
                  onMouseLeave={(e) =>
                    gsap.to(e.currentTarget, {
                      borderRadius: "9999px",
                      duration: 0.3,
                      ease: "power3.out",
                    })
                  }
                >
                  <svg
                    width={13}
                    height={13}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="none"
                  >
                    {svg}
                  </svg>
                  <ArrowUpRight size={11} strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>

          <NavCol items={COL2} />
          <NavCol items={COL3} />
          <NavCol items={COL4} />
        </div>

        <h2
          className="text-[12vw] md:text-[14vw] font-bold text-center text-white mt-8 md:mt-12 whitespace-nowrap"
          data-fade
        >
          Rise at Seven
        </h2>

        {/* Bottom bar */}
        <div
          className="mt-4 pt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
          data-fade
        >
          <div className="flex gap-3 flex-wrap items-center">
            {[
              "© 2025 Rise at Seven Ltd. All rights reserved",
              "Company Number 11955187",
              "VAT Registered GB 322402945",
            ].map((t, i) => (
              <p key={t} className="text-white text-xs flex items-center gap-2">
                {i > 0 && (
                  <span className="w-1 h-1 rounded-full bg-white inline-block" />
                )}
                {t}
              </p>
            ))}
            {["Privacy Policy", "Terms & conditions"].map((l, i) => (
              <a
                key={i}
                href="#"
                className="text-white text-xs relative group flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-white inline-block" />
                {l}
                <span className="absolute left-3 bottom-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-[calc(100%-0.75rem)]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
