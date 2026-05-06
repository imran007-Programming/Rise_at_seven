"use client";
import { useRef, useState } from "react";
import Button from "../../shared/Button";
import { NAV_LINKS, DROPDOWN_LINKS } from "@/app/data/NavLinks";
import { useNavScroll } from "@/animations/navbar_animation/useNavScroll";
import { handleMouseEnter, handleMouseLeave } from "@/animations/navbar_animation/handlers";
import MobileMenu from "./MobileMenu";
import HamburgerIcon from "./HamburgerIcon";
import DropdownMenu from "./DropdownMenu";

export default function Navbar() {
  const navRef      = useRef<HTMLElement>(null);
  const pillRef     = useRef<HTMLSpanElement>(null);
  const ulRef       = useRef<HTMLUListElement>(null);
  const activeRef   = useRef<HTMLLIElement | null>(null);
  const lastScrollY = useRef(0);
  const closeTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [scrolled, setScrolled]             = useState(false);
  const [menuOpen, setMenuOpen]             = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [anchorRect, setAnchorRect]         = useState<DOMRect | null>(null);

  useNavScroll(navRef, lastScrollY, setScrolled);

  const onMouseEnter = (e: React.MouseEvent<HTMLLIElement>) =>
    handleMouseEnter(e, ulRef, pillRef, activeRef, scrolled);

  const onMouseLeave = () => handleMouseLeave(pillRef, activeRef, scrolled);

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => {
      setActiveDropdown(null);
      setAnchorRect(null);
    }, 120);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const onLinkEnter = (e: React.MouseEvent<HTMLLIElement>, link: string) => {
    cancelClose();
    onMouseEnter(e);
    if (DROPDOWN_LINKS.includes(link)) {
      setActiveDropdown(link);
      setAnchorRect(e.currentTarget.getBoundingClientRect());
    } else if (activeDropdown) {
      scheduleClose();
    }
  };

  const isDropdownOpen = !!activeDropdown;

  return (
    <>
      {/* Blur overlay */}
      <div
        className="fixed inset-0 z-30 pointer-events-none transition-all duration-300"
        style={{
          backdropFilter: isDropdownOpen ? "blur(8px)" : "blur(0px)",
          WebkitBackdropFilter: isDropdownOpen ? "blur(8px)" : "blur(0px)",
          background: isDropdownOpen ? "rgba(0,0,0,0.15)" : "transparent",
          opacity: isDropdownOpen ? 1 : 0,
        }}
      />

      <nav
        ref={navRef}
        className="fixed z-50 left-0 right-0 flex justify-center md:top-[44px] top-0"
        style={{
          paddingTop: scrolled ? "0" : "1.5rem",
          opacity: menuOpen ? 0 : 1,
          pointerEvents: menuOpen ? "none" : undefined,
          transition: "opacity 0.2s ease, padding-top 0.3s ease",
        }}
        onMouseLeave={() => { onMouseLeave(); scheduleClose(); }}
        onMouseEnter={cancelClose}
      >
        <div
          className="relative flex items-center justify-between px-5 py-4 md:rounded-full gap-6"
          style={{
            width: scrolled ? "95vw" : "100%",
            background: scrolled ? "rgba(255,255,255,0.45)" : "transparent",
            backdropFilter: scrolled ? "blur(16px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
            transition: "all 0.3s ease",
          }}
        >
          {/* Logo */}
          <span
            className="font-bold text-lg tracking-tight select-none px-3"
            style={{ color: scrolled ? "#000" : "#fff", transition: "color 0.3s ease" }}
          >
            Rise at Seven
          </span>

          {/* Desktop Links */}
          <ul
            ref={ulRef}
            onMouseLeave={onMouseLeave}
            className="relative hidden md:flex items-center gap-x-1"
          >
            <span
              ref={pillRef}
              className="absolute top-0 bottom-0 rounded-full pointer-events-none opacity-0"
              style={{ left: 0, width: 0, background: "#fff", transition: "background 0.3s ease" }}
            />
            {NAV_LINKS.map((link) => (
              <li
                key={link}
                onMouseEnter={(e) => onLinkEnter(e, link)}
                className="relative cursor-pointer flex items-center px-4 py-1.5"
              >
                <span
                  className="nt-top text-sm font-semibold whitespace-nowrap"
                  style={{ color: scrolled ? "#000" : "#fff", transition: "color 0.3s ease" }}
                >
                  {link}
                </span>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className="hidden md:block">
            <Button>Get In Touch</Button>
          </div>

          {/* Hamburger */}
          <div className="md:hidden">
            <HamburgerIcon
              open={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              color={scrolled ? "#000" : "#fff"}
            />
          </div>
        </div>
      </nav>

      {/* Dropdown — outside nav so fixed positioning works correctly */}
      <DropdownMenu
        activeLink={activeDropdown}
        anchorRect={anchorRect}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      />

      <MobileMenu menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
