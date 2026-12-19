import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { festival, title, description } from "./src/config/festival";
import { links } from "./src/data/contacts";

const url = festival.canonical;
const preview = new URL("assets/share.jpg", url).href;
const schema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: festival.name + " — DOOMSDAY",
  description,
  url,
  image: [preview],
  startDate: festival.start,
  endDate: festival.end.split(".")[0] + "+05:30",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: festival.institution + ", " + festival.venue,
    hasMap: links.maps,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Marampally, Aluva",
      addressLocality: "Ernakulam",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
  },
  organizer: {
    "@type": "Organization",
    name: festival.department + ", " + festival.institution,
    url: links.college,
  },
};
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "festival-metadata",
      transformIndexHtml(page) {
        return page
          .replaceAll("__TITLE__", title)
          .replaceAll("__DESC__", description)
          .replaceAll("__URL__", url)
          .replaceAll("__PREVIEW__", preview)
          .replaceAll("__LOGO__", festival.logo)
          .replace("__SCHEMA__", JSON.stringify(schema));
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n",
        });
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>`,
        });
      },
    },
  ],
});
