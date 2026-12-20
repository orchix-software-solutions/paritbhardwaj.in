import type { Company } from "./experience-item";

// From the Experience section of the CV (career-ops/cv.md), most recent first.
export const companies: Company[] = [
  {
    name: "THEKEY",
    role: "Senior Full Stack Developer",
    dates: "2026",
    span: ["2026-09", "2026-12"],
    logo: "/logo-thekey.png",
    href: "https://thekey.sa/",
    points: [
      "Built and shipped full-stack features for a gamified learning platform used by universities across Saudi Arabia",
      "Worked on the platform's cloud migration from Azure to AWS, drawing on prior experience running Azure in production",
      "Built an MCP (Model Context Protocol) server",
      "Reviewed pull requests across the team to keep code quality and patterns consistent",
    ],
  },
  {
    name: "Albearoti Solutions",
    role: "Team Lead / Full Stack Engineer",
    dates: "2024 — 2026",
    span: ["2024-10", "2026-08"],
    logo: "/logo-albearoti.jpg",
    href: "https://www.albearoti.com/",
    points: [
      "Architected, led and launched Bazark, an Arabic-first multi-vendor marketplace for Saudi Arabia (Next.js web, React Native app) serving 2,000+ users",
      "Led a 6-person engineering team, turning business requirements into the system architecture and shipped features",
      "Built real-time live auctions and escrow checkout via Tamara and PayTabs across buyer, seller and admin workflows",
      "Shipped AI-assisted listing creation with Azure OpenAI vision, drafting listings from product photos",
      "Built the RTL Arabic storefront with Elasticsearch product search and BullMQ background jobs on Redis",
      "Cut Azure infrastructure costs by 35% through caching, fewer database calls and application architecture changes",
      "Ran production on Azure App Services, Key Vault and Front Door with horizontal scaling and Azure DevOps CI/CD",
    ],
  },
  {
    name: "AICAN Private Limited",
    role: "Software Development Engineer",
    dates: "2023 — 2024",
    span: ["2023-05", "2024-09"],
    logo: "/logo-aican.webp",
    href: "https://aican.co.in/",
    points: [
      "Built core features of AICAN's SaaS product for manufacturing and MSME businesses on the MERN stack (MongoDB, Express, React, Node.js)",
      "Connected real-time data pipelines and third-party services into the product",
    ],
  },
  {
    name: "BrightIntern",
    role: "Frontend Development Intern",
    dates: "2023",
    span: ["2023-02", "2023-05"],
    logo: "/logo-bright-intern.png",
    points: [
      "Built reusable frontend components for a community web platform",
      "Improved performance and fixed UI/UX issues, collaborating with senior developers",
    ],
  },
  {
    name: "Microelectronics",
    role: "Web Developer",
    dates: "2021",
    span: ["2021-06", "2021-12"],
    logo: "/logo-microelectronics.svg",
    logoTile: true,
  },
];

// Total months worked, counting overlapping months once, e.g. "4 years 2 months".
export function experience() {
  const index = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7));
  const months = new Set<number>();
  for (const { span } of companies) {
    for (let i = index(span[0]); i <= index(span[1]); i++) months.add(i);
  }
  const years = Math.floor(months.size / 12);
  const rest = months.size % 12;
  return [years && `${years} year${years > 1 ? "s" : ""}`, rest && `${rest} month${rest > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}
