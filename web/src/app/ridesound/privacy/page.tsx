import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import styles from "../../leaf/leaf.module.css";
import { EMAIL } from "../../links";

export const metadata: Metadata = {
  title: "Privacy policy — Ride Sound",
  description: "Ride Sound collects no data. Your music is changed on your phone and never leaves it.",
};

export default function RideSoundPrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className={`shell ${styles.main}`}>
        <header className={styles.masthead}>
          <h1 className={styles.title}>Privacy policy</h1>
          <p className={styles.lede}>
            <Link href="/ridesound">Ride Sound</Link>
          </p>
        </header>

        <section className={styles.section}>
          <h2>The short version</h2>
          <p>
            Ride Sound collects no data. It has no account, no ads, no analytics and no tracking. The only thing it
            contacts is your phone&apos;s app store, to check whether you unlocked the app.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Your music</h2>
          <p>
            Ride Sound changes the sound your phone is playing, on the phone, as it plays. It does not record, save or
            send that sound, and it keeps no list of what you listen to.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Permissions</h2>
          <p>
            On Android, Ride Sound may show a notification while it is on, so you can change mode without opening the
            app. On iPhone, the system may ask about the microphone the first time you use Ride Sound as an output. The
            app never listens to the microphone.
          </p>
        </section>

        <section className={styles.section}>
          <h2>What is kept on your phone</h2>
          <p>
            Your chosen mode and level, how many free minutes you used today, and whether the app is unlocked. If your
            phone makes a backup, Google or Apple may include these in it under your own account. I have no access to
            it. Deleting the app removes them.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Purchases</h2>
          <p>
            Google Play or the App Store handles the payment and does not share your payment details with me.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Children</h2>
          <p>Ride Sound does not collect personal information from anyone, including children.</p>
        </section>

        <section className={styles.section}>
          <h2>Changes and contact</h2>
          <p>
            If this policy changes, the new version will be on this page. Questions:{" "}
            <a href={`mailto:${EMAIL}?subject=Ride%20Sound%20privacy`}>{EMAIL}</a>.
          </p>
        </section>

        <p className={styles.updated}>Last updated: 1 January 2027</p>
      </main>
      <SiteFooter />
    </>
  );
}
