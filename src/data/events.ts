export const categories = {
  highlight: "Highlight Events",
  technical: "Technical Events",
  "non-technical": "Non-Technical Events",
};
export type FestivalEvent = {
  id: string;
  name: string;
  category: keyof typeof categories;
  description: string;
  prizePool: number;
  registrationFee: number;
  registrationUrl: string;
  image: string;
  teamSize: string;
  date: string;
  time: string;
  venue: string;
  rules: { title: string; points: string[] }[];
  prizeDistribution: string[];
  coordinators: string[];
};

// Only fill in confirmed information. Omitted details stay hidden.
export const events: FestivalEvent[] = [
  {
    id: "hackathon",
    name: "Hackathon",
    category: "highlight",
    description:
      "Turn a real-world problem into a working solution. Collaborate, build and demonstrate your technical potential in the flagship competition of INKRIT 5.0.",
    prizePool: 20000,
    registrationFee: 800,

    // PASTE HACKATHON REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/hackathon.webp",
    teamSize: "2–4 members",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Round 1 · Abstract",
        points: [
          "Choose one of the problem statements provided. Submit a short abstract describing the problem, your solution and what you plan to demonstrate.",
          "The panel will review each abstract. All registered teams may proceed to the build round.",
        ],
      },
      {
        title: "Round 2 · Build and present",
        points: [
          "Build a hardware or software prototype. Bring your laptop, charger, components and any specialist tools you need.",
          "Demonstrate the prototype and present your approach. Identify any existing libraries, datasets or components you used.",
        ],
      },
      {
        title: "Evaluation",
        points: [
          "Judges will consider how well the prototype addresses the problem, its originality, what works in the demonstration and how clearly the team explains it.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹10,000", "Best Four awards ₹2,500 each"],
    coordinators: [],
  },
  {
    id: "ideathon",
    name: "Ideathon",
    category: "highlight",
    description:
      "Identify a problem, develop an original idea and convince the judges that your solution deserves to become reality.",
    prizePool: 7000,
    registrationFee: 400,

    // PASTE IDEATHON REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/ideathon.webp",
    teamSize: "2–4 members",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Round 1 · Idea brief",
        points: [
          "Submit one original idea per team. Identify the people affected, the problem they face and how your proposal would help.",
          "A working prototype is optional. You may use sketches or a mock-up to explain your idea.",
        ],
      },
      {
        title: "Round 2 · Pitch and questions",
        points: [
          "Present the idea within the time announced at the venue. Explain what makes it different and how you would test it.",
          "Only registered team members may present or answer questions. Credit any external research, images or data.",
        ],
      },
      {
        title: "Evaluation",
        points: [
          "Judges will assess the relevance of the problem, originality, practicality, likely impact and clarity of the pitch. If scores tie, the higher feasibility score wins.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹5,000", "Best Two awards ₹1,000 each"],
    coordinators: [],
  },
  {
    id: "debugging",
    name: "Debugging",
    category: "technical",
    description:
      "Find hidden errors, fix broken code and test the precision of your programming skills.",
    prizePool: 5000,
    registrationFee: 200,

    // PASTE DEBUGGING REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/debugging.webp",
    teamSize: "Solo or pair",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Round 1 · Rapid debugging",
        points: [
          "You have 10 minutes to find and correct errors in 10 short C++ programs.",
          "Each correctly repaired program counts towards your score. The highest-scoring entries advance to Round 2.",
        ],
      },
      {
        title: "Round 2 · Advanced debugging",
        points: [
          "Correct the more complex C++ programs supplied by the organisers. Keep the required input and output format.",
          "Submit your corrected source code before time is called. Solutions must work for different inputs.",
        ],
      },
      {
        title: "Equipment and ranking",
        points: [
          "Use the assigned system only. Personal laptops, phones, internet searches and outside help are prohibited.",
          "Final ranking is based on correctness in Round 2. Earlier submission breaks a tie.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹3,000", "Second prize ₹2,000"],
    coordinators: [],
  },
  {
    id: "prompting",
    name: "Prompting",
    category: "technical",
    description:
      "Master the art of communicating with artificial intelligence and transform precise instructions into exceptional results.",
    prizePool: 5000,
    registrationFee: 200,

    // PASTE PROMPTING REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/prompting.webp",
    teamSize: "Solo or pair",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Three rounds · 30 minutes each",
        points: [
          "Image generation. Write a prompt that produces an image matching the supplied brief.",
          "Reverse prompting. Study the reference image and write a prompt that recreates its key features as closely as possible.",
          "Web design. Use prompts to generate a simple webpage that meets the design brief.",
        ],
      },
      {
        title: "Tools and submission",
        points: [
          "Use only the device and AI platform provided. Personal devices, external generators and prepared outputs are prohibited.",
          "Submit your final prompt and its output at the end of each round.",
        ],
      },
      {
        title: "Evaluation",
        points: [
          "Judges will compare each output with the brief and assess the precision of your prompt. In reverse prompting, the visual match matters more than identical wording.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹3,000", "Second prize ₹2,000"],
    coordinators: [],
  },
  {
    id: "escape-room",
    name: "Escape Room",
    category: "technical",
    description:
      "Decode clues, solve technical puzzles and work together to unlock your way out.",
    prizePool: 5000,
    registrationFee: 200,

    // PASTE ESCAPE ROOM REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/escape-room.webp",
    teamSize: "Solo or pair",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Format · Three hours in total",
        points: [
          "Work through several rounds of code challenges and puzzles. Each correct solution reveals a clue for the next stage.",
          "Basic knowledge of C programming is expected. The organisers will supply the devices and puzzle materials.",
        ],
      },
      {
        title: "Inside the room",
        points: [
          "Use only the clues and equipment assigned to you. Internet browsing, sharing answers or receiving outside help will result in disqualification.",
          "Do not force locks, dismantle equipment or move marked objects. Ask a marshal if a prop appears faulty.",
        ],
      },
      {
        title: "Ranking",
        points: [
          "The fastest two verified escapes earn first and second place. If fewer than two entries finish, remaining places go to those who solved the most stages, then to the earliest time at that stage.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹3,000", "Second prize ₹2,000"],
    coordinators: [],
  },
  {
    id: "football",
    name: "5's Football",
    category: "non-technical",
    description:
      "Bring your squad to the field and compete in a fast-paced test of skill, coordination and teamwork.",
    prizePool: 4000,
    registrationFee: 350,

    // PASTE FOOTBALL REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/football.webp",
    teamSize: "5 players and up to 2 substitutes",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Squad and match format",
        points: [
          "Field five players, including a goalkeeper. Register up to two substitutes for a maximum squad of seven.",
          "Each match lasts 10 minutes. The winner advances and the losing team is eliminated.",
        ],
      },
      {
        title: "Match procedures",
        points: [
          "Report with your squad before kick-off. A team more than five minutes late forfeits the match.",
          "Make substitutions only with the referee’s permission. The outgoing player must leave before the replacement enters.",
        ],
      },
      {
        title: "Tied matches",
        points: [
          "Each team takes three penalty kicks. If the scores remain level, continue with one kick per team until a pair of kicks decides the winner.",
          "Only players on the field at full time may take penalties.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹2,500", "Second prize ₹1,500"],
    coordinators: [],
  },
  {
    id: "treasure-hunt",
    name: "Treasure Hunt",
    category: "non-technical",
    description:
      "Follow the clues, uncover hidden connections and race towards the final discovery.",
    prizePool: 4000,
    registrationFee: 400,

    // PASTE TREASURE HUNT REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/treasure-hunt.webp",
    teamSize: "2–4 members",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "Follow the trail",
        points: [
          "Stay with your team and solve the clues in the order issued. Have each required checkpoint verified by a marshal.",
          "The hunt includes elimination rounds. Marshals will explain the cut-off for each round before it starts.",
        ],
      },
      {
        title: "Fair play and safety",
        points: [
          "Stay within the marked search area. Do not enter restricted rooms, climb structures or damage college property.",
          "Leave clues in place unless instructed to collect them. Do not follow other teams for answers, share clues or seek outside help.",
        ],
      },
      {
        title: "Winning the hunt",
        points: [
          "The first team to complete the trail and present the correct final answer with all checkpoints verified wins. A skipped checkpoint must be completed before the finish counts.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹4,000"],
    coordinators: [],
  },
  {
    id: "esports",
    name: "E-Sports",
    category: "non-technical",
    description:
      "Enter the competitive gaming arena and put your strategy, reflexes and teamwork to the test.",
    prizePool: 3000,
    registrationFee: 100,

    // PASTE E-SPORTS REGISTRATION LINK BELOW
    registrationUrl: "",
    image: "/images/events/esports.webp",
    teamSize: "Confirm with the coordinators for your game",
    date: "",
    time: "",
    venue: "",
    rules: [
      {
        title: "eFootball and BGMI",
        points: [
          "Register for the game you intend to play. Check the entry fee, roster size and prize allocation for your game with the coordinators before registering.",
          "Report with your registered player name or team details. Join only the match or lobby assigned to you.",
        ],
      },
      {
        title: "Fair play",
        points: [
          "Use the approved game version and settings. Cheats, modified clients, account sharing, collusion and outside assistance are prohibited.",
          "Report connection or device failures to a referee immediately. Wait for a ruling before restarting or leaving the match.",
        ],
      },
      {
        title: "Game-specific rules",
        points: [
          "The coordinators will explain match formats, scoring, tie-breaks and restart rules at the venue. Contact them in advance for game-specific enquiries.",
        ],
      },
    ],
    prizeDistribution: ["First prize ₹2,000", "Second prize ₹1,000"],
    coordinators: [],
  },
];
