import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import { EMAIL } from "../../links";
import styles from "../leaf.module.css";

export const metadata: Metadata = {
  title: "Privacy policy — Leaf: Paper PDF Reader",
  description: "Leaf collects no data. Your PDFs stay on your device.",
};

export default function LeafPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className={`shell ${styles.main}`}>
        <header className={styles.masthead}>
          <h1 className={styles.title}>Privacy policy</h1>
          <p className={styles.lede}>
            <Link href="/leaf">Leaf: Paper PDF Reader</Link>
          </p>
        </header>

        <section className={styles.section}>
          <h2>The short version</h2>
          <p>
            Leaf collects no data. It has no account, no ads, no analytics and
            no tracking, and it makes no network requests.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Your books</h2>
          <p>
            The PDFs you import are copied into the app&apos;s own storage on
            your device. They are never uploaded anywhere. Your reading
            position, markers and settings are stored on your device too.
            Deleting a book in Leaf removes its copy, and deleting the app
            removes everything.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Backups</h2>
          <p>
            If you back up your device with iCloud or a computer, Apple may
            include Leaf&apos;s files in that backup under your own Apple
            account. I have no access to it.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Purchases</h2>
          <p>
            Leaf is bought through the App Store. Apple handles the payment and
            does not share your payment details with me.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Children</h2>
          <p>
            Leaf does not collect personal information from anyone, including
            children.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Changes and contact</h2>
          <p>
            If this policy changes, the new version will be posted on this
            page. Questions: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </section>

        <p className={styles.updated}>Last updated: 24 December 2026</p>
      </main>
      <SiteFooter />
    </>
  );
}
