import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Player from "../player";

const title = "WareFlow";
const description =
  "A complete walkthrough of WareFlow, a multi-tenant inventory and operations platform for manufacturers: catalogue, multi-warehouse stock, bills of materials, purchasing with quality checks, sales and roles.";

export const metadata: Metadata = {
  title: `${title} walkthrough | Parit Bhardwaj`,
  description,
  alternates: { canonical: "/work/wareflow" },
  openGraph: { title: `${title} walkthrough`, description, url: "/work/wareflow", siteName: "Parit Bhardwaj", type: "video.other" },
  twitter: { card: "summary_large_image", title: `${title} walkthrough`, description, creator: "@whynotparit" },
};

export default function WareFlow() {
  return (
    <main className="px-5 pt-10 pb-24 sm:px-8">
      <Link
        href="/#work"
        aria-label="Back to work"
        className="inline-grid size-9 place-items-center rounded-lg border border-rail bg-(--btn-bg) text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-4" aria-hidden />
      </Link>
      <header className="mt-10 border-b border-dashed border-rail pb-8">
        <h1 className="font-serif text-5xl leading-none tracking-tight">{title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>
      </header>
      <section className="mt-8">
        <Player name={title} slug="wareflow" />
      </section>
    </main>
  );
}
