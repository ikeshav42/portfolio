export type Activity = {
  title: string;
  description: string;
  article?: { title: string; href: string };
};

export const activities: Activity[] = [
  {
    title: "HackUTA 2026 Hackathon (Nov 2026):",
    description:
      "Built Odyssey: Ithaca Bound with a team of 3 over a weekend, a multiplayer road-trip game where an AI plans the route and arriving at each location clears a stage. I led the game logic.",
  },
  {
    title: "Honeywell Smart City Hackathon Finalist (Top 20 in India, 2021):",
    description:
      "Prototyped an assistive smart-city product solution engineered to improve urban accessibility for people with disabilities.",
  },
  {
    title: "WCA Competition Volunteer & Host:",
    description:
      "Was an active volunteer and host for World Cube Association (WCA) speedcubing competitions in Tamil Nadu, India.",
  },
  {
    title: "ACM Student Chapter Member:",
    description:
      "Participated in peer programming workshops, technical sessions, and student developer events.",
  },
  {
    title: "Technical Writing:",
    description:
      "Publish technical guides and breakdowns on Medium (@ikeshav42) covering data engineering workflows, Python tooling, and analytical concepts.",
    article: {
      title: "23 races: what the numbers say about the 2026 F1 season",
      href: "https://medium.com/@ikeshav42/23-races-one-dataset-what-the-numbers-say-about-the-2026-f1-season-0fd67f4147e4",
    },
  },
];
