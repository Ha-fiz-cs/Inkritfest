import { dateRange, festival, startTime } from "../config/festival";
export const faq = [
  [
    "What is INKRIT 5.0?",
    "The fifth edition of the intercollegiate technology festival organised by the Department of Computer Applications at MES College Marampally (Autonomous). This edition’s theme is DOOMSDAY.",
  ],
  [
    "When will INKRIT 5.0 take place?",
    dateRange("&") +
      ". The festival starts at " +
      startTime +
      " IST on the first day.",
  ],
  [
    "Where is the festival conducted?",
    festival.venue +
      ", " +
      festival.institution +
      ", Marampally, Aluva, Ernakulam, Kerala, India.",
  ],
  [
    "Who can participate?",
    "Students from across colleges are welcome. Check the team size in each event’s details and contact a student coordinator if you have an eligibility question.",
  ],
  [
    "How can I register for an event?",
    "Choose an event and select Register Now when registration opens. The official registration form will open in a new tab.",
  ],
  [
    "Is there a registration fee?",
    "Yes. Each event lists its registration fee alongside its prize pool.",
  ],
  [
    "Can I participate in multiple events?",
    "Ask the organisers before registering for multiple events. They can confirm whether you can take part and check for timing conflicts.",
  ],
  [
    "Where can I find the event guidelines?",
    "Select View Details on any event to read the rules, team requirements and prize distribution. You can also download that event’s guidelines as a PDF.",
  ],
  [
    "How do I contact the organisers?",
    "Call or message a student coordinator on WhatsApp using the contact section below.",
  ],
];
