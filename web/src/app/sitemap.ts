import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { livePosts } from "./ridesound/blog/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const at = (path: string) => `https://kaobuilder.com${path}`;
  return [
    { url: at("/") },
    { url: at("/ridesound") },
    { url: at("/ridesound/blog") },
    ...livePosts().map((p) => ({ url: at(`/ridesound/blog/${p.slug}`), lastModified: p.date })),
  ];
}
