"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

// Like button with a count shared by every visitor (see api/likes). One like per browser.
export default function Likes({ slug, className = "" }: { slug: string; className?: string }) {
  const [state, setState] = useState<{ count: number; liked: boolean } | null>(null);

  useEffect(() => {
    fetch(`/api/likes/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setState)
      .catch(() => {});
  }, [slug]);

  async function like() {
    if (!state || state.liked) return;
    setState({ count: state.count + 1, liked: true }); // show it at once, then take the server's number
    try {
      const r = await fetch(`/api/likes/${slug}`, { method: "POST" });
      if (r.ok) setState(await r.json());
      else setState(state);
    } catch {
      setState(state);
    }
  }

  return (
    <button
      type="button"
      onClick={like}
      disabled={!state || state.liked}
      aria-pressed={state?.liked ?? false}
      aria-label={state?.liked ? `Liked. ${state.count} likes` : `Like this article. ${state?.count ?? 0} likes`}
      className={`inline-flex items-center gap-1.5 text-xs text-muted tabular-nums transition-colors enabled:cursor-pointer enabled:hover:text-fg ${className}`}
    >
      <Heart className={`size-3.5 ${state?.liked ? "fill-[#e8823a] text-[#e8823a]" : ""}`} aria-hidden />
      {/* keeps its width while the count loads, so the row does not shift */}
      <span className="min-w-[1ch]">{state?.count ?? ""}</span>
    </button>
  );
}
