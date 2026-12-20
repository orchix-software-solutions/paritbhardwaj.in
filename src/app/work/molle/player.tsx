"use client";

import { MediaPlayer, MediaProvider, Poster } from "@vidstack/react";
import { DefaultVideoLayout, defaultLayoutIcons } from "@vidstack/react/player/layouts/default";
import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/video.css";

// Vidstack's default layout: controls, keyboard shortcuts, fullscreen, PiP, playback speed.
export default function Player() {
  return (
    <MediaPlayer
      title="Molle: complete product walkthrough"
      src={{ src: "/work/molle-walkthrough.mp4", type: "video/mp4" }}
      aspectRatio="1920/1248"
      playsInline
      className="overflow-hidden rounded-xl border border-rail"
    >
      <MediaProvider>
        <Poster className="vds-poster" src="/work/molle-walkthrough.jpg" alt="Molle walkthrough" />
      </MediaProvider>
      <DefaultVideoLayout icons={defaultLayoutIcons} />
    </MediaPlayer>
  );
}
