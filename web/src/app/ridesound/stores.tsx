import styles from "./landing.module.css";

// Set each one to its store link once that store approves the app.
export const GOOGLE_PLAY_URL: string | null = null;
export const APP_STORE_URL: string | null = null;

export function Stores() {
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
