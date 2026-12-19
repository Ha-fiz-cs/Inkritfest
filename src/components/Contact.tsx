import { ArrowUp, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { faculty, students, links } from "../data/contacts";
import { dateRange, festival, year } from "../config/festival";
import { Explore, external, Brand, Brochure } from "./Shared";

export function Contact() {
  return (
    <>
      <section className="welcome section">
        <div className="wrap reveal">
          <h2>
            The countdown <br />
            has begun.
          </h2>
          <p>
            We welcome students from across colleges to join us for two days of
            technology, creativity and competition at INKRIT 5.0.
          </p>
          <p className="eyebrow">
            {dateRange("&")}
            <br />
            {festival.institution}
          </p>
          <Explore />
        </div>
      </section>
      <section className="section wrap" id="contact">
        <h2>Contact</h2>
        <div className="contacts">
          <div id="faculty">
            <h3>Faculty Coordinators</h3>
            {faculty.map((person) => (
              <div className="person" key={person.name}>
                <div>
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </div>
                <span>{person.phone}</span>
              </div>
            ))}
          </div>
          <div id="students">
            <h3>Student Coordinators</h3>
            {students.map((person) => {
              const number = person.phone.replace(/\D/g, "");
              return (
                <div className="person" key={person.name}>
                  <div>
                    <strong>{person.name}</strong>
                    <span>{person.phone}</span>
                  </div>
                  <div className="flex gap-2">
                    <a
                      className="icon"
                      aria-label={"Call " + person.name}
                      href={"tel:+" + number}
                    >
                      <Phone size={18} />
                    </a>
                    <a
                      className="icon"
                      aria-label={"WhatsApp " + person.name}
                      href={
                        "https://wa.me/" +
                        number +
                        "?text=" +
                        encodeURIComponent(links.message)
                      }
                      {...external}
                    >
                      <MessageCircle size={19} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-links flex flex-wrap items-center">
          <Brand />
          <a href={links.instagram} {...external}>
            <Instagram size={17} />
            Instagram
          </a>
          <a href={links.maps} {...external}>
            <MapPin size={17} />
            Google Maps
          </a>
          <a href="#contact">Contact</a>
          <Brochure />
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
        <div className="credit">
          {festival.collegeLogo && (
            <img
              src={festival.collegeLogo}
              width="40"
              height="40"
              loading="lazy"
              alt=""
            />
          )}
          © {year} {festival.name}
          <span>{festival.department}</span>
          <a href={links.college} {...external}>
            {festival.institution}
          </a>
        </div>
      </div>
    </footer>
  );
}
