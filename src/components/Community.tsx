import { useState, useRef, useEffect } from "react";
import {
  CalendarDays,
  ArrowDownRight,
  Download,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { festival } from "../config/festival";
import { schedule } from "../data/schedule";
import { gallery } from "../data/gallery";
import { sponsors, tiers } from "../data/sponsors";
import { faq } from "../data/faq";
import { external } from "./Shared";
import { Overlay } from "./Events";

export function Schedule() {
  const [active, switchTo] = useState(0);
  const current = schedule[active];
  return (
    <section className="section wrap split reveal" id="schedule">
      <h2>Event Schedule</h2>
      <div>
        <div role="tablist" aria-label="Festival day" className="flex">
          {schedule.map(({ date }, i) => (
            <button
              role="tab"
              aria-selected={active === i}
              key={date}
              id={"day" + i}
              aria-controls="timeline"
              tabIndex={active === i ? 0 : -1}
              onClick={() => switchTo(i)}
              onKeyDown={(e) => {
                if (
                  ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home" ? 0 : e.key === "End" ? 1 : 1 - active;
                  switchTo(next);
                  document.getElementById("day" + next)?.focus();
                }
              }}
            >
              Day 0{i + 1}
              <small>{date}</small>
            </button>
          ))}
        </div>
        <div
          key={active}
          role="tabpanel"
          tabIndex={0}
          id="timeline"
          aria-labelledby={"day" + active}
        >
          {current.slots.length ? (
            <ol>
              {current.slots.map((slot, i) => (
                <li key={i}>
                  <span className="eyebrow">
                    {slot.start} — {slot.end} IST
                  </span>
                  <h3>{slot.name}</h3>
                  <strong>{slot.venue}</strong>
                  <p>{slot.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="placeholder">
              <CalendarDays />
              The official schedule will be announced soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef(0);
  const move = (by: number) =>
    setIndex((i) =>
      i === null ? null : (i + by + gallery.length) % gallery.length,
    );
  useEffect(() => {
    if (index === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index]);
  if (!gallery.length) return null;
  return (
    <section id="gallery" className="wrap section">
      <h2>Glimpses of Inkrit</h2>
      <div className="photos">
        {gallery.map((photo, i) => (
          <button key={photo.src} onClick={() => setIndex(i)}>
            <img {...photo} loading="lazy" />
          </button>
        ))}
      </div>
      {index !== null && (
        <Overlay
          close={() => setIndex(null)}
          label="Festival photographs"
          extra="lightbox"
        >
          <img
            key={index}
            {...gallery[index]}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const delta = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
            }}
          />
          <div className="flex justify-center items-center gap-5">
            <button
              aria-label="Previous photograph"
              className="icon"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <span aria-live="polite">
              {index + 1} / {gallery.length}
            </span>
            <button
              aria-label="Next photograph"
              className="icon"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </Overlay>
      )}
    </section>
  );
}

export function Sponsors() {
  return (
    <section id="sponsors" className="section wrap reveal text-center">
      <h2>Our Sponsors</h2>
      {[...tiers, "Previous Sponsors"].map((category, i) => {
        const rows = sponsors.filter((s) =>
          category === "Previous Sponsors"
            ? s.status === "previous"
            : s.status === "current" && s.category === category,
        );
        return (
          rows.length > 0 && (
            <div className="tier" key={category}>
              <h3>{category}</h3>
              <div className="flex flex-wrap justify-center gap-6">
                {rows.map((s) => {
                  const logo = (
                    <img
                      loading="lazy"
                      style={{ width: 260 - i * 25 }}
                      src={s.logo}
                      alt={s.name}
                    />
                  );
                  return s.website ? (
                    <a key={s.name} {...external} href={s.website}>
                      {logo}
                    </a>
                  ) : (
                    <div key={s.name}>{logo}</div>
                  );
                })}
              </div>
            </div>
          )
        );
      })}
      <div className="actions">
        <a className="btn outline-btn" href="#students">
          Become a Sponsor <ArrowDownRight size={18} />
        </a>
        {festival.proposal && (
          <a className="btn outline-btn" download href={festival.proposal}>
            Sponsorship Proposal <Download size={18} />
          </a>
        )}
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="section wrap split reveal">
      <h2>Frequently Asked Questions</h2>
      <div>
        {faq.map(([q, a]) => (
          <details key={q} name="questions">
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
