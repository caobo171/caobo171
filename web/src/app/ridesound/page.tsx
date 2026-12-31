import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { EMAIL } from "../links";
import { Film } from "./film";
import styles from "./landing.module.css";
import { ModeIcon } from "./mode-icon";
import { modes, type Mode } from "./modes";
import { SoundDemo } from "./sound-demo";

// Overpass comes from the lettering on highway signs, made to be read at speed.
const overpass = Overpass({
  subsets: ["latin"],
  variable: "--font-ride",
  display: "swap",
});

// Set each one to its store link once that store approves the app.
const GOOGLE_PLAY_URL: string | null = null;
const APP_STORE_URL: string | null = null;

const description =
  "Ride Sound changes the sound of your music app so you still hear the song over wind, engines and traffic. For Android and iPhone.";

export const metadata: Metadata = {
  title: "Ride Sound: hear your music over the road",
  description,
  alternates: { canonical: "/ridesound" },
  openGraph: {
    title: "Ride Sound: hear your music over the road",
    description,
    type: "website",
    images: ["/ridesound/launch.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#d7ff3e" };

function Stores() {
  return (
    <ul className={styles.stores}>
      {[
        { store: "Google Play", href: GOOGLE_PLAY_URL },
        { store: "the App Store", href: APP_STORE_URL },
      ].map(({ store, href }) => (
        <li key={store}>
          {href ? <a href={href}>Get it on {store}</a> : <span>Coming to {store}</span>}
        </li>
      ))}
    </ul>
  );
}

/** The mode's equalizer curve, from the same numbers the app uses. */
function Curve({ mode }: { mode: Mode }) {
  const x = (i: number) => 6 + (i * 288) / (mode.eq.length - 1);
  const y = (db: number) => 26 - db * 3.4;
  const points = mode.eq.map((db, i) => `${x(i)},${y(db)}`).join(" ");
  return (
    <svg className={styles.curve} viewBox="0 0 300 84" role="img" aria-label={`Sound curve for ${mode.name}`}>
      <line x1="6" x2="294" y1={y(0)} y2={y(0)} />
      <polyline points={points} />
    </svg>
  );
}

const questions = [
  {
    q: "Does it cancel noise?",
    a: "No. The road stays as loud as it is, and you should still hear it. Ride Sound changes the music, so less of it hides behind the noise.",
  },
  {
    q: "Which music apps does it work with?",
    a: "It is made for YouTube Music, Spotify and other music apps. On Android a few apps do not tell the phone when they play. For those, switch Ride Sound to “Whole phone”.",
  },
  {
    q: "Which phones?",
    a: "Android 9 or later, and iPhone with iOS 27 or later. Older iPhones do not let one app change the sound of another.",
  },
  {
    q: "What happens after the 20 free minutes?",
    a: "Your music keeps playing, without Ride Sound. The 20 minutes come back the next day. Only time with music playing counts.",
  },
  {
    q: "Do I pay twice for Android and iPhone?",
    a: "Yes. Google and Apple keep purchases apart, so each store needs its own.",
  },
  {
    q: "Can it hurt my ears?",
    a: "It lifts quiet parts and holds loud peaks down. You still set the volume, so set it before you leave and keep it low enough to hear a car behind you.",
  },
  {
    q: "What does it know about me?",
    a: "Nothing. No account, no ads, no tracking. The sound is changed on your phone and never leaves it.",
  },
];

export default function RideSoundPage() {
  return (
    <div className={`${styles.page} ${overpass.variable}`}>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.brand}>
            <Image src="/ridesound/icon.png" alt="" width={48} height={48} priority />
            Ride Sound
          </p>
          <div className={styles.heroGrid}>
            <div>
              <h1>Hear the song, not just the road</h1>
              <p className={styles.lede}>
                Ride Sound changes how your music app sounds, so voices and guitars get through wind, engines and
                traffic.
              </p>
              <Stores />
              <p className={styles.small}>Free for 20 minutes a day. One payment to unlock.</p>
            </div>
            <SoundDemo />
          </div>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.filmSection}`} aria-label="Film">
          <Film />
        </section>

        <section className={`${styles.wrap} ${styles.modes}`}>
          <h2>Tell it where you are</h2>
          <p className={styles.intro}>
            Each place hides a different part of the song. The line shows what Ride Sound does about it, from deep bass
            on the left to hiss on the right.
          </p>
          <ul>
            {modes.map((m) => (
              <li key={m.id}>
                <h3>
                  <ModeIcon id={m.id} />
                  {m.name}
                </h3>
                <p>{m.text}</p>
                <Curve mode={m} />
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.setup}>
          <div className={styles.wrap}>
            <h2>Keep your music app</h2>
            <div className={styles.phones}>
              <div>
                <div className={styles.phone}>
                  <Image
                    src="/ridesound/android-home.jpg"
                    alt="Ride Sound on Android, turned on in Motorbike mode"
                    width={720}
                    height={1467}
                    sizes="(max-width: 760px) 60vw, 260px"
                  />
                </div>
                <div>
                  <h3>On Android</h3>
                  <ol>
                    <li>Tap the big button.</li>
                    <li>Choose where you are.</li>
                    <li>Play your music as usual.</li>
                  </ol>
                  <p>Change mode from the notification, without opening the app.</p>
                </div>
              </div>
              <div>
                <div className={styles.phone}>
                  <Image
                    src="/ridesound/iphone-demo.jpg"
                    alt="Ride Sound on iPhone, playing its before and after demo"
                    width={720}
                    height={1565}
                    sizes="(max-width: 760px) 60vw, 260px"
                  />
                </div>
                <div>
                  <h3>On iPhone</h3>
                  <ol>
                    <li>Play a song and open Control Center.</li>
                    <li>Tap the output button on the music card.</li>
                    <li>Choose Ride Sound.</li>
                  </ol>
                  <p>It plays on through the headphones you already have on.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.faq}`}>
          <h2>Questions</h2>
          <div>
            {questions.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.close}>
        <div className={styles.wrap}>
          <h2>Try it on your next ride</h2>
          <p className={styles.lede}>
            Everything in the app is free for 20 minutes a day. Unlock it once and it is yours. No subscription.
          </p>
          <Stores />
          <nav aria-label="Ride Sound">
            <Link href="/ridesound/support">Support</Link>
            <Link href="/ridesound/privacy">Privacy policy</Link>
            <a href={`mailto:${EMAIL}?subject=Ride%20Sound`}>{EMAIL}</a>
            <Link href="/">Made by Cao Nguyen</Link>
          </nav>
          <p className={styles.small}>
            Ride Sound is an independent app. It is not made or endorsed by Google, Apple, YouTube Music or Spotify. Follow
            the rules on headphones where you ride.
          </p>
        </div>
      </footer>
    </div>
  );
}
