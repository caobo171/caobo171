import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { inline, parse } from "./markdown";
import { isLive } from "./posts";
import posts from "./posts.json";

describe("posts", () => {
  it("appear on their date in Vietnam, and not before", () => {
    const post = { date: "2027-01-05" };
    expect(isLive(post, new Date("2027-01-04T16:59:59Z"))).toBe(false);
    expect(isLive(post, new Date("2027-01-04T17:00:00Z"))).toBe(true);
  });

  it("have different addresses", () => {
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
  });

  it.each(posts)("$slug can be read, and its images exist", (post) => {
    const blocks = parse(post.body);
    const parts = blocks.flatMap((b) =>
      b.type === "h2" || b.type === "p" ? b.content
      : b.type === "ul" || b.type === "ol" ? b.items.flat()
      : b.type === "table" ? [...b.head, ...b.rows.flat()].flat()
      : [],
    );
    for (const { href } of parts) {
      // The import checks that linked articles exist; some are not out yet and show as plain text.
      if (href) expect(href).toMatch(/^https?:\/\/|^\/ridesound(\/support|\/blog\/[\w-]+)?$/);
    }
    for (const b of blocks) {
      if (b.type === "image") expect(existsSync(`public${b.src}`)).toBe(true);
      if (b.type === "table") for (const row of b.rows) expect(row).toHaveLength(b.head.length);
    }
  });
});

describe("inline", () => {
  it("reads links, bold and both together", () => {
    expect(inline("a **b** [c](/d) **[e](/f)**.")).toEqual([
      { text: "a " }, { text: "b", bold: true }, { text: " " }, { text: "c", href: "/d" }, { text: " " },
      { text: "e", href: "/f", bold: true }, { text: "." },
    ]);
  });
});
