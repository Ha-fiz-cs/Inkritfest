import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { festival, money } from "./config/festival";

export function motion() {
  gsap.registerPlugin(ScrollTrigger);
  const amount = document.querySelector<HTMLElement>(".amount")!;
  const context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      gsap.from(el, {
        y: 26,
        opacity: 0.15,
        duration: 0.63,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: el, start: "top 97%", once: true },
      });
    });
    gsap.from(".stats dd", {
      y: 14,
      opacity: 0,
      duration: 0.5,
      stagger: 0.09,
      scrollTrigger: { trigger: ".stats", start: "top 92%", once: true },
    });
    gsap.fromTo(
      ".scene img",
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: ".scene",
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        },
      },
    );
    const counter = { value: 0 };
    gsap.to(counter, {
      value: festival.promotionalPrize,
      duration: 1.35,
      ease: "power3.out",
      scrollTrigger: { trigger: amount, start: "top 92%", once: true },
      onUpdate() {
        amount.textContent = money(Math.round(counter.value));
      },
      onComplete() {
        amount.classList.add("shine");
      },
    });
  });
  const pause = () =>
    document.hidden
      ? gsap.globalTimeline.pause()
      : gsap.globalTimeline.resume();
  document.addEventListener("visibilitychange", pause);
  return () => {
    document.removeEventListener("visibilitychange", pause);
    gsap.globalTimeline.resume();
    context.revert();
    amount.textContent = money(festival.promotionalPrize);
  };
}
