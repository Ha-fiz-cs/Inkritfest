export const tiers = [
  "Title Sponsor",
  "Presenting Sponsor",
  "Co-Sponsor",
  "Gold Sponsor",
  "Silver Sponsor",
] as const;
// Put original logos in public/images/sponsors/. Mark former sponsors "previous" explicitly.
export const sponsors: {
  name: string;
  logo: string;
  website: string;
  category: (typeof tiers)[number];
  status: "current" | "previous";
}[] = [];
