import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import { EMAIL } from "../../links";
import styles from "../leaf.module.css";

export const metadata: Metadata = {
  title: "Support — Leaf: Paper PDF Reader",
  description: "Help and contact for Leaf: Paper PDF Reader.",
};

export default function LeafSupportPage() {
  return (
    <>
      <SiteHeader />
      <main className={`shell ${styles.main}`}>
        <header className={styles.masthead}>
          <h1 className={styles.title}>Support</h1>
          <p className={styles.lede}>
            <Link href="/leaf">Leaf: Paper PDF Reader</Link>
          </p>
        </header>

        <section className={styles.section}>
          <h2>Contact</h2>
          <p>
            Email <a href={`mailto:${EMAIL}?subject=Leaf`}>{EMAIL}</a>. I read
            every message and usually reply within two working days. If
            something is broken, tell me your device, your iOS version and what
            you did just before.
          </p>
        </section>

        <section className={styles.section}>
          <h2>How do I add a PDF?</h2>
          <p>
            Tap + on the desk and pick a file, or open a PDF in another app,
            tap Share and choose Leaf.
          </p>
        </section>

        <section className={styles.section}>
          <h2>How do I turn pages?</h2>
          <p>
            Drag a page from its edge to curl it over, or tap the left or right
            side of the page. Tap the middle of the page to show the controls.
          </p>
        </section>

        <section className={styles.section}>
          <h2>How do markers work?</h2>
          <p>
            Tap the bookmark button to put a ribbon on the page. Its coloured
            tab sticks out of the edge of the book; tap a tab to open that
            page.
          </p>
        </section>

        <section className={styles.section}>
          <h2>How do I jump to a far-away page?</h2>
          <p>
            Use Thumb through: slide along the edge of the book and let go. It
            opens close to where you stopped, like a real book. You can also
            open the 3D book and choose a page or a marker there.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Can I change the text size or the paper?</h2>
          <p>
            Yes. The AA button makes the text larger or smaller, or returns to
            the original page. Paper, reading light and sound are in the
            settings button next to it.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Where are my books stored?</h2>
          <p>
            On your device only. See the{" "}
            <Link href="/leaf/privacy">privacy policy</Link>.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Refunds</h2>
          <p>
            Purchases are handled by Apple. Request a refund at{" "}
            <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
