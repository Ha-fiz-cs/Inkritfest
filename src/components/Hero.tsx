import { ChevronsDown, Instagram, MapPin } from "lucide-react";
import { festival, dateRange } from "../config/festival";
import { links } from "../data/contacts";
import { useCountdown } from "../hooks/useCountdown";
import { Dust, Explore, Brochure, external } from "./Shared";

function Countdown() {
  const { live, ended, units } = useCountdown();
  if (live)
    return (
      <p className="status" role="status">
        {ended
          ? "THANK YOU FOR BEING PART OF INKRIT 5.0"
          : "INKRIT 5.0 IS LIVE"}
      </p>
    );
  return (
    <div className="countdown" role="timer" aria-label="Live countdown">
      {["Days", "Hours", "Minutes", "Seconds"].map((unit, i) => (
        <div key={unit}>
          <strong key={units[i]}>{String(units[i]).padStart(2, "0")}</strong>
          <small>{unit}</small>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero">
      <picture className="gateway">
        <source media="(orientation:portrait)" srcSet="/images/mobile.webp" />
        <img alt="" fetchPriority="high" src="/images/gateway.webp" />
      </picture>
      <div className="mist" />
      <Dust />
      <div className="hero-core">
        <div className="institution fade-in">
          <b>{festival.institution}</b>
          <span>{festival.department}</span>
          <small>Presents</small>
        </div>
        <h1>
          <span className="wordmark">
            <img
              width="347"
              height="162"
              src={festival.logo}
              fetchPriority="high"
              alt={festival.name}
            />
            <i style={{ maskImage: "url(" + festival.logo + ")" }} />
          </span>
          <span className="doomsday">
            <span>Doomsday</span>
          </span>
        </h1>
        <div className="hero-info fade-in">
          <p className="date">{dateRange()}</p>
          <Countdown />
          <div className="actions">
            <Explore />
            <Brochure />
          </div>
        </div>
      </div>
      <div className="hero-foot fade-in">
        <a href={links.maps} {...external}>
          <MapPin /> Marampally, Kerala
        </a>
        <a href="#about" className="scroll">
          <span>Scroll</span>
          <ChevronsDown />
        </a>
        <a href={links.instagram} {...external}>
          <Instagram /> @inkritfest
        </a>
      </div>
    </section>
  );
}
