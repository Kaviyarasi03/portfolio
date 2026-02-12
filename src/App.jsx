import React from "react";
import "./styles/global.css";
import Navbar from "./components/navbar/Navbar.jsx";
import About from "./components/pages/about/About.jsx";
import Education from "./components/pages/education/Education.jsx";
import Projects from "./components/pages/projects/Projects.jsx";
import Skills from "./components/pages/skills/Skills.jsx";
import Certifications from "./components/pages/certifications/Certifications.jsx";
import Contact from "./components/pages/contact/Contact.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      {/* 👇 content wrapper so theme variables apply */}
      <div id="content">
        <main style={{ paddingTop: 80 }}>
          <About />
          <Education />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
        </main>
      </div>
    </>
  );
}
