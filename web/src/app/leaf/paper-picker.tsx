"use client";

import { useState } from "react";
import styles from "./landing.module.css";

// The same eight papers, inks and desks the app ships with.
const papers = [
  { id: "newsprint", name: "Newsprint", paper: "#E9E4D6", ink: "#1E1B18", desk: "#1F4E5A" },
  { id: "ivory", name: "Ivory", paper: "#F6F1E4", ink: "#1A1714", desk: "#36493C" },
  { id: "cream", name: "Cream", paper: "#F3E7C9", ink: "#2A2118", desk: "#5A3E2B" },
  { id: "sepia", name: "Sepia", paper: "#E3CFA5", ink: "#3A2A18", desk: "#43301F" },
  { id: "rose", name: "Rose", paper: "#F0DCD6", ink: "#2B1A1C", desk: "#6B3A44" },
  { id: "slate", name: "Slate", paper: "#D9DBD8", ink: "#1C1F22", desk: "#2B3440" },
  { id: "dusk", name: "Dusk", paper: "#2A2B30", ink: "#D8D3C4", desk: "#121317" },
  { id: "night", name: "Night", paper: "#121212", ink: "#BDB8AA", desk: "#000000" },
];

export function PaperPicker() {
  const [current, setCurrent] = useState(papers[0]);

  return (
    <section
      className={styles.papers}
      style={
        {
          "--p-paper": current.paper,
          "--p-ink": current.ink,
          "--p-desk": current.desk,
        } as React.CSSProperties
      }
    >
      <div className={styles.papersInner}>
        <div className={styles.papersText}>
          <h2>Eight papers, from newsprint to night</h2>
          <p>
            Each paper has its own grain, ink and desk. A warm reading light
            keeps the page easy on your eyes after dark. Try them here.
          </p>
          <div className={styles.swatches} role="radiogroup" aria-label="Paper">
            {papers.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={p.id === current.id}
                className={styles.swatch}
                onClick={() => setCurrent(p)}
              >
                <span
                  className={styles.swatchChip}
                  style={{ background: p.paper }}
                  aria-hidden="true"
                />
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.sheet} aria-hidden="true">
          <span className={styles.sheetRibbon} />
          <p>
            &ldquo;My dear Mr. Bennet,&rdquo; said his lady to him one day,
            &ldquo;have you heard that Netherfield Park is let at last?&rdquo;
          </p>
          <p>Mr. Bennet replied that he had not.</p>
          <p>
            &ldquo;But it is,&rdquo; returned she; &ldquo;for Mrs. Long has just
            been here, and she told me all about it.&rdquo;
          </p>
          <p>Mr. Bennet made no answer.</p>
          <span className={styles.sheetFolio}>3</span>
        </div>
      </div>
    </section>
  );
}
