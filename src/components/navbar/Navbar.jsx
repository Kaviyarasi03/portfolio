import { useEffect, useState } from "react";
import styles from "./styles.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [contentTheme, setContentTheme] = useState("dark"); // 'dark' | 'light'

  // apply content theme to #content wrapper only
  useEffect(() => {
    const el = document.getElementById("content");
    if (el) el.setAttribute("data-theme", contentTheme);
  }, [contentTheme]);

  // navbar blur on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // active link highlight
  useEffect(() => {
    const ids = ["home","about","education","projects","skills","certifications","contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.55 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const items = ["about","education","projects","skills","certifications","contact"];

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          {/* LEFT: brand + theme */}
          <div className={styles.left}>
            <a href="#home" className={styles.brand}>
              <span className={styles.brandAccent}>My</span>Portfolio
            </a>


          </div>

          {/* RIGHT: links (desktop) + hamburger (mobile) */}
          <div className={styles.right}>
            <nav className={styles.links} aria-label="Primary">
              {items.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`${styles.link} ${active === id ? styles.active : ""}`}
                >
                  {capitalize(id)}
                </a>
              ))}
            </nav>

            <button
              className={`${styles.hamb} ${styles.onlyMobile}`}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "✖" : "☰"}
            </button>
                        <button
              className={styles.theme}
              title="Toggle content theme"
              onClick={() => setContentTheme((t) => (t === "dark" ? "light" : "dark"))}
            >
              {contentTheme === "dark" ? (
                <i className="pi pi-sun" style={{ fontSize: 18 }} />
              ) : (
                <i className="pi pi-moon" style={{ fontSize: 18 }} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : styles.drawerClosed}`}>
        <div className={styles.drawerInner}>
          {items.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`${styles.drawerLink} ${active === id ? styles.drawerLinkActive : ""}`}
              onClick={() => setOpen(false)}
            >
              {capitalize(id)}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

function capitalize(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
