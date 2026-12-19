import { dayDates } from "../config/festival";
type Slot = {
  name: string;
  start: string;
  end: string;
  venue: string;
  description: string;
};
// Add confirmed slots in chronological order, using local IST.
export const schedule: { date: string; slots: Slot[] }[] = [
  { date: dayDates[0], slots: [] },
  { date: dayDates[1], slots: [] },
];
