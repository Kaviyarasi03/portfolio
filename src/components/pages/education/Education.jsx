import React from "react";
import styles from "./styles.module.css";

/** Helper to build initials if logo is missing */
function initialsFrom(name = "") {
  const words = name.trim().split(/\s+/).slice(0, 3);
  const letters = words.map(w => w[0]?.toUpperCase() || "").join("");
  return letters || "EDU";
}

const education = [
  {
  school: "QSpiders Training Institute",
  location: "Chennai, Tamil Nadu",
  degree: "Software Testing & Development Training",
  period: "2024 - 2025",
  gpa: "Certified",
  logo: "public/assets/QSpiders.png",   // place logo in public/logos/
  details: [
    "Hands-on training in Java, J2EE, MySQL, and Manual Testing.",
    "Exposure to SQL, Web Technologies.",
    "Worked on mini-projects simulating real-world testing scenarios."
  ],
},
  {
    school: "Panimalar Engineering College",
    location: "Chennai, Tamil Nadu",
    degree: "B.E — Computer Science and Engineering",
    period: "2020 – 2024",
    gpa: "9.24 GPA",
    logo: "public/assets/PEC.png", // put your logo in public/logos/
    details: [
      "Projects in Machine Learning, Cloud Computing, and Advanced Java.",
      "Hands-on with AWS, Java, DSA, and Computer Networks.",
      "Core learning in Operating Systems, DBMS, and Software Engineering.",
      "Member of Scriber Security Club with cybersecurity exposure.",
    ],
  },
  {
    school: "St. Joseph’s Matriculation Hr. Sec. School",
    location: "Chennai, Tamil Nadu",
    degree: "Higher Secondary Certificate",
    period: "2018 – 2020", 
    logo: "public/assets/St_Joseph.png", // put school logo here
    details: [
      "Focused on core science and mathematics.",
      "Established foundation for engineering studies."
    ],
  },
  {
    school: "TV Nagar Educational Society School",
    location: "Chennai, Tamil Nadu",
    degree: "Secondary School Leaving Certificate",
    period: "2008 – 2018",
    logo: "public/assets/TV_Nagar.png", // put school logo here
    details: ["Developed strong academic base and extracurricular involvement."],
  },
];

export default function Education() {
  return (
    <section id="education" className={styles.wrap}>
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <h2 className={styles.heading}>Education</h2>
          <p className={styles.sub}>My academic background & key highlights</p>
        </div>

        <div className={styles.timeline}>
          {/* center line */}
          <span className={styles.spine} aria-hidden="true" />

          {education.map((edu, idx) => {
            const even = idx % 2 === 0;
            return (
              <article key={idx} className={`${styles.item} ${even ? styles.leftSide : styles.rightSide}`}>
                <div className={styles.nodeWrap}>
                  <LogoOrInitials name={edu.school} logo={edu.logo} />
                  <span className={styles.nodeGlow} aria-hidden="true" />
                </div>

                <div className={styles.card}>
                  <header className={styles.cardHead}>
                    <h3 className={styles.degree}>{edu.degree}</h3>
                    <time className={styles.period}>{edu.period}</time>
                  </header>

                  <h4 className={styles.school}>{edu.school}</h4>
                  <p className={styles.location}>{edu.location}</p>
                  <p className={styles.gpa}>{edu.gpa}</p>

                  <ul className={styles.details}>
                    {edu.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Renders real logo if provided; otherwise a gradient initials avatar */
function LogoOrInitials({ name, logo }) {
  const label = `${name} logo`;
  if (logo) {
    return (
      <div className={styles.logoRing}>
        <img src={logo} alt={label} className={styles.logoImg} />
      </div>
    );
  }
  const init = initialsFrom(name);
  return (
    <div className={styles.logoRing} aria-label={`${name} initials`}>
      <div className={styles.initials}>{init}</div>
    </div>
  );
}
