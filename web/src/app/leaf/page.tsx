import type { Metadata } from "next";
import { Literata } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { PaperPicker } from "./paper-picker";
import styles from "./landing.module.css";

// Literata was drawn for reading books on screens, which is what Leaf is for.
const literata = Literata({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-leaf",
  display: "swap",
});

// Set to the App Store link once Apple approves version 1.0.
const APP_STORE_URL: string | null = null;

export const metadata: Metadata = {
  title: "Leaf: Paper PDF Reader",
  description:
    "Leaf turns any PDF into a bound book on real paper. Pages curl, rustle and land under your finger. For iPhone and iPad.",
  openGraph: {
    title: "Leaf: Paper PDF Reader",
    description:
      "Any PDF becomes a bound book on real paper. For iPhone and iPad.",
    type: "website",
    images: ["/leaf/05-page-turn.jpg"],
  },
};

function Phone({
  src,
  alt,
  priority,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`${styles.phone} ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        width={718}
        height={1560}
        sizes="(max-width: 720px) 70vw, 320px"
        priority={priority}
      />
    </div>
  );
}

function GetLeaf() {
  if (APP_STORE_URL) {
    return (
      <a className={styles.buy} href={APP_STORE_URL}>
        Get Leaf on the App Store
      </a>
    );
  }
  return <p className={styles.soon}>In review at Apple. On the App Store soon.</p>;
}

const features = [
  {
    title: "Your PDFs, bound and shelved",
    body: "Import a PDF from Files and it lands on your desk as a hardback, with a cover, a spine and a ribbon showing how far in you are.",
    src: "/leaf/01-desk.jpg",
    alt: "The Leaf desk with three bound books and their reading progress",
  },
  {
    title: "Ribbons that stay in the book",
    body: "Drop a marker and it stays on the page and sticks out of the edge, in its own colour. Pull one to go straight back to it.",
    src: "/leaf/02-reading.jpg",
    alt: "A page of Pride and Prejudice with an orange ribbon marker and coloured tabs on the edge",
  },
  {
    title: "Open it about there",
    body: "You know the passage is roughly two thirds in. Slide along the edge of the book and let go. You land close, then turn a few pages, the way you do with a real one.",
    src: "/leaf/04-thumb-through.jpg",
    alt: "The thumb-through strip showing the edge of the book around page 244",
  },
  {
    title: "Pick the whole book up",
    body: "See the book in 3D, with every marker sticking out of it. Turn it around, thumb the edge and open it anywhere.",
    src: "/leaf/06-book-3d.jpg",
    alt: "A 3D open book with ribbon markers, ready to open at page 251",
  },
];

export default function LeafPage() {
  return (
    <div className={`${literata.variable} ${styles.page}`}>
      <header className={styles.hero}>
        <span className={styles.ribbon} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <Image
              className={styles.icon}
              src="/leaf/icon.png"
              alt=""
              width={88}
              height={88}
              priority
            />
            <p className={styles.name}>Leaf</p>
            <h1 className={styles.headline}>
              Read your PDFs like the books they are.
            </h1>
            <p className={styles.lede}>
              Leaf puts any PDF on real paper. Pages curl under your finger,
              rustle as they move and land with a soft pat. For iPhone and
              iPad.
            </p>
            <GetLeaf />
            <p className={styles.price}>
              $12, once. No subscription, no account.
            </p>
          </div>
          <div className={styles.heroShots}>
            <Phone
              className={styles.shotBack}
              src="/leaf/02-reading.jpg"
              alt="A book page in Leaf with a ribbon marker"
            />
            <Phone
              className={styles.shotFront}
              src="/leaf/05-page-turn.jpg"
              alt="A paper page curling over as it is turned in Leaf"
              priority
            />
          </div>
        </div>
      </header>

      <main>
        <section className={styles.features}>
          {features.map((f) => (
            <article className={styles.feature} key={f.title}>
              <Phone src={f.src} alt={f.alt} />
              <div className={styles.featureText}>
                <h2>{f.title}</h2>
                <p>{f.body}</p>
              </div>
            </article>
          ))}
        </section>

        <PaperPicker />

        <section className={styles.sound}>
          <h2>It sounds like paper because it is paper</h2>
          <p>
            Every sound in Leaf is a recording of a real page. The rustle
            follows your finger while you drag, a single leaf lands with a pat,
            and half a book going over sounds like half a book. Your
            iPhone&rsquo;s silent switch turns it all off.
          </p>
        </section>

        <section className={styles.close}>
          <div className={styles.closeInner}>
            <h2>$12, and it is yours</h2>
            <ul className={styles.facts}>
              <li>One payment. Every later version included.</li>
              <li>Your books never leave your device.</li>
              <li>No account, no ads, no tracking.</li>
              <li>iPhone and iPad, with a two-page spread on wide screens.</li>
            </ul>
            <GetLeaf />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <nav aria-label="Leaf">
          <Link href="/leaf/support">Support</Link>
          <Link href="/leaf/privacy">Privacy policy</Link>
          <Link href="/">Made by Cao Nguyen</Link>
        </nav>
      </footer>
    </div>
  );
}
