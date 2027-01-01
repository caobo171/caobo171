/** The small part of Markdown the articles use. Anything else throws, so a typo fails a test and not a reader. */
export type Inline = { text: string; bold?: boolean; href?: string };
export type Block =
  | { type: "h2" | "p"; content: Inline[] }
  | { type: "ul" | "ol"; items: Inline[][] }
  | { type: "table"; head: Inline[][]; rows: Inline[][][] }
  | { type: "image"; alt: string; src: string }
  | { type: "demo" };

export function inline(text: string): Inline[] {
  const out: Inline[] = [];
  const token = /\*\*\[([^\]]+)\]\(([^)\s]+)\)\*\*|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let from = 0;
  for (const m of text.matchAll(token)) {
    if (m.index > from) out.push({ text: text.slice(from, m.index) });
    if (m[1]) out.push({ text: m[1], href: m[2], bold: true });
    else if (m[3]) out.push({ text: m[3], bold: true });
    else out.push({ text: m[4], href: m[5] });
    from = m.index + m[0].length;
  }
  if (from < text.length) out.push({ text: text.slice(from) });
  for (const part of out) if (/\*\*|\]\(/.test(part.text)) throw new Error(`Unread Markdown: ${part.text}`);
  return out;
}

const cells = (row: string) => row.slice(1, -1).split("|").map((c) => inline(c.trim()));

export function parse(markdown: string): Block[] {
  return markdown.split(/\n{2,}/).map((chunk): Block => {
    const lines = chunk.trim().split("\n");
    const first = lines[0];
    if (chunk.trim() === "{{demo}}") return { type: "demo" };
    const image = /^!\[([^\]]+)\]\((\S+)\)$/.exec(chunk.trim());
    if (image) return { type: "image", alt: image[1], src: image[2] };
    if (first.startsWith("## ") && lines.length === 1) return { type: "h2", content: inline(first.slice(3)) };
    if (lines.every((l) => l.startsWith("- "))) return { type: "ul", items: lines.map((l) => inline(l.slice(2))) };
    if (lines.every((l) => /^\d+\. /.test(l)))
      return { type: "ol", items: lines.map((l) => inline(l.replace(/^\d+\. /, ""))) };
    if (lines.every((l) => l.startsWith("|") && l.endsWith("|")) && /^[|\s-]+$/.test(lines[1] ?? ""))
      return { type: "table", head: cells(first), rows: lines.slice(2).map(cells) };
    if (/^(#|- |\d+\. |\||!|>|```|\{\{)/.test(first)) throw new Error(`Unread Markdown: ${first}`);
    return { type: "p", content: inline(lines.join(" ")) };
  });
}
