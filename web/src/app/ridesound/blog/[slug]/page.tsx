import type { Metadata } from "next";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SoundDemo } from "../../sound-demo";
import styles from "../blog.module.css";
import { Frame } from "../frame";
import { parse, type Inline } from "../markdown";
import { day, livePosts } from "../posts";

type Props = { params: Promise<{ slug: string }> };

async function find({ params }: Props) {
  await connection();
  const { slug } = await params;
  const post = livePosts().find((p) => p.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, description, slug, date } = await find(props);
  return {
    title,
    description,
    alternates: { canonical: `/ridesound/blog/${slug}` },
    openGraph: { title, description, type: "article", publishedTime: date, images: ["/ridesound/launch.jpg"] },
    twitter: { card: "summary_large_image" },
  };
}

/** A link to an article that is not out yet is shown as plain text. */
function Text({ parts, live }: { parts: Inline[]; live: Set<string> }) {
  return parts.map(({ text, bold, href }, i) => {
    const slug = href?.match(/^\/ridesound\/blog\/(.+)$/)?.[1];
    const words = bold ? <strong>{text}</strong> : text;
    if (!href || (slug && !live.has(slug))) return <span key={i}>{words}</span>;
    return href.startsWith("/") ? <Link key={i} href={href}>{words}</Link> : <a key={i} href={href}>{words}</a>;
  });
}

export default async function PostPage(props: Props) {
  const post = await find(props);
  const live = new Set(livePosts().map((p) => p.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: "Nguyễn Văn Cao", url: "https://kaobuilder.com" },
    mainEntityOfPage: `https://kaobuilder.com/ridesound/blog/${post.slug}`,
  };
  return (
    <Frame
      top={
        <>
          <h1>{post.title}</h1>
          <time dateTime={post.date}>{day(post.date)}</time>
        </>
      }
    >
      <main className={`${styles.column} ${styles.article}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {parse(post.body).map((block, i) => {
          switch (block.type) {
            case "h2":
              return <h2 key={i}><Text parts={block.content} live={live} /></h2>;
            case "p":
              return <p key={i}><Text parts={block.content} live={live} /></p>;
            case "ul":
            case "ol": {
              const List = block.type;
              return <List key={i}>{block.items.map((item, j) => <li key={j}><Text parts={item} live={live} /></li>)}</List>;
            }
            case "table":
              return (
                <div key={i} className={styles.table} tabIndex={0} role="region" aria-label="Table">
                  <table>
                    <thead>
                      <tr>{block.head.map((c, j) => <th key={j} scope="col"><Text parts={c} live={live} /></th>)}</tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, j) => (
                        <tr key={j}>{row.map((c, k) => <td key={k}><Text parts={c} live={live} /></td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            case "image":
              return <Image key={i} src={block.src} alt={block.alt} width={1500} height={820} sizes="(max-width: 760px) 100vw, 720px" />;
            case "demo":
              return <SoundDemo key={i} />;
          }
        })}
      </main>
    </Frame>
  );
}
