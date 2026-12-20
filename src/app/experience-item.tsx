"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

export type Company = {
  name: string;
  role: string;
  dates: string;
  span: [string, string]; // first and last month worked, "YYYY-MM"
  logo: string;
  logoTile?: boolean; // logo is already a full coloured tile, so no white backing
  href?: string;
  points?: string[]; // what I did there, shown when expanded
};

export default function ExperienceItem({ c }: { c: Company }) {
  const [open, setOpen] = useState(true); // "Worked with" starts expanded
  const panelId = useId();
  const toggle = () => setOpen((o) => !o);

  return (
    <li className="border-b border-dashed border-rail py-4 last:border-b-0">
      <div className="flex items-center justify-between gap-4">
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
        <div className="flex shrink-0 items-center gap-3">
          <span className="text-xs text-muted tabular-nums">{c.dates}</span>
          {c.points?.length ? (
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? `Hide ${c.name} details` : `Show ${c.name} details`}
              className="inline-grid size-8 place-items-center rounded-lg border border-rail bg-(--btn-bg) text-muted transition-colors hover:text-fg"
            >
              <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
            </button>
          ) : null}
        </div>
      </div>
      {c.points?.length ? (
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <ul className="list-disc space-y-1.5 pt-3 pl-[4.25rem] text-sm leading-relaxed text-muted marker:text-rail">
              {c.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </li>
  );
}
