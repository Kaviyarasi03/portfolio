import React from "react";
import styles from "./styles.module.css";

export default function Home() {
  return (
    <section id="home" className={styles.heroWrap} aria-label="Intro">
      {/* background accents */}
      <div className={styles.bgBlobA} aria-hidden="true" />
      <div className={styles.bgBlobB} aria-hidden="true" />

      <div className="section">
        <div className={styles.grid}>
          {/* LEFT */}
          <div className={styles.left}>
            <p className={styles.kicker}>HELLO! I AM</p>

            <h1 className={styles.title}>
              <span className={styles.accent}>Kaviyarasi</span> K
            </h1>

            {/* roles + badges */}
            <div className={styles.roles}>
              <span className={styles.rolePill}>Full-Stack Developer</span>
              {/* <span className={styles.rolePill}>Cloud & DevOps</span> */}
              {/* <span className={styles.rolePill}>UI/UX Focus</span> */}
            </div>

            <p className={styles.desc}>
              A Software Development Engineer passionate about building scalable and
              user-friendly applications. With a strong foundation in computer science
              and hands-on training in full-stack development, I bring expertise across
              Java, web technologies, and database management. Experienced in
              cloud platforms like AWS, software testing, and Agile practices.
              I enjoy contributing to impactful projects, exploring modern tools, and
              continuously sharpening my skills in full-stack, and DevOps.
            </p>

            {/* CTAs */}
            <div className={styles.ctas}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="src/resume/Kaviyarasi.K_SDE.pdf" download>
                Get My Resume
              </a>
              <a className={`${styles.btn} ${styles.btnGhost}`} href="#contact">
                Contact Me
              </a>
            </div>

            {/* Socials */}
            <div className={styles.socials}>
              <a
                className={styles.socialLink}
                href="https://github.com/Kaviyarasi03"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon /> GitHub
              </a>
              <a
                className={styles.socialLink}
                href="https://www.linkedin.com/in/kaviyarasi-k-26aa07226"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            </div>

            {/* Tech ticker */}
            <div className={styles.ticker} role="list" aria-label="Tech I use">
              <div className={styles.tickerTrack}>
                {[
                  "React","Vite","JavaScript","TypeScript","Nest.js","MySQL","postgreSQL","AWS","Github",
                ].map((t, i) => (
                  <span key={`${t}-${i}`} className={styles.tickerItem} role="listitem">
                    {t}
                  </span>
                ))}
                {/* duplicate for seamless loop */}
                {[
                  "React","Vite","JavaScript","TypeScript","Nest.js",
                  "MySQL","postgreSQL","AWS","Github",
                ].map((t, i) => (
                  <span key={`d-${t}-${i}`} className={styles.tickerItem}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className={styles.right}>
            <div className={styles.avatarHalo} aria-hidden="true" />
            <div className={styles.avatarWrap}>
              <img
                className={styles.avatar}
                alt="Kaviyarasi portrait"
                src="public\assets\kaviya.jpg"
              />
              <span className={styles.statusDot} title="Available" />
              <span className={styles.statusPulse} />
            </div>

            {/* floating card */}
<div className={styles.floatCard} aria-hidden="true">
  <div className={styles.floatRow}>
    <span className={styles.floatBullet} />
    <span className={styles.floatText}>Full-stack development</span>
  </div>

  {/* <div className={styles.floatRow}>
    <span className={styles.floatBullet} />
    <span className={styles.floatText}>Cloud platforms: AWS & Azure</span>
  </div> */}

  <div className={styles.floatRow}>
    <span className={styles.floatBullet} />
    <span className={styles.floatText}>Database & API design</span>
  </div>

  <div className={styles.floatRow}>
    <span className={styles.floatBullet} />
    <span className={styles.floatText}>Agile & software testing</span>
  </div>

  <div className={styles.sheen} />
</div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* inline icons (no extra deps) */
function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
      <path d="M12 .5A12 12 0 0 0 0 12.7c0 5.4 3.4 9.9 8.2 11.5.6.1.8-.3.8-.6v-2c-3.3.8-4-1.6-4-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.8 1.1.1-.9.5-1.4.9-1.7-2.6-.3-5.4-1.3-5.4-6 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.2a11.6 11.6 0 0 1 6.2 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.7.2 3 .1 3.3.8.9 1.2 2 1.2 3.3 0 4.8-2.8 5.7-5.5 6 .5.4 1 1.2 1 2.4v3.6c0 .3.2.7.8.6A12.2 12.2 0 0 0 24 12.7 12 12 0 0 0 12 .5z"/>
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
      <path d="M19 0h-14C2.2 0 1 1.2 1 2.7v18.7C1 22.8 2.2 24 3.7 24h14c1.5 0 2.7-1.2 2.7-2.7V2.7C21.7 1.2 20.5 0 19 0zM7.2 20.5H4.6V9h2.6v11.5zM5.9 7.6c-.8 0-1.5-.7-1.5-1.5S5.1 4.6 5.9 4.6s1.5.7 1.5 1.5-.7 1.5-1.5 1.5zM20.1 20.5h-2.6v-5.9c0-1.4-.5-2.3-1.6-2.3-.9 0-1.4.6-1.6 1.2-.1.2-.1.6-.1 1v6H11.7V9h2.5v1.6c.3-.6 1.2-1.7 3-1.7 2.1 0 3 1.4 3 4v7.6z"/>
    </svg>
  );
}
