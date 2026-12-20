import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Hero from "./hero";
import Likes from "./likes";
import { GithubGraph } from "./github-graph";
import { Reveal } from "./smooth-scroll";
import Technologies from "./technologies";
import WorkItem, { type WorkItemData } from "./work-item";

// From the Professional Experience section on paritbhardwaj.in, most recent first.
const companies: {
  name: string;
  role: string;
  dates: string;
  span: [string, string]; // first and last month worked, "YYYY-MM"
  logo: string;
  logoTile?: boolean; // logo is already a full coloured tile, so no white backing
  href?: string;
}[] = [
  {
    name: "Albearoti Solutions",
    role: "Team Lead / Full Stack Engineer",
    dates: "2024 — 2026",
    span: ["2024-10", "2026-08"],
    logo: "/logo-albearoti.jpg",
    href: "https://www.albearoti.com/",
  },
  {
    name: "AICAN Private Limited",
    role: "Software Development Engineer",
    dates: "2023 — 2024",
    span: ["2023-05", "2024-09"],
    logo: "/logo-aican.webp",
    href: "https://aican.co.in/",
  },
  {
    name: "BrightIntern",
    role: "Frontend Development Intern",
    dates: "2023",
    span: ["2023-02", "2023-05"],
    logo: "/logo-bright-intern.png",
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
function experience() {
  const index = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7));
  const months = new Set<number>();
  for (const { span } of companies) {
    for (let i = index(span[0]); i <= index(span[1]); i++) months.add(i);
  }
  const years = Math.floor(months.size / 12);
  const rest = months.size % 12;
  return [years && `${years} year${years > 1 ? "s" : ""}`, rest && `${rest} month${rest > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

// ponytail: placeholder sections; swap in real content.
const sections: {
  id: string;
  title: string;
  items?: ({ title: string; note?: string; href?: string } & WorkItemData)[];
}[] = [
  {
    id: "work",
    title: "Work",
    items: [
      {
        title: "Cherry",
        note: "Bug reports with console and network logs, in one link",
        description:
          "Bug reports without the back-and-forth. Cherry records the screen together with the console logs and network requests, and shares all of it as one link, so a developer can see exactly what happened and reproduce the bug.",
        github: "https://github.com/paritbhardwaj019/cherrydev",
        live: "https://www.trycherry.site",
        image: "/work/cherry.jpg",
        stack: [
          { name: "Next.js", slug: "nextdotjs", mono: true },
          { name: "React", slug: "react" },
          { name: "TypeScript", slug: "typescript" },
          { name: "Tailwind CSS", slug: "tailwindcss" },
          { name: "PostgreSQL", slug: "postgresql" },
          { name: "Drizzle", slug: "drizzle", mono: true },
          { name: "Better Auth", slug: "betterauth", mono: true },
          { name: "Chrome extension", slug: "googlechrome" },
          { name: "Turborepo", slug: "turborepo" },
        ],
      },
      {
        title: "Molle",
        note: "Events discovery, ticketing and hosting platform for India",
        description:
          "People discover concerts, comedy nights and meetups in their city, book tickets and chat with hosts. Hosts run events with invite-only applications, QR check-in and analytics, affiliates earn by sharing referral links, and admins manage KYC, cities and content.",
        video: "/work/molle",
        image: "/work/molle.jpg",
        stack: [
          { name: "Next.js", slug: "nextdotjs", mono: true },
          { name: "React", slug: "react" },
          { name: "TypeScript", slug: "typescript" },
          { name: "Tailwind CSS", slug: "tailwindcss" },
          { name: "Bun", slug: "bun", mono: true },
          { name: "Express", slug: "express", mono: true },
          { name: "MongoDB", slug: "mongodb" },
          { name: "Socket.IO", slug: "socketdotio", mono: true },
          { name: "Expo", slug: "expo", mono: true },
        ],
      },
    ],
  },
  {
    id: "articles",
    title: "Articles",
    items: [
      {
        title: "The Complete HIPAA Guide for Software Engineers",
        href: "/blog/hipaa-guide-for-software-engineers",
      },
      { title: "How to learn & master a new skill under a week with Claude" },
      { title: "How I Passed the AZ-400 Azure DevOps Engineer Exam With No Prior Cloud Certification" },
    ],
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section id="github" className="scroll-mt-16 border-t border-dashed border-rail px-5 py-16 sm:px-8">
        <Reveal>
          <h2 className="text-[11px] font-medium tracking-[0.2em] text-muted uppercase">GitHub</h2>
          <div className="mt-6 text-muted">
            <GithubGraph />
          </div>
        </Reveal>
      </section>

      <section id="experience" className="scroll-mt-16 border-t border-dashed border-rail px-5 py-16 sm:px-8">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[11px] font-medium tracking-[0.2em] text-muted uppercase">Worked with</h2>
            <span className="text-xs text-muted tabular-nums">{experience()} experience</span>
          </div>
          <ul className="mt-6">
            {companies.map((c) => (
              <li key={c.name} className="flex items-center justify-between gap-4 border-b border-dashed border-rail py-4 last:border-b-0">
                <div className="flex items-center gap-4">
                  <Image
                    src={c.logo}
                    alt=""
                    width={48}
                    height={48}
                    className={`size-12 shrink-0 rounded-lg object-contain ${c.logoTile ? "" : "border border-rail bg-white p-1"}`}
                  />
                  <div>
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-serif text-2xl tracking-tight underline-offset-4 hover:underline"
                      >
                        {c.name}
                      </a>
                    ) : (
                      <span className="font-serif text-2xl tracking-tight">{c.name}</span>
                    )}
                    <p className="mt-1 text-xs text-muted">{c.role}</p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-muted tabular-nums">{c.dates}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="technologies" className="scroll-mt-16 border-t border-dashed border-rail px-5 py-16 sm:px-8">
        <Reveal>
          <h2 className="text-[11px] font-medium tracking-[0.2em] text-muted uppercase">Technologies</h2>
          <Technologies />
        </Reveal>
      </section>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="min-h-[80vh] scroll-mt-16 border-t border-dashed border-rail px-5 py-16 sm:px-8">
          <Reveal>
            <h2 className="font-serif text-4xl tracking-tight">{s.title}</h2>
            {s.items ? (
              <ul className="mt-6">
                {s.items.map((item) => item.description ? <WorkItem key={item.title} item={item} /> : (
                  <li
                    key={item.title}
                    className="flex items-baseline justify-between gap-4 border-b border-dashed border-rail py-4 last:border-b-0"
                  >
                    <div>
                      {item.href?.startsWith("/") ? (
                        <Link href={item.href} className="font-serif text-2xl tracking-tight underline-offset-4 hover:underline">
                          {item.title}
                        </Link>
                      ) : item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-serif text-2xl tracking-tight underline-offset-4 hover:underline"
                        >
                          {item.title}
                        </a>
                      ) : (
                        <span className="font-serif text-2xl tracking-tight">{item.title}</span>
                      )}
                      {item.note && <p className="mt-1 text-xs text-muted">{item.note}</p>}
                    </div>
                    {item.href?.startsWith("/") ? (
                      <span className="flex shrink-0 items-center gap-3">
                        <Likes slug={item.href.split("/").pop()!} />
                        <Link href={item.href} aria-label={`Read ${item.title}`} className="text-muted hover:text-fg">
                          <ArrowUpRight className="size-4" aria-hidden />
                        </Link>
                      </span>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-xs text-muted underline-offset-4 hover:text-fg hover:underline"
                      >
                        {new URL(item.href).hostname} ↗
                      </a>
                    ) : (
                      <span className="shrink-0 text-xs text-muted">Soon</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">Coming soon.</p>
            )}
          </Reveal>
        </section>
      ))}
    </>
  );
}
