import { ExternalLink } from "lucide-react";
import { Inter } from "next/font/google";
import { companies } from "./experience-data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const contact = [
  { label: "paritbhardwaj@outlook.com", href: "mailto:paritbhardwaj@outlook.com" },
  { label: "linkedin.com/in/paritbhardwaj", href: "https://www.linkedin.com/in/paritbhardwaj/" },
  { label: "github.com/paritbhardwaj019", href: "https://github.com/paritbhardwaj019" },
  { label: "paritbhardwaj.in", href: "https://paritbhardwaj.in" },
];

const projects = [
  {
    name: "Cherry",
    url: "https://www.trycherry.site",
    host: "trycherry.site",
    text: "Bug reporting in one link: a Chrome extension records the screen with the page's console logs, errors and network requests. Accounts and team workspaces.",
    stack: "Next.js · PostgreSQL · Drizzle · Better Auth · Chrome Extension (MV3) · Turborepo",
  },
  {
    name: "Molle",
    url: "https://paritbhardwaj.in/work/molle",
    host: "paritbhardwaj.in/work/molle",
    text: "Events discovery and ticketing platform for India with invite-only applications, QR check-in, real-time chat, affiliates and an admin panel.",
    stack: "Next.js · Bun · Express · MongoDB · Socket.IO · Expo",
  },
  {
    name: "Jewellery Production Management System",
    url: "https://sherlyjewelsapp.com",
    host: "sherlyjewelsapp.com",
    text: "Runs a jewellery factory floor: customer orders, CAD approvals, stone and metal allocation, job cards and employees.",
    stack: "Next.js · Bun · Fastify · MongoDB · AWS S3 · Docker",
  },
];

// Highlights only, each backed by a role or project above.
const skills =
  "TypeScript, React, Next.js, React Native, Tailwind CSS, Node.js, Express, Fastify, Bun, Socket.IO, PostgreSQL, Drizzle, MongoDB, Redis, Elasticsearch, Azure, AWS, Docker, Azure OpenAI, MCP servers";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[16px]">
      <h2 className="border-b border-[#e7e2de] pb-[3px] font-serif text-[21px] leading-none tracking-tight text-[#141110]">{title}</h2>
      <div className="mt-[7px]">{children}</div>
    </section>
  );
}

// Print-only resume. Hidden on screen; ResumeButton adds html.printing-resume and prints, and the
// print CSS in globals.css then shows only this sheet as one A4 page.
export default function ResumeSheet() {
  // Roles with bullet points (the CV leaves out the 2021 freelance web role).
  const roles = companies.filter((c) => c.points?.length);

  return (
    <div className={`${inter.variable} resume-print hidden`} aria-hidden="true">
      {/* Fixed colours: the resume is a white sheet in both site themes and on paper. */}
      <article className="resume bg-white font-[family-name:var(--font-inter)] text-[13px] leading-[1.38] text-[#3a3532]">
        <div>
          <h1 className="font-serif text-[38px] leading-none tracking-tight text-[#141110]">Parit Bhardwaj</h1>
          <p className="mt-[5px] text-[14px] font-medium text-[#e8823a]">Full Stack TypeScript &amp; AI Engineer · Open to remote roles · Flexible across time zones</p>
          <p className="mt-[5px] flex flex-wrap gap-x-[12px] gap-y-[2px]">
            {contact.map((c) => (
              <a key={c.label} href={c.href} className="text-[#3a3532] no-underline">
                {c.label}
              </a>
            ))}
          </p>
        </div>

        <Section title="Experience">
          {roles.map((c) => (
            <div key={c.name} className="resume-role mt-[9px] first:mt-0">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[#141110]">
                  <span className="font-semibold">{c.name}</span> · {c.role}
                </p>
                <span className="shrink-0 text-[#8c7b70] tabular-nums">{c.dates}</span>
              </div>
              <ul className="mt-[2px] list-disc pl-[14px] marker:text-[#c9bfb8]">
                {c.points!.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Projects">
          {projects.map((p) => (
            <div key={p.name} className="mt-[6px] first:mt-0">
              <div className="flex items-center justify-between gap-4">
                <p className="font-semibold text-[#141110]">{p.name}</p>
                {/* link icon on the right, like the dates on the experience rows; still a clickable link in the PDF */}
                <a href={p.url} aria-label={`${p.name}: ${p.host}`} className="shrink-0 text-[#e8823a]">
                  <ExternalLink className="size-[13px]" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <p>{p.text}</p>
              <p className="text-[#8c7b70]">{p.stack}</p>
            </div>
          ))}
        </Section>

        <Section title="Skills">
          <p>{skills}</p>
        </Section>
      </article>
    </div>
  );
}
