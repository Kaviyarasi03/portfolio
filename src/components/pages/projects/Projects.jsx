import React from "react";
import styles from "./styles.module.css";

const projects = [
  {
    title: "Heart Disease Prediction",
    desc: "Developed a machine learning model to predict heart disease risk using healthcare datasets with Python and scikit-learn.",
    stack: ["Python", "ML", "scikit-learn"],
    // live: "#",
    // repo: "https://github.com/your-username/heart-disease-prediction"
  },
  {
    title: "Signature-based Public Delegate for Information Sharing",
    desc: "Built a secure signature-based delegation system for safe information sharing across distributed systems.",
    stack: ["Java", "Cryptography", "Security"],
    // live: "#",
    // repo: "https://github.com/your-username/signature-info-sharing"
  },
  {
    title: "Course Registration System using Spring Boot",
    desc: "Designed a recommendation-based course registration process leveraging ML models for smarter student choices.",
    stack: ["Python", "Flask", "Machine Learning"],
    // live: "#",
    // repo: "https://github.com/your-username/course-registration-ml"
  }
];

export default function Projects() {
  return (
    <section id="projects" className={styles.wrap}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Projects</h2>
        <p className={styles.sub}>Some of my highlighted works</p>

        <div className={styles.grid}>
          {projects.map((p, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.glow} />
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>

              <div className={styles.stack}>
                {p.stack.map((s, i) => (
                  <span key={i} className={styles.pill}>{s}</span>
                ))}
              </div>

              <div className={styles.links}>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className={styles.link}>
                    Live ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className={styles.linkMuted}>
                    Code</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
