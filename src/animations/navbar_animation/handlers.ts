import React, { MutableRefObject } from "react";
import gsap from "gsap";

export function handleMouseEnter(
  e: React.MouseEvent<HTMLLIElement>,
  ulRef: MutableRefObject<HTMLUListElement | null>,
  pillRef: MutableRefObject<HTMLSpanElement | null>,
  activeRef: MutableRefObject<HTMLLIElement | null>,
  scrolled: boolean
) {
  const li = e.currentTarget;
  const ul = ulRef.current;
  const pill = pillRef.current;
  if (!pill || !ul) return;

  const liRect = li.getBoundingClientRect();
  const ulRect = ul.getBoundingClientRect();
  const left = liRect.left - ulRect.left;
  const width = liRect.width;

  if (!activeRef.current) {
    gsap.set(pill, { left, width, opacity: 1 });
  } else {
    gsap.to(pill, { left, width, duration: 0.35, ease: "power3.out", opacity: 1 });
  }

  if (activeRef.current && activeRef.current !== li) {
    activeRef.current.querySelector<HTMLElement>(".nt-top")!.style.color =
      scrolled ? "#000" : "#fff";
  }

  li.querySelector<HTMLElement>(".nt-top")!.style.color = "#000";
  activeRef.current = li;
}

export function handleMouseLeave(
  pillRef: MutableRefObject<HTMLSpanElement | null>,
  activeRef: MutableRefObject<HTMLLIElement | null>,
  scrolled: boolean
) {
  const pill = pillRef.current;
  if (!pill) return;

  gsap.to(pill, { opacity: 0, duration: 0.25, ease: "power2.in" });

  if (activeRef.current) {
    activeRef.current.querySelector<HTMLElement>(".nt-top")!.style.color =
      scrolled ? "#000" : "#fff";
    activeRef.current = null;
  }
}
