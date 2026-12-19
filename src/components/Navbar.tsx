import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Menu, Volume2, VolumeX, X } from "lucide-react";
import { gallery } from "../data/gallery";
import { Brand } from "./Shared";
import type { useIntro } from "../hooks/useIntro";

const navigation = [
  "Home",
  "About",
  "Events",
  "Schedule",
  ...(gallery.length ? ["Gallery"] : []),
  "Contact",
];
export function Navbar({ sound, toggle }: ReturnType<typeof useIntro>) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [back, setBack] = useState(false);
  const [active, setActive] = useState("Home");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = navigation.map((name) =>
      document.getElementById(name.toLowerCase())!,
    );
    const onScroll = () => {
      setScrolled(scrollY > 32);
      setBack(scrollY > sections[0].offsetHeight * 0.95);
      const index = sections.filter(
        (el) => el.getBoundingClientRect().top <= innerHeight * 0.35,
      ).length;
      const current = Math.max(0, index - 1);
      const betweenSections =
        sections[current].getBoundingClientRect().bottom < innerHeight * 0.35;
      setActive(
        betweenSections && navigation[current] !== "About"
          ? ""
          : navigation[current],
      );
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const resize = () => {
      if (innerWidth >= 900) setOpen(false);
      onScroll();
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", resize);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", resize);
      removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <>
      <header
        className={scrolled || open ? "dim" : ""}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <div className="nav-inner">
          <Brand />
          <div className="nav-actions flex items-center">
            <button
              className="sound icon"
              onClick={toggle}
              aria-pressed={sound}
              aria-label="Intro sound"
              title={sound ? "Mute intro" : "Enable intro sound"}
            >
              {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
            <a href="#events" className="btn register">
              Register Now <ArrowUpRight size={17} />
            </a>
            <button
              ref={trigger}
              className="burger icon"
              onClick={() => setOpen(!open)}
              aria-controls="links"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
          <nav aria-label="Main" id="links" className={open ? "expanded" : ""}>
            {navigation.map((name) => (
              <a
                key={name}
                href={"#" + name.toLowerCase()}
                aria-current={active === name ? "location" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      {back && (
        <a href="#home" className="back icon" aria-label="Back to top">
          <ArrowUp size={20} />
        </a>
      )}
    </>
  );
}
