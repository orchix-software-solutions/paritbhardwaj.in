"use client";

import { MediaPlayer, MediaProvider, Poster } from "@vidstack/react";
import { DefaultVideoLayout, defaultLayoutIcons } from "@vidstack/react/player/layouts/default";
import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/video.css";

// Vidstack's default layout: controls, keyboard shortcuts, fullscreen, PiP, playback speed.
export default function Player({ name, slug }: { name: string; slug: string }) {
  return (
    <MediaPlayer
      title={`${name}: complete product walkthrough`}
      src={{ src: `/work/${slug}-walkthrough.mp4`, type: "video/mp4" }}
      aspectRatio="1920/1248"
      playsInline
      className="site-player"
    >
      <MediaProvider>
        <Poster className="vds-poster" src={`/work/${slug}-walkthrough.jpg`} alt={`${name} walkthrough`} />
      </MediaProvider>
      <DefaultVideoLayout icons={defaultLayoutIcons} />
    </MediaPlayer>
  );
}
