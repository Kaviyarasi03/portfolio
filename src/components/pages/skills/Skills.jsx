import React, { useMemo, useState, useRef } from "react";
import styles from "./styles.module.css";

/** ---------- DATA (your skills) ---------- */
const SKILLS = [
  // Frontend
  { name: "HTML5", cat: "Frontend", level: "Advanced", blurb: "Semantic layout, SEO.", Icon: HTMLIcon },
  { name: "CSS3", cat: "Frontend", level: "Advanced", blurb: "Responsive UI, modern layout, theming.", Icon: CSSIcon },
  { name: "JavaScript", cat: "Frontend", level: "Advanced", blurb: "DOM, async programming.", Icon: JSIcon },
  { name: "React", cat: "Frontend", level: "Advanced", blurb: "Hooks, state, Component-driven UIs, hooks, context, performance optimization.", Icon: ReactIcon },

  // Backend (as you asked: include Next.js + DBs here)
  { name: "Java / Spring Boot", cat: "Backend", level: "Intermediate", blurb: "APIs, services, MVC.", Icon: JavaIcon },
  { name: "Next.js", cat: "Backend", level: "Intermediate", blurb: "App Router, API routes.", Icon: NextIcon },
  { name: "PostgreSQL", cat: "Backend", level: "Intermediate", blurb: " constraints, views.", Icon: PGIcon },
  { name: "MySQL", cat: "Backend", level: "Intermediate", blurb: "Schema design, joins, indexing.", Icon: MySQLIcon },

  // Cloud
  { name: "AWS", cat: "Cloud", level: "Intermediate", blurb: " Dynamo, IAM.", Icon: AWSIcon },

  // Tools
  { name: "Git", cat: "Tools", level: "Intermediate", blurb: "PRs, branching, reviews.", Icon: GitIcon },
  { name: "GitHub", cat: "Tools", level: "Intermediate", blurb: "Actions, issues, projects.", Icon: GitHubIcon },
];

const CATS = ["All", "Frontend", "Backend", "Cloud", "Tools"];

/** ---------- VIEW ---------- */
export default function Skills() {
  const [cat, setCat] = useState("All");
  const list = useMemo(() => (cat === "All" ? SKILLS : SKILLS.filter(s => s.cat === cat)), [cat]);

  return (
    <section id="skills" className={styles.wrap}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading}>Skills</h2>
          <p className={styles.sub}>Technologies I use and how I use them</p>
        </header>

        {/* Filters */}
        <div className={styles.tabs} role="tablist" aria-label="Skill categories">
          {CATS.map(c => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={`${styles.tab} ${cat === c ? styles.tabActive : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {list.map((s, i) => (
            <SkillCard key={s.name + i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** ---------- CARD (years removed) ---------- */
function SkillCard({ name, level, blurb, Icon }) {
  const cardRef = useRef(null);

  function onMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", x);
    el.style.setProperty("--my", y);
  }
  function onLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  }

  return (
    <article
      ref={cardRef}
      className={styles.card}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={`${name} skill`}
    >
      <div className={styles.iconWrap}>
        <Icon className={styles.icon} />
        <span className={styles.glow} aria-hidden="true" />
      </div>

      <div className={styles.titleRow}>
        <h3 className={styles.name}>{name}</h3>
        <span className={`${styles.badge} ${styles[level.toLowerCase()]}`}>{level}</span>
      </div>

      <p className={styles.blurb}>{blurb}</p>
      {/* years/meta removed as requested */}
    </article>
  );
}

/** ---------- INLINE ICONS (no deps) ---------- */
function HTMLIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path fill="#E44D26" d="M19 114L9 2h110l-10 112-45 12z"/><path fill="#F16529" d="M64 117l36-10 9-96H64z"/><path fill="#EBEBEB" d="M64 52H44l-1-12h21V28H31l3 34h30z"/><path fill="#fff" d="M64 52h20l2-12H64V28h34l-3 34H64z"/>
  </svg>
);}
function CSSIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path fill="#1572B6" d="M19 114L9 2h110l-10 112-45 12z"/><path fill="#33A9DC" d="M64 117l36-10 9-96H64z"/><path fill="#fff" d="M64 52H44l-1-12h21V28H31l3 34h30z"/><path fill="#EBEBEB" d="M64 84l-18-5-1-12h-12l2 23 29 8z"/><path fill="#fff" d="M64 52h20l2-12H64V28h34l-3 34H64z"/><path fill="#EBEBEB" d="M64 84v14l29-8 1-14H82l-1 6z"/>
  </svg>
);}
function JSIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path fill="#f7df1e" d="M0 0h128v128H0z"/><path fill="#000" d="M86 102c4 3 9 5 15 5 7 0 11-3 11-8 0-5-3-7-12-10l-3-1c-11-4-18-9-18-20 0-10 8-18 22-18 10 0 17 3 22 6l-7 12c-4-3-9-5-15-5-6 0-9 3-9 7 0 4 3 6 12 9l3 1c12 5 19 10 19 21 0 12-9 19-24 19-10 0-20-3-26-8l7-12zM55 103c3 5 7 9 14 9 7 0 11-3 11-13V60H65v37c0 6-2 8-5 8-4 0-6-3-8-6l-12 7z"/>
  </svg>
);}
function ReactIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <g fill="currentColor"><circle cx="64" cy="64" r="11"/><path d="M64 37c-8 0-15 1-20 2-12 3-20 8-20 13s8 10 20 13c5 1 12 2 20 2s15-1 20-2c12-3 20-8 20-13s-8-10-20-13c-5-1-12-2-20-2zm0-8c9 0 17 1 23 3 15 4 25 11 25 20s-10 16-25 20c-6 2-14 3-23 3s-17-1-23-3C26 88 16 81 16 72s10-16 25-20c6-2 14-3 23-3zM38 64c0-9 1-17 3-23 4-15 11-25 20-25s16 10 20 25c2 6 3 14 3 23s-1 17-3 23c-4 15-11 25-20 25s-16-10-20-25c-2-6-3-14-3-23zm-8 0c0 9 1 17 3 23 4 15 11 25 20 25s16-10 20-25c2-6 3-14 3-23s-1-17-3-23c-4-15-11-25-20-25s-16 10-20 25c-2 6-3 14-3 23z"/></g>
  </svg>
);}
function NextIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <circle cx="64" cy="64" r="58" fill="currentColor" opacity=".12"/><path d="M34 40h10v48H34zM54 40h10l30 48h-10L54 40zM84 40h10v48H84z" fill="currentColor"/>
  </svg>
);}
function JavaIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path fill="currentColor" d="M40 102s-4 2 3 3c9 1 14 1 24-1 0 0 2 1 5 2-18 8-41 0-32-4zM36 89s-5 3 3 4c10 2 18 2 31-1 0 0 2 1 4 2-22 7-47 0-38-5zm45-25c1 1 4 2 7 1-1 3-4 6-9 9-13 8-27 7-33 2 2 2 5 3 8 3 10 2 22-1 27-6 5-4 7-8 7-9-2 1-4 1-7 0zM65 20s4 4-4 11c-7 6-16 8-22 15-6 6-5 13-5 13s-2-6 3-12c6-7 17-10 21-16 5-7 2-11 2-11zM94 96s3 2-3 4c-12 3-47 3-57 0-4-1 3-3 5-3 2 0 4 1 4 1 9 2 39 2 48 0 0 0 2-1 3-2zM89 76c2 1 6 1 7 1-2 2-4 5-9 7-13 6-30 5-39 1 3 1 7 2 12 2 14 1 29-2 36-7z"/>
  </svg>
);}
function PGIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path d="M64 10c30 0 54 24 54 54s-24 54-54 54S10 94 10 64 34 10 64 10z" fill="currentColor" opacity=".12"/><path d="M42 78c14 10 30 10 44 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/><circle cx="48" cy="56" r="6" fill="currentColor"/><circle cx="80" cy="56" r="6" fill="currentColor"/>
  </svg>
);}
function MySQLIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path d="M20 92c8 12 23 20 44 20 28 0 48-14 48-32s-20-32-48-32c-9 0-17 1-24 4" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
    <path d="M36 38c6-10 16-16 28-16" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity=".5"/>
  </svg>
);}
function AWSIcon(props){ return (
  <svg viewBox="0 0 400 200" {...props}>
    <path fill="currentColor" d="M64 98c0-26 21-47 47-47 27 0 48 21 48 47 0 27-21 48-48 48-26 0-47-21-47-48z"/><path fill="#FF9900" d="M342 142c-37 21-83 33-126 33-58 0-110-16-148-43-3-2-1-7 3-5 42 25 94 39 148 39 36 0 73-7 108-22 5-2 8 5 3 8z"/>
  </svg>
);}
function GitIcon(props){ return (
  <svg viewBox="0 0 128 128" {...props}>
    <path fill="#DE4C36" d="M124 58L70 4c-4-4-10-4-14 0L52 8l14 14c5-2 11-1 15 3 4 4 5 10 3 15l13 13c5-2 11-1 15 3 6 6 6 16 0 22-6 6-16 6-22 0-4-4-5-10-3-15l-12-12-6 6 12 12c-5 2-11 1-15-3-4-4-5-10-3-15L37 27 4 60c-4 4-4 10 0 14l54 54c4 4 10 4 14 0l52-52c4-4 4-10 0-14z"/><path fill="#fff" d="M73 67l-12-12 6-6 12 12z"/>
  </svg>
);}
function GitHubIcon(props){ return (
  <svg viewBox="0 0 24 24" {...props}>
    <path fill="currentColor" d="M12 .5A12 12 0 0 0 0 12.7c0 5.4 3.4 9.9 8.2 11.5.6.1.8-.3.8-.6v-2c-3.3.8-4-1.6-4-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.8 1.1.1-.9.5-1.4.9-1.7-2.6-.3-5.4-1.3-5.4-6 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.2a11.6 11.6 0 0 1 6.2 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.7.2 3 .1 3.3.8.9 1.2 2 1.2 3.3 0 4.8-2.8 5.7-5.5 6 .5.4 1 1.2 1 2.4v3.6c0 .3.2.7.8.6A12.2 12.2 0 0 0 24 12.7 12 12 0 0 0 12 .5z"/>
  </svg>
);}
