"use client";

import { Zap } from "lucide-react";

// Prints the hidden resume sheet (resume-sheet.tsx) as a one-page A4 PDF: html.printing-resume switches the
// print CSS to show only the sheet, and the title becomes the saved file's name. Both are undone after printing.
function printResume() {
  const html = document.documentElement;
  const title = document.title;
  html.classList.add("printing-resume");
  document.title = "Parit Bhardwaj - Resume";
  window.addEventListener(
    "afterprint",
    () => {
      html.classList.remove("printing-resume");
      document.title = title;
    },
    { once: true },
  );
  window.print();
}

// Same glowing border and height as the theme toggle beside it.
export default function ResumeButton() {
  return (
    <button
      type="button"
      onClick={printResume}
      aria-label="Download resume"
      className="btn-beam group inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[11px] font-medium tracking-[0.18em] text-fg uppercase"
    >
      <Zap
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5"
      />
      Resume
    </button>
  );
}
