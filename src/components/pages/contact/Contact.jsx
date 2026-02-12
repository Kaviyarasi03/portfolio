import React from "react";
import styles from "./styles.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.wrap}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.heading}>Contact</h2>
          <p className={styles.sub}>Have an opportunity or idea? Let’s talk.</p>
        </header>

        <div className={styles.grid}>
          {/* Left: contact info */}
          <aside className={styles.info}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Reach me</h3>
              <ul className={styles.list}>
                <li>
                  <span className={styles.icon} aria-hidden>📧</span>
                  <a href="mailto:kaviyarasi1603@gmail.com">kaviyarasi1603@gmail.com</a>
                </li>
                <li>
                  <span className={styles.icon} aria-hidden>📱</span>
                  <a href="tel:+917358159871">+91 7358159871</a>
                </li>
                <li>
                  <span className={styles.icon} aria-hidden>📍</span>
                  Chennai, Tamil Nadu, India
                </li>
                <li className={styles.socialRow}>
                  <a
                    className={styles.social}
                    href="https://github.com/Kaviyarasi03"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    GitHub
                  </a>
                  <a
                    className={styles.social}
                    href="https://www.linkedin.com/in/kaviyarasi-k-26aa07226"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Availability</h3>
              <p className={styles.muted}>
                Open to SDE / Full-Stack roles, internships, and freelance projects.
              </p>
              {/* <p className={styles.muted}>Typically replies within 24–48 hours.</p> */}
            </div>
          </aside>

          {/* Right: contact form (FormSubmit, email hidden) */}
          <div className={styles.formCard}>
            <form
              className={styles.form}
              action="https://formsubmit.co/kaviyarasi1603@gmail.com"
              method="POST"
            >
              {/* ---- Hidden config fields ---- */}
              {/* Your address (hidden; not shown in UI) */}
              <input type="hidden" name="email" value="kaviyarasi1603@gmail.com" />
              {/* Subject line shown in your inbox */}
              <input type="hidden" name="_subject" value="New message from portfolio contact form" />
              {/* Turn off FormSubmit captcha screen */}
              <input type="hidden" name="_captcha" value="false" />
              {/* Render a neat table email */}
              <input type="hidden" name="_template" value="table" />
              {/* Honeypot spam trap */}
              <input type="text" name="_honey" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />

              {/* ---- Visible fields (no email field in UI) ---- */}
              <div className={styles.row}>
                <div className={styles.col}>
                  <label className={styles.label} htmlFor="name">Name</label>
                  <input
                    className={styles.input}
                    id="name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className={styles.col}>
                  <label className={styles.label} htmlFor="subject">Subject</label>
                  <input
                    className={styles.input}
                    id="subject"
                    name="subject"
                    placeholder="How can I help?"
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.col}>
                  <label className={styles.label} htmlFor="message">Message</label>
                  <textarea
                    className={styles.textarea}
                    id="message"
                    name="message"
                    rows="6"
                    placeholder="Tell me about your project, role, or idea…"
                    required
                  />
                </div>
              </div>

              <div className={styles.actions}>
                <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit">
                  Send Message
                </button>
             <a
  className={`${styles.btn} ${styles.btnGhost}`}
  href="https://mail.google.com/mail/?view=cm&fs=1&to=kaviyarasi1603@gmail.com&su=From%20portfolio"
  target="_blank"
  rel="noreferrer"
>
  Email Directly
</a>

                
              </div>
              
            </form>

            {/* Optional: small note about replies */}
            <p className={styles.muted} style={{ marginTop: 8 }}>
              Tip: If you want me to reply by email, include your address in the message.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
