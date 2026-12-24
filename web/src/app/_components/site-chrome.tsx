import Image from "next/image";
import Link from "next/link";
import { GITHUB, WELE } from "../links";
import styles from "./site-chrome.module.css";

type Page = "home" | "resume" | "evn30";

export function SiteHeader({ current }: { current?: Page }) {
  return (
    <header className={styles.siteHeader}>
      <div className={styles.headerInner}>
        <Link className={styles.brand} href="/">
          <Image
            className={styles.brandPhoto}
            src="/profile.jpg"
            alt=""
            width={36}
            height={36}
          />
          Nguyễn Văn Cao
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/#products">Products</Link>
          <Link
            href="/evn30"
            aria-current={current === "evn30" ? "page" : undefined}
          >
            VN30
          </Link>
          <a href={WELE} target="_blank" rel="noopener noreferrer">
            WELE
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <Link
            className={styles.navPill}
            href="/resume"
            aria-current={current === "resume" ? "page" : undefined}
          >
            Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerInner}>
        <p>© {new Date().getFullYear()} Nguyễn Văn Cao</p>
        <p>Built in Hanoi, usually late.</p>
      </div>
    </footer>
  );
}
