import all from "./posts.json";

export type Post = (typeof all)[number];

/** A post appears on its date, Vietnam time. In development all appear. */
export function isLive(post: Pick<Post, "date">, now: Date) {
  return now >= new Date(`${post.date}T00:00:00+07:00`);
}

export function livePosts(now = new Date()): Post[] {
  const posts = process.env.NODE_ENV === "development" ? all : all.filter((p) => isLive(p, now));
  return posts.toSorted((a, b) => b.date.localeCompare(a.date));
}

export const day = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
