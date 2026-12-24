import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "./_components/site-chrome";
import { EMAIL, GITHUB, LINKEDIN, WELE, X } from "./links";
import styles from "./page.module.css";

const openSource = [
  {
    name: "node-zklib",
    body: "Talk to ZKTeco biometric attendance terminals from Node.",
  },
  {
    name: "easy-devtools",
    body: "The small tools I reach for every day, in one place.",
  },
  {
    name: "rework-mcp-server",
    body: "An MCP server that gives agents access to Rework.",
  },
  {
    name: "jqueryflow",
    body: "react-flow, rebuilt for codebases that still run jQuery.",
  },
  {
    name: "auto-transcript",
    body: "Turn an audio file into a transcript.",
  },
];

const story = [
  {
    label: "Now",
    body: "Developer at Go1, on an AI roleplay product for compliance training.",
  },
  {
    label: "Before",
    body: "Lead engineer on Rework's platform for four years, from $0 to about $500K ARR.",
  },
  {
    label: "Always",
    body: "WELE, the English listening platform I co-founded ten years ago.",
  },
  {
    label: "Where",
    body: "Hanoi, Vietnam. My own products get built after work, usually late.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader current="home" />

      <main className={styles.main}>
        <section className={`${styles.wrap} ${styles.hero}`}>
          <div>
            <h1 className={styles.headline}>
              I build products from Vietnam. The first one has{" "}
              <span className={styles.gold}>50,000 learners</span>.
            </h1>
            <p className={styles.lede}>
              Hey, I&apos;m Cao. By day I&apos;m a developer at Go1. The rest
              of my time goes into products I build myself, usually alone,
              usually late. Nine years in, I&apos;m still trying to become a
              real engineer.
            </p>
            <div className={styles.actions}>
              <a className={styles.button} href="#products">
                See what I&apos;m building
              </a>
              <Link className={styles.textLink} href="/resume">
                Read my resume
              </Link>
            </div>
            <ul className={styles.chips}>
              <li>WELE: free for 10 years</li>
              <li>Rework: $0 to ~$500K ARR as lead engineer</li>
              <li>50+ repositories</li>
            </ul>
          </div>
          <div className={styles.portraitWrap}>
            <Image
              className={styles.portrait}
              src="/profile.jpg"
              alt="Nguyễn Văn Cao"
              width={400}
              height={400}
              priority
            />
            <p className={styles.portraitTag}>
              <span aria-hidden="true" />
              Building from Hanoi
            </p>
          </div>
        </section>

        <section
          id="products"
          className={styles.band}
          aria-labelledby="products-heading"
        >
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Products</p>
            <h2 id="products-heading" className={styles.title}>
              What I am building now.
            </h2>
            <p className={styles.sub}>
              Built on nights and weekends. Each one started as something I
              wanted for myself.
            </p>

            <div className={styles.products}>
              <article className={`${styles.card} ${styles.featured}`}>
                <p className={styles.cardMeta}>
                  <span className={styles.tag}>Since 2016</span>
                  Web, iPhone and Android
                </p>
                <div className={styles.appHead}>
                  <Image src="/apps/wele.jpg" alt="" width={56} height={56} />
                  <h3>WELE</h3>
                </div>
                <p>
                  You play real audio, such as podcasts, interviews and the
                  news, type what you hear, and find out exactly which words
                  your ear keeps missing. I built it for Vietnamese learners
                  who couldn&apos;t pay for a course. It has been free for ten
                  years, and it stays free.
                </p>
                <dl className={styles.stats}>
                  <div>
                    <dt>50,000</dt>
                    <dd>registered learners</dd>
                  </div>
                  <div>
                    <dt>200,000+</dt>
                    <dd>dictation submissions</dd>
                  </div>
                  <div>
                    <dt>10 years</dt>
                    <dd>online and free</dd>
                  </div>
                </dl>
                <div className={styles.cardLinks}>
                  <a href={WELE} target="_blank" rel="noopener noreferrer">
                    wele-learn.com
                  </a>
                  <a
                    href="https://apps.apple.com/vn/app/wele-learn/id6449467539"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    App Store
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.welelearnapp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Play
                  </a>
                </div>
              </article>

              <Link className={`${styles.card} ${styles.linkCard}`} href="/leaf">
                <div className={styles.appHead}>
                  <Image src="/apps/leaf.png" alt="" width={44} height={44} />
                  <div>
                    <h3>Leaf</h3>
                    <p className={styles.cardMeta}>
                      <span className={styles.tag}>New</span>
                      iPhone and iPad app
                    </p>
                  </div>
                </div>
                <p>
                  A PDF reader that turns any PDF into a bound book on real
                  paper, with pages that curl and rustle. In review at Apple.
                </p>
              </Link>

              <a
                className={`${styles.card} ${styles.linkCard}`}
                href="https://crossocial.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={styles.appHead}>
                  <Image
                    src="/apps/crossocial.png"
                    alt=""
                    width={44}
                    height={44}
                  />
                  <div>
                    <h3>Crossocial</h3>
                    <p className={styles.cardMeta}>Web app</p>
                  </div>
                </div>
                <p>
                  A social media scheduler. Plan, schedule and publish posts
                  and videos to Facebook, Instagram, Threads, YouTube, TikTok
                  and X from one calendar.
                </p>
              </a>

              <Link
                className={`${styles.card} ${styles.linkCard} ${styles.wideCard}`}
                href="/evn30"
              >
                <h3>VN30, gold or savings?</h3>
                <p className={styles.cardMeta}>Free tool</p>
                <p>
                  Set part of your salary aside every month since 2016 and see
                  where it went: a VN30 ETF, a bank deposit or SJC gold. Real
                  prices, real inflation, real fees.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.band} aria-labelledby="oss-heading">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Open source</p>
            <h2 id="oss-heading" className={styles.title}>
              The public fifth of my commits.
            </h2>
            <p className={styles.sub}>
              Four out of every five commits still land in private repos. These
              are the public ones that found an audience.
            </p>
            <ul className={styles.repos}>
              {openSource.map((repo) => (
                <li key={repo.name}>
                  <a
                    className={`${styles.card} ${styles.linkCard}`}
                    href={`${GITHUB}/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3>{repo.name}</h3>
                    <p>{repo.body}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.band} aria-labelledby="about-heading">
          <div className={`${styles.wrap} ${styles.about}`}>
            <div>
              <p className={styles.eyebrow}>About me</p>
              <h2 id="about-heading" className={styles.title}>
                Still trying to become a real engineer.
              </h2>
              <p className={styles.prose}>
                I&apos;m Nguyễn Văn Cao, a developer in Vietnam. Nine years and
                fifty-odd repositories in, that is still how I describe myself.
                It&apos;s the honest version.
              </p>
              <p className={styles.prose}>
                I work at Go1, and most of the rest of my time goes into
                products I build myself. Four out of every five commits I make
                still land in private repos.
              </p>
              <div className={styles.cardLinks}>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={X} target="_blank" rel="noopener noreferrer">
                  X
                </a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>
            <dl className={styles.story}>
              {story.map((item) => (
                <div className={styles.card} key={item.label}>
                  <dt className={styles.eyebrow}>{item.label}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
