import { ArrowUpRight, MapPin } from "lucide-react";
import { festival, dateRange, money } from "../config/festival";
import { links } from "../data/contacts";
import { events } from "../data/events";
import { Dust, external } from "./Shared";

export function Overview() {
  return (
    <>
      <section id="about" className="wrap overview section">
        <div className="reveal">
          <h2>About Inkrit</h2>
          <p>
            INKRIT 5.0 is the fifth edition of the intercollegiate technology
            festival organised by the Department of Computer Applications, MES
            College Marampally (Autonomous).
          </p>
          <p>
            Over four editions, INKRIT has brought together students from
            different colleges to explore technology, showcase their creativity
            and compete in challenges that demand innovation, teamwork and
            problem-solving.
          </p>
          <p>
            This February, INKRIT returns with DOOMSDAY, a two-day experience
            featuring hackathons, technical challenges, strategic competitions
            and exciting non-technical events.
          </p>
          <dl className="stats">
            {[
              ["Editions", "05"],
              ["Days", "02"],
              ["Events", String(events.length).padStart(2, "0")],
              ["Prize Pool", "₹" + festival.promotionalPrize / 1000 + "K"],
            ].map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="scene">
          <img
            src="/images/about.webp"
            alt="A lone figure faces the citadel beneath a green eclipse"
            loading="lazy"
          />
        </div>
      </section>
      <section id="venue" className="venue wrap reveal">
        <div>
          <h2>
            <MapPin /> The Venue
          </h2>
          <p className="eyebrow">{dateRange()}</p>
        </div>
        <address>
          <strong>{festival.institution}</strong>
          <br />
          {festival.venue} · Marampally, Aluva
          <br />
          Ernakulam, Kerala, India
        </address>
        <a className="btn outline-btn" href={links.directions} {...external}>
          Get Directions <ArrowUpRight size={17} />
        </a>
      </section>
      <section className="prize section">
        <Dust />
        <h2>Total Prize Pool</h2>
        <div className="amount">{money(festival.promotionalPrize)}</div>
      </section>
    </>
  );
}
