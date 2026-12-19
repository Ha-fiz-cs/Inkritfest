# INKRIT 5.0 · DOOMSDAY

INKRIT is an intercollegiate technology festival organised by the Department of Computer Applications at MES College Marampally (Autonomous).

This single-page site uses React and TypeScript. Vite bundles the app, Tailwind CSS and local fonts. CSS handles the intro and particles, Web Audio synthesises the sting, and GSAP with ScrollTrigger loads separately for scroll effects. The site works without WebGL. It needs no API keys or backend.

## Local use

Use Node 22.12+ and npm. From the project root run `npm ci`, then `npm run dev`. For a production check run `npm run build` followed by `npm run preview`. Use the local address printed by Vite. Open a fresh tab at the root URL to replay the intro. Escape skips it. Links such as `/#hackathon` go straight to the event.

Run `npm test` after building. The suite uses installed Google Chrome and serves the build on localhost port 4188. It checks the initial, unconfigured festival data, including the blank registration state. An isolated test substitutes a sample URL inside the test browser and intercepts it locally.

## Update the programme

| File | What to edit |
| --- | --- |
| [src/data/events.ts](src/data/events.ts) | Paste each full HTTPS registration URL below its comment. The card and dialog share it. Add confirmed team size, date, time, venue, rules, prize distribution and coordinators here. Leave unknown strings empty and lists as `[]`. |
| [src/config/festival.ts](src/config/festival.ts) | Edit the start and end timestamps with IST offsets, display timezone, public URL, institution, promotional prize, file paths and optional late-registration override. Keep the trailing slash on the canonical URL. |
| [src/data/schedule.ts](src/data/schedule.ts) | Enter the two days’ slots in chronological order. Include name, start, end, venue and description. |
| [src/data/gallery.ts](src/data/gallery.ts) | Put genuine previous-edition photographs in `public/images/gallery/` and list each path with descriptive alt text. The section and nav link appear automatically. |
| [src/data/sponsors.ts](src/data/sponsors.ts) | Add logos in `public/images/sponsors/`, then specify name, logo path, website, category and current or previous status. |
| [src/data/contacts.ts](src/data/contacts.ts) | Update faculty and student names, numbers, map, Instagram, college URL and WhatsApp message. Keep the country code. Faculty numbers remain text. |
| [src/data/faq.ts](src/data/faq.ts) | Update policies only after confirmation. |

The advertised ₹60,000 is independent of the ₹53,000 sum of the eight event prizes. Registration closes at midnight IST following 4 February 2027. Empty links never open a form.

Each event’s View Details dialog shows the rules from `src/data/events.ts`. Update the matching single-page PDF in `public/assets/guidelines/<event-id>.pdf` when the rules change. The eight sheets come from pages 3–10 of the organiser’s guide.

## Files and publishing

- Replace the transparent logo at `public/assets/inkrit-logo.png` with the same proportions. For a different crop check the intro mask in `src/styles/intro.css`. Set `collegeLogo` to an optional official crest path.
- Save the **final** brochure as `public/assets/inkrit-brochure.pdf` and set `brochure` to `/assets/inkrit-brochure.pdf`. Use the same pattern for `proposal` and `/assets/sponsorship-proposal.pdf`. Leave both paths blank until approved. The reference brochure is excluded.
- Original WebP artwork lives in `public/images/` and `public/images/events/`. See [artwork prompts](docs/artwork.md). Update the static `public/assets/share.jpg` (1200 × 630) and `favicon.png` when changing branding or dates.
- Import the repository into Vercel, select **Vite**, use the project root and Node 22.x, build with `npm run build` and publish `dist`. No environment variables are required. The build generates the sitemap, robots file and metadata. Check the preview, connect the configured domain and publish when ready. Rebuild after every data change.
