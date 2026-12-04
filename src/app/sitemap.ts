import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://paritbhardwaj.in", lastModified: new Date() }];
}
