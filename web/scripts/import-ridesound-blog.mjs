/**
 * Copies the Ride Sound articles and charts from the app's repo into the site.
 *
 *   node scripts/import-ridesound-blog.mjs /path/to/ride-sound
 *
 * Edit the .md files in the app's docs/marketing/blog, never posts.json. This repo is public, so an article with a
 * `hold:` line is left out of it. Charts only a held article uses are left out too.
 */
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const from = process.argv[2];
if (!from) throw new Error("usage: node scripts/import-ridesound-blog.mjs /path/to/ride-sound");
const marketing = path.join(from, "docs/marketing");
const web = path.resolve(import.meta.dirname, "..");

const all = readdirSync(path.join(marketing, "blog"))
  .filter((f) => f.endsWith(".md"))
  .sort()
  .map((file) => {
    const text = readFileSync(path.join(marketing, "blog", file), "utf8");
    const parts = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
    if (!parts) throw new Error(`${file}: no front matter`);
    const post = { title: "", slug: "", date: "", description: "", hold: "", body: parts[2].trim() };
    for (const line of parts[1].split("\n")) {
      const [, key, value] = /^(\w+): (.*)$/.exec(line) ?? [];
      if (!(key in post) || key === "body") throw new Error(`${file}: unknown line "${line}"`);
      post[key] = value.replace(/^"(.*)"$/, "$1");
    }
    for (const key of ["title", "slug", "date", "description"]) if (!post[key]) throw new Error(`${file}: no ${key}`);
    return post;
  });

for (const { slug, body } of all)
  for (const [, to] of body.matchAll(/\]\(\/ridesound\/blog\/([\w-]+)\)/g))
    if (!all.some((p) => p.slug === to)) throw new Error(`${slug}: link to unknown article ${to}`);

const held = all.filter((p) => p.hold).map((p) => p.slug);
const posts = all.filter((p) => !p.hold).map(({ title, slug, date, description, body }) => ({ title, slug, date, description, body }));
writeFileSync(path.join(web, "src/app/ridesound/blog/posts.json"), JSON.stringify(posts, null, 2) + "\n");
const images = path.join(web, "public/ridesound/blog");
mkdirSync(images, { recursive: true });
for (const f of readdirSync(path.join(marketing, "charts")).filter((f) => posts.some((p) => p.body.includes(`/blog/${f}`)))) copyFileSync(path.join(marketing, "charts", f), path.join(images, f));
console.log(`${posts.length} posts. On hold: ${held.join(", ") || "none"}`);
