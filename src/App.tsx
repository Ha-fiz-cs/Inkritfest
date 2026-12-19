import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Overview } from "./components/Overview";
import { Events } from "./components/Events";
import { Schedule, Gallery, Sponsors, FAQ } from "./components/Community";
import { Contact, Footer } from "./components/Contact";
import { useIntro } from "./hooks/useIntro";

export default function App() {
  const intro = useIntro();
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      cleanup?.();
      if (!media.matches)
        void import("./motion")
          .then(({ motion }) => {
            if (!cancelled && !media.matches) cleanup = motion();
          })
          .catch(() => {
            /* Static content is the default. */
          });
    };
    const visibility = () =>
      document.body.classList.toggle("paused", document.hidden);
    document.addEventListener("visibilitychange", visibility);
    media.addEventListener("change", updateMotion);
    updateMotion();
    return () => {
      cancelled = true;
      cleanup?.();
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return (
    <div className={intro.playing ? "intro" : ""}>
      <a className="skip" href="#events">
        Skip to events
      </a>
      <Navbar {...intro} />
      <main>
        <Hero />
        <Overview />
        <Events />
        <Schedule />
        <Gallery />
        <Sponsors />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
