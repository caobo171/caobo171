import { Overpass } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { EMAIL } from "../../links";
import landing from "../landing.module.css";
import { GOOGLE_PLAY_URL, Stores } from "../stores";
import styles from "./blog.module.css";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-ride", display: "swap" });

/** The yellow top and bottom every blog page shares. */
export function Frame({ top, children }: { top: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`${landing.page} ${overpass.variable}`}>
      <header className={styles.top}>
        <div className={styles.column}>
          <nav className={styles.crumbs} aria-label="Ride Sound">
            <Link className={landing.brand} href="/ridesound">
              <Image src="/ridesound/icon.png" alt="" width={40} height={40} />
              Ride Sound
            </Link>
            <Link href="/ridesound/blog">Articles</Link>
          </nav>
          {top}
        </div>
      </header>
      {children}
      <footer className={landing.close}>
        <div className={styles.column}>
          <h2>Hear the song, not just the road</h2>
          <p className={landing.lede}>
            Ride Sound changes how your music app sounds, so you still hear it over traffic. Free for 20 minutes a day.
          </p>
          <Stores />
          {GOOGLE_PLAY_URL === null && (
            <p className={landing.small}>
              Have an Android phone?{" "}
              <a href={`mailto:${EMAIL}?subject=Test%20Ride%20Sound%20on%20Android`}>Write to me to test it early</a>.
            </p>
          )}
          <nav aria-label="More">
            <Link href="/ridesound">About the app</Link>
            <Link href="/ridesound/support">Support</Link>
            <Link href="/ridesound/privacy">Privacy policy</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
