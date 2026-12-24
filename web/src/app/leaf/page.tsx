import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import styles from "./leaf.module.css";

export const metadata: Metadata = {
  title: "Leaf: Paper PDF Reader",
  description:
    "Leaf turns any PDF into a book on real paper: pages that curl, rustle and land under your finger.",
};

export default function LeafPage() {
  return (
    <>
      <SiteHeader />
      <main className={`shell ${styles.main}`}>
        <header className={styles.masthead}>
          <h1 className={styles.title}>Leaf: Paper PDF Reader</h1>
          <p className={styles.lede}>Your PDFs as real paper books.</p>
        </header>

        <section className={styles.section}>
          <p>
            Leaf is an app for iPhone and iPad. Open any PDF and it becomes a
            bound book on textured paper. Pages curl under your finger, rustle
            as you move them and land with a soft pat.
          </p>
          <ul>
            <li>Ribbon markers that stay on the page and stick out of the edge</li>
            <li>Thumb through the edge to open the book near the page you have in mind</li>
            <li>The whole book in 3D, open it anywhere</li>
            <li>Eight papers, from newsprint to night, and a warm reading light</li>
            <li>Resizable text, and a two-page spread on wide screens</li>
          </ul>
          <p>
            Your books stay on your device. There is no account, no ads and no
            tracking.
          </p>
          <ul className={styles.links}>
            <li>
              <Link href="/leaf/support">Support</Link>
            </li>
            <li>
              <Link href="/leaf/privacy">Privacy policy</Link>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
