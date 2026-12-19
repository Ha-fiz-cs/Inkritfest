export const festival = {
  canonical: "https://www.inkrit.in/",
  name: "INKRIT 5.0",
  institution: "MES College Marampally (Autonomous)",
  department: "Department of Computer Applications",
  venue: "Silver Jubilee Block",
  start: "2027-02-03T09:00:00+05:30",
  end: "2027-02-04T23:59:59.999+05:30",
  timeZone: "Asia/Kolkata",
  promotionalPrize: 60000,
  guidelineDirectory: "/assets/guidelines",
  allowLateRegistration: false,
  // ADD OFFICIAL INKRIT LOGO HERE
  logo: "/assets/inkrit-logo.png",
  // ADD COLLEGE LOGO HERE
  collegeLogo: "",
  // REPLACE WITH THE FINAL INKRIT BROCHURE PDF e.g. /assets/inkrit-brochure.pdf
  brochure: "",
  // ADD SPONSORSHIP PROPOSAL HERE e.g. /assets/sponsorship-proposal.pdf
  proposal: "",
};

const format = (value: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(value).toLocaleDateString("en-GB", {
    ...opts,
    timeZone: festival.timeZone,
  });
const first = format(festival.start, { day: "2-digit" });
const last = format(festival.end, { day: "2-digit" });
const monthYear = format(festival.end, { month: "long", year: "numeric" });
export const year = format(festival.start, { year: "numeric" });
export const startTime = new Date(festival.start).toLocaleTimeString("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: festival.timeZone,
  hour12: true,
});
export const dayDates = [first, last].map((d) => d + " " + monthYear);
export const dateRange = (separator = "—") =>
  first + " " + separator + " " + last + " " + monthYear;
export const money = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export const title = festival.name + " | DOOMSDAY — MES College Marampally";
export const description = `Join ${festival.name} on ${dateRange("&").replace(/\b0/g, "")} at ${festival.institution}. Explore eight exciting events and a prize pool worth ${money(festival.promotionalPrize)}.`;
