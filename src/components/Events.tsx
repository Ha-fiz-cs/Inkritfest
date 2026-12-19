import { useRef, useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Download, Plus, X } from "lucide-react";
import { events, categories, type FestivalEvent } from "../data/events";
import { festival, money } from "../config/festival";
import { external } from "./Shared";

export function Overlay({
  label,
  close,
  children,
  extra = "",
  category,
}: {
  label: string;
  close: () => void;
  children: ReactNode;
  extra?: string;
  category?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const prev = document.activeElement as HTMLElement | null;
    dialog.showModal();
    const initial = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = initial;
      dialog.close();
      prev?.focus({ preventScroll: true });
    };
  }, []);
  function dismiss() {
    const dialog = ref.current!;
    if (dialog.classList.contains("closing")) return;
    dialog.classList.add("closing");
    const animation = dialog.getAnimations()[0];
    if (animation) void animation.finished.then(close, close);
    else close();
  }
  return (
    <dialog
      className={extra}
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const focusable = ref.current!.querySelectorAll<HTMLElement>(
          "button:not(:disabled),a[href]",
        );
        const first = focusable[0],
          last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
    >
      <div className="dialog-body">
        <div className={category ? "event-bar" : "contents"}>
          {category && <span className="eyebrow">{category}</span>}
          <button className="icon close" onClick={dismiss} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

type Props = { item: FestivalEvent; ended: boolean };
function Registration({ item, ended }: Props) {
  const closed = ended && !festival.allowLateRegistration;
  const url = item.registrationUrl.trim();
  if (!closed && /^https?:\/\//i.test(url))
    return (
      <a href={url} {...external} className="btn solid">
        Register Now <ArrowUpRight size={17} />
      </a>
    );
  return (
    <button className="pending" disabled>
      {closed ? "Registration Closed" : "Registration Opening Soon"}
    </button>
  );
}
function Fees({ item }: { item: FestivalEvent }) {
  return (
    <dl className="fees flex">
      <div>
        <dt>Prize Pool</dt>
        <dd>{money(item.prizePool)}</dd>
      </div>
      <div>
        <dt>Registration Fee</dt>
        <dd>{money(item.registrationFee)}</dd>
      </div>
    </dl>
  );
}
function EventModal({ item, ended, close }: Props & { close: () => void }) {
  const facts = [
    ["Team size", item.teamSize],
    ["Event date", item.date],
    ["Time", item.time],
    ["Venue", item.venue],
  ];
  const lists: [string, string[]][] = [
    ["Prize distribution", item.prizeDistribution],
    ["Event coordinators", item.coordinators],
  ];
  return (
    <Overlay
      label={item.name + " details"}
      close={close}
      extra="event-modal"
      category={categories[item.category]}
    >
      <img src={item.image} alt="" className="poster" />
      <div className="modal-text">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <Fees item={item} />
        <a
          className="guide-link"
          href={`${festival.guidelineDirectory}/${item.id}.pdf`}
          download={`INKRIT-5.0-${item.id}-guidelines.pdf`}
        >
          <Download size={18} /> Download guidelines <span>PDF</span>
        </a>
        {facts.map(
          ([name, value]) =>
            value && (
              <p key={name}>
                <strong>{name}</strong> · {value}
              </p>
            ),
        )}
        {lists.map(
          ([name, lines]) =>
            lines.length > 0 && (
              <div className="event-facts" key={name}>
                <h4>{name}</h4>
                <ul>
                  {lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ),
        )}
        <div className="guidelines">
          <h4>Rules and regulations</h4>
          {item.rules.map(({ title, points }) => (
            <div key={title}>
              <h5>{title}</h5>
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h5>Before you compete</h5>
            <ul>
              <li>
                Register early. Some events have limited places. Confirm your
                reporting time and room with the student coordinators.
              </li>
              <li>
                Use your own work and follow the rules for devices and outside
                assistance. Raise disputes with the event lead before leaving
                the venue.
              </li>
            </ul>
          </div>
        </div>
        <Registration item={item} ended={ended} />
      </div>
    </Overlay>
  );
}

export function Events() {
  const [selected, select] = useState<FestivalEvent | null>(null);
  const [ended, setEnded] = useState(
    () => Date.now() > Date.parse(festival.end),
  );
  useEffect(() => {
    let timer: number;
    const check = () => {
      clearTimeout(timer);
      const ms = Date.parse(festival.end) + 1 - Date.now();
      setEnded(ms <= 0);
      if (ms > 0) timer = window.setTimeout(check, Math.min(ms, 86400000));
    };
    check();
    document.addEventListener("visibilitychange", check);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  return (
    <section className="wrap section" id="events">
      <h2 className="reveal">The Events</h2>
      {Object.entries(categories).map(([category, title]) => (
        <div key={category} className={category}>
          <h3 className="group-title">{title}</h3>
          <div className="event-grid">
            {events
              .filter((event) => event.category === category)
              .map((item) => (
                <article key={item.id} id={item.id} className="event reveal">
                  <img
                    loading="lazy"
                    decoding="async"
                    className="poster"
                    src={item.image}
                    alt=""
                  />
                  <div className="event-text">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <Fees item={item} />
                    <div className="event-actions">
                      <button className="details" onClick={() => select(item)}>
                        View Details <Plus size={17} />
                      </button>
                      <Registration item={item} ended={ended} />
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      ))}
      {selected && (
        <EventModal item={selected} ended={ended} close={() => select(null)} />
      )}
    </section>
  );
}
