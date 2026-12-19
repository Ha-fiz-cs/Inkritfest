import { ArrowRight, Download, FileText } from "lucide-react";
import { festival } from "../config/festival";

export const external = { target: "_blank", rel: "noopener noreferrer" };
export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="INKRIT 5.0 home">
      <img src={festival.logo} width="347" height="162" alt={festival.name} />
    </a>
  );
}
export function Explore() {
  return (
    <a href="#events" className="btn solid">
      Explore Events <ArrowRight size={19} />
    </a>
  );
}
export function Brochure() {
  return festival.brochure ? (
    <a href={festival.brochure} download className="btn outline-btn">
      <Download size={17} /> Download Brochure
    </a>
  ) : (
    <button disabled className="btn outline-btn">
      <FileText size={17} /> Brochure Coming Soon
    </button>
  );
}
export function Dust() {
  return (
    <div className="dust" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 71) % 101) + "%",
            top: ((i * 47) % 97) + "%",
            animationDelay: -(i * 2.49) + "s",
            animationDuration: 6 + (i % 8) + "s",
          }}
        />
      ))}
    </div>
  );
}
