import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://paritbhardwaj.in", lastModified: new Date() },
    { url: "https://paritbhardwaj.in/blog/hipaa-guide-for-software-engineers", lastModified: "2026-12-23" },
    { url: "https://paritbhardwaj.in/work/molle", lastModified: "2026-12-20" },
    { url: "https://paritbhardwaj.in/work/wareflow", lastModified: "2026-12-20" },
  ];
}
