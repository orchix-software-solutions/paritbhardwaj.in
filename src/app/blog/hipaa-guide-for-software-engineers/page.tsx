import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Likes from "../../likes";
import { html, wordCount } from "./content";

const path = "/blog/hipaa-guide-for-software-engineers";
const url = `https://paritbhardwaj.in${path}`;
const title = "The Complete HIPAA Guide for Software Engineers";
const description =
  "HIPAA explained in plain words for engineers: PHI, the three rules, BAAs, breaches, and the 12 habits that cover the engineering side.";
const published = "2026-12-13";
const modified = "2026-12-23";
const minutes = Math.round(wordCount / 220);

// og:image and twitter:image come from opengraph-image.png / twitter-image.png in this folder
export const metadata: Metadata = {
  title: `${title} | Parit Bhardwaj`,
  description,
  keywords: ["HIPAA", "HIPAA for developers", "PHI", "BAA", "HITECH", "healthcare software", "audit logging", "de-identification"],
  authors: [{ name: "Parit Bhardwaj", url: "https://paritbhardwaj.in" }],
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "article",
    siteName: "Parit Bhardwaj",
    locale: "en_US",
    publishedTime: published,
    modifiedTime: modified,
    authors: ["Parit Bhardwaj"],
    tags: ["HIPAA", "Healthcare", "Software Engineering", "Security"],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@whynotparit" },
};

// Article schema: lets search engines show the post with its author and date.
const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  url,
  mainEntityOfPage: url,
  image: `${url}/opengraph-image.png`,
  datePublished: published,
  dateModified: modified,
  wordCount,
  inLanguage: "en",
  author: { "@type": "Person", name: "Parit Bhardwaj", url: "https://paritbhardwaj.in" },
  publisher: { "@type": "Person", name: "Parit Bhardwaj", url: "https://paritbhardwaj.in" },
};

export default function Post() {
  return (
    <main className="px-5 pt-10 pb-24 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link
        href="/#articles"
        aria-label="Back to articles"
        className="inline-grid size-9 place-items-center rounded-lg border border-rail bg-(--btn-bg) text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-4" aria-hidden />
      </Link>
      <article>
        <header className="mt-10 border-b border-dashed border-rail pb-8">
          <h1 className="font-serif text-5xl leading-none tracking-tight text-balance">{title}</h1>
          <p className="mt-5 text-xs text-muted">
            <time dateTime={published}>13 December 2026</time> · {minutes} min read
          </p>
        </header>
        {/* own content, converted from Markdown at write time (see content.ts) */}
        <div className="post" dangerouslySetInnerHTML={{ __html: html }} />
        <footer className="mt-14 flex items-center justify-between border-t border-dashed border-rail pt-6">
          <span className="text-xs text-muted">Found this useful?</span>
          <Likes slug="hipaa-guide-for-software-engineers" />
        </footer>
      </article>
    </main>
  );
}
