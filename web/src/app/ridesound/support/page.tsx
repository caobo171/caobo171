import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import styles from "../../leaf/leaf.module.css";
import { EMAIL } from "../../links";

export const metadata: Metadata = {
  title: "Support — Ride Sound",
  description: "Help and contact for Ride Sound.",
};

const answers = [
  {
    q: "Android: the sound does not change",
    a: "Check that Ride Sound is on, then stop your music and play it again. If nothing changes, set “Works on” to “Whole phone”. Turn off Wavelet or any other equalizer, because two of them fight over the same sound.",
  },
  {
    q: "Android: it stops after a while",
    a: "Some phones close apps to save battery. In your phone’s settings, open Ride Sound, then Battery, and allow it to run in the background.",
  },
  {
    q: "iPhone: Ride Sound is not in the list of outputs",
    a: "You need iOS 27 or later. Open Ride Sound once, then play a song, open Control Center and tap the output button on the music card.",
  },
  {
    q: "iPhone: there is no sound",
    a: "Choose your headphones in the same list and your music goes back to normal. In Spotify, turn off Canvas. After you restart your iPhone, choose Ride Sound again.",
  },
  {
    q: "I changed phones or reinstalled the app",
    a: "Tap Unlock, then Restore purchase, with the same Google or Apple account you paid with. A purchase on Android does not unlock the iPhone app, or the other way round.",
  },
  {
    q: "I want a refund",
    a: "Google and Apple handle refunds. Ask in your order history on Google Play, or at reportaproblem.apple.com.",
  },
];

export default function RideSoundSupportPage() {
  return (
    <>
      <SiteHeader />
      <main className={`shell ${styles.main}`}>
        <header className={styles.masthead}>
          <h1 className={styles.title}>Support</h1>
          <p className={styles.lede}>
            <Link href="/ridesound">Ride Sound</Link>
          </p>
        </header>

        <section className={styles.section}>
          <h2>Contact</h2>
          <p>
            Email <a href={`mailto:${EMAIL}?subject=Ride%20Sound`}>{EMAIL}</a>. Tell me your phone, your headphones and
            the music app you use.
          </p>
        </section>

        {answers.map(({ q, a }) => (
          <section key={q} className={styles.section}>
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
