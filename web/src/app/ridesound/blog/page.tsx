import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { Frame } from "./frame";
import styles from "./blog.module.css";
import { day, livePosts } from "./posts";

const title = "Hearing music in noisy places: articles from Ride Sound";
const description = "Settings, measurements and plain answers for music that gets lost on a bus, a street or a motorbike.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ridesound/blog" },
  openGraph: { title, description, type: "website", images: ["/ridesound/launch.jpg"] },
  twitter: { card: "summary_large_image" },
};

export default async function BlogPage() {
  await connection(); // posts appear on their date, so read the clock on every visit
  const posts = livePosts();
  return (
    <Frame top={<h1>Hearing music in noisy places</h1>}>
      <main className={`${styles.column} ${styles.list}`}>
        {posts.length === 0 && <p>The first article is on its way.</p>}
        {posts.map((post) => (
          <article key={post.slug}>
            <h2>
              <Link href={`/ridesound/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.description}</p>
            <time dateTime={post.date}>{day(post.date)}</time>
          </article>
        ))}
      </main>
    </Frame>
  );
}
