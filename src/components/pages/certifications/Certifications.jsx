import React from "react";
import styles from "./styles.module.css";

const certifications = [
 
  {
    name: "React – The Ultimate React Course 2025: React, Next.js, Redux", 
    issuer: "Udemy",
    year: "2025",
    status: "completed",
    logo: "public/assets/udemy_logo.png",
    link: "public/assets/Udemy_React_Course_Certificate.jpg",
  },
  {
    name: "Zoho Creator Training",
    issuer: "Zoho / Panimalar Engg. College",
    year: "2024",
    status: "completed",
    logo: "public/assets/zoho-creater.png",
    // link: "https://example.com/zoho-certificate",
  },
  {
    name: "Placement Prep in Java",
    issuer: "CodeChef",
    year: "2023",
    status: "completed",
    logo: "public/assets/codeshef.jpg",
    link: "public/assets/codechef.jpg",
  },
   {
    name: "Java Programming",
    issuer: "Great Learning",
    year: "2021",
    status: "completed",
    logo: "public/assets/Great_Learning_Logo.jpg",
    link: "https://www.mygreatlearning.com/certificate/FFESGXPZ",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className={styles.wrap}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading}>Certifications</h2>
          <p className={styles.sub}>
            Verified learning across programming, frontend, and platforms
          </p>
        </header>

        <div className={styles.grid}>
          {certifications.map((c, i) => (
            <article key={i} className={styles.card} aria-label={c.name}>
              {/* Ribbon */}
              <span className={`${styles.ribbon} ${styles[c.status]}`}>
                {c.status === "completed" ? (
                  <>
                    <CheckIcon />
                    Completed
                  </>
                ) : c.status === "in-progress" ? (
                  <>In progress</>
                ) : (
                  <>Scheduled</>
                )}
              </span>

              {/* Logo */}
              <div className={styles.logoWrap} aria-hidden="true">
                <img src={c.logo} alt="" className={styles.logo} />
              </div>

              {/* Text */}
              <div className={styles.text}>
                <h3 className={styles.name}>{c.name}</h3>
                <p className={styles.issuer}>{c.issuer}</p>
              </div>

              {/* Meta */}
              <div className={styles.meta}>
                <span className={styles.year}>{c.year}</span>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.viewBtn}
                  >
                    View ↗
                  </a>
                )}
              </div>

              {/* sheen */}
              <span className={styles.sheen} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* tiny inline icon */
function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ marginRight: 6 }}
    >
      <path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z" />
    </svg>
  );
}
