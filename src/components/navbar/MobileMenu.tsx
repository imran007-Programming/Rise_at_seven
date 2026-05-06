"use client";
import { useState } from "react";
import Button from "../../shared/Button";
import { NAV_LINKS, DROPDOWN_LINKS, DROPDOWN_ITEMS } from "@/app/data/NavLinks";
import HamburgerIcon from "./HamburgerIcon";
import { ChevronDown } from "lucide-react";

type Props = {
  menuOpen: boolean;
  onClose: () => void;
};

export default function MobileMenu({ menuOpen, onClose }: Props) {
  const [openLink, setOpenLink] = useState<string | null>(null);

  const toggle = (link: string) =>
    setOpenLink((prev) => (prev === link ? null : link));

  return (
    <div
      className="fixed z-40 flex flex-col items-start justify-between md:hidden"
      style={{
        top: "8px",
        left: "8px",
        right: "8px",
        bottom: "100px",
        borderRadius: "24px",
        background: "rgba(10,10,10,0.75)",
        backdropFilter: menuOpen ? "blur(28px) saturate(180%)" : "blur(0px)",
        WebkitBackdropFilter: menuOpen ? "blur(28px) saturate(180%)" : "blur(0px)",
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? "auto" : "none",
        transition: "opacity 0.35s ease, backdrop-filter 0.35s ease",
        overflowY: "auto",
      }}
    >
      {/* Logo + Close */}
      <div className="flex items-center justify-between w-full px-6 pt-6">
        <span className="font-bold text-lg tracking-tight text-white select-none">
          Rise at Seven
        </span>
        <HamburgerIcon open={menuOpen} onClick={onClose} color="#fff" />
      </div>

      <ul className="flex flex-col items-start gap-2 w-full px-6 pt-6 flex-1">
        {NAV_LINKS.map((link) => {
          const hasDropdown = DROPDOWN_LINKS.includes(link);
          const isOpen = openLink === link;
          const label = link.replace("+", "");

          return (
            <li key={link} className="w-full">
              <div className="flex items-center justify-between w-full">
                <a
                  href="#"
                  onClick={hasDropdown ? (e) => { e.preventDefault(); toggle(link); } : onClose}
                  className="text-4xl font-bold tracking-tight text-white"
                  style={{
                    transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                    opacity: menuOpen ? 1 : 0,
                    transition: "transform 0.4s ease, opacity 0.4s ease",
                    display: "block",
                  }}
                >
                  {label}
                </a>

                {hasDropdown && (
                  <button
                    onClick={() => toggle(link)}
                    className="flex items-center justify-center rounded-full border border-white/60 p-1.5 shrink-0"
                    style={{
                      opacity: menuOpen ? 1 : 0,
                      transition: "transform 0.3s ease, opacity 0.4s ease",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronDown size={18} color="#fff" />
                  </button>
                )}
              </div>

              {/* Sublinks */}
              {hasDropdown && (
                <ul
                  className="flex flex-col gap-2 pl-2 overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: isOpen ? `${(DROPDOWN_ITEMS[link]?.length ?? 0) * 48}px` : "0px",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  {DROPDOWN_ITEMS[link]?.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        onClick={onClose}
                        className="text-xl font-medium text-white/60 block py-1"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <div
        className="mb-8 w-full flex justify-center px-6"
        style={{
          transform: menuOpen ? "translateY(0)" : "translateY(20px)",
          opacity: menuOpen ? 1 : 0,
          transition: "transform 0.4s ease 0.1s, opacity 0.4s ease 0.1s",
        }}
      >
        <Button variant="light" onClick={onClose} className="w-full py-4! justify-center">
          Get In Touch
        </Button>
      </div>
    </div>
  );
}
