"use client";

import { ChevronDown, Globe, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

export type WorkItemData = {
  title: string;
  note?: string;
  description?: string;
  github?: string;
  live?: string;
  video?: string; // internal page with the walkthrough video
  image?: string; // small screenshot, 960x575
  stack?: { name: string; slug: string; mono?: boolean }[]; // logos from public/tech
};

const btn =
  "inline-grid size-8 place-items-center rounded-lg border border-rail bg-(--btn-bg) text-muted transition-colors hover:text-fg";

// Simple Icons "github" mark (lucide has no brand icons).
function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function WorkItem({ item }: { item: WorkItemData }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li className="border-b border-dashed border-rail py-4 last:border-b-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          {item.image && (
            <Image
              src={item.image}
              alt={`${item.title} screenshot`}
              width={960}
              height={575}
              sizes="112px"
              className="hidden h-[67px] w-28 shrink-0 rounded-lg border border-rail object-cover object-top sm:block"
            />
          )}
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={panelId}
              className="text-left"
            >
              <span className="font-serif text-2xl tracking-tight">{item.title}</span>
              {item.note && <span className="mt-1 block text-xs text-muted">{item.note}</span>}
            </button>
            {item.stack && (
              <ul className="mt-2 flex flex-wrap items-center gap-2" aria-label={`${item.title} tech stack`}>
                {item.stack.map((t) => (
                  <li key={t.slug} title={t.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/tech/${t.slug}.svg`} alt={t.name} className={`size-4 ${t.mono ? "dark:invert" : ""}`} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {item.github && (
            <a href={item.github} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} on GitHub`} className={btn}>
              <GithubIcon />
            </a>
          )}
          {item.live && (
            <a href={item.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title}`} className={btn}>
              <Globe className="size-3.5" aria-hidden />
            </a>
          )}
          {item.video && (
            <Link href={item.video} aria-label={`Watch the ${item.title} walkthrough`} className={btn}>
              <Play className="size-3.5" aria-hidden />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? `Hide ${item.title} details` : `Show ${item.title} details`}
            className={btn}
          >
            <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </div>
      </div>
      {/* grid-rows 0fr -> 1fr animates to the content's natural height without measuring it */}
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="pt-3 text-sm leading-relaxed text-muted">{item.description}</p>
        </div>
      </div>
    </li>
  );
}
