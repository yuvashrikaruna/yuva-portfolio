"use client";

import { useRef, useEffect, useState } from "react";
import type { MouseEvent } from "react";

import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import Parallax from "./components/ParallaxSection";
import BackgroundFX from "./components/BackgroundFX";
import GlobeRobot from "./components/GlobeRobot";

export default function Home() {
  const orbRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState<{
    title: string;
    description: string;
    technologies: string;
  } | null>(null);

  // ROBOT EYES + AI ORB CURSOR MOVEMENT
  

const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();

  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;

  if (!orbRef.current) return;

  const rotateY = (x - 0.5) * 25;
  const rotateX = (0.5 - y) * 25;

  orbRef.current.style.transform =
    `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
};


  // RESET EYES AND ORB

const handleMouseLeave = () => {
  if (orbRef.current) {
    orbRef.current.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
  }
};


  // SCROLL REVEAL ANIMATIONS
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".about-screen, .skills-section, .experience-section, .achievements-section, .projects-section, .contact-section, .project-card"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

useEffect(() => {
  const hero = document.querySelector(".hero-visual") as HTMLElement | null;
  const face = hero?.querySelector(".globe-guardian-front") as HTMLElement | null;

  if (!hero || !face) return;

  const handleGlobalMouseMove = (event: globalThis.MouseEvent) => {
    const rect = face.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height * 0.18;

    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;

    const angle = Math.atan2(dy, dx);

    const eyeX = Math.cos(angle) * 5;
    const eyeY = Math.sin(angle) * 5;

    hero.style.setProperty("--eye-x", `${eyeX}px`);
    hero.style.setProperty("--eye-y", `${eyeY}px`);
  };

  window.addEventListener("mousemove", handleGlobalMouseMove);

  return () => {
    window.removeEventListener("mousemove", handleGlobalMouseMove);
  };
}, []);


  return (
    <main className="portfolio">
       <BackgroundFX />
      <CursorGlow/>
      <ScrollProgress/>

      {/* NAVIGATION */}
      
<nav className="navbar">
  <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
    YUVA<span>.</span>OS
  </a>

  

  <div className="nav-status">
    ● AVAILABLE FOR WORK
  </div>

  <button
    className={`menu-toggle ${menuOpen ? "active" : ""}`}
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
    type="button"
  >
    <span></span>
    <span></span>
    <span></span>
  </button>
</nav>

      {/* HOME SECTION */}
      <section className="hero" id="home">

        <div className="hero-copy">
          <p className="eyebrow">
            HELLO, WELCOME TO MY DIGITAL WORLD
          </p>

          <h1>
            Hi, I'm <span>Yuvashri.</span>
            <br />
            I build intelligent
            <br />
            digital experiences.
          </h1>

          <p className="hero-description">
            Full-Stack Developer passionate about creating
            beautiful web experiences, intelligent applications
            and AI-powered solutions.
          </p>

          <div className="role-tags">
            <span>Full-Stack Developer</span>
            <span>AI & Automation</span>
            <span>Creative Thinker</span>
          </div>
  

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>
                          <a
  href="/Yuvashri_Fullstack_.pdf"
  download="Yuvashri_Fullstack_.pdf"
  className="secondary-button"
>
  <span>↓</span> Download Resume
</a>

            <a href="#contact" className="secondary-button">
              Let's Connect →
            </a>
          </div>
        </div>
  

        {/* INTERACTIVE AI ORB */}
        <div
          className="hero-visual"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <GlobeRobot/>
          <div className="orb" ref={orbRef}>
            
            <span className="orb-particle particle-one" />
            <span className="orb-particle particle-two" />
            <span className="orb-particle particle-three" />
          </div>

          <p className="orb-label">
            ARTIFICIAL INTELLIGENCE · CREATIVITY · CODE
          </p>
        </div>

        <p className="hero-bottom">
          SCROLL TO EXPLORE ↓
        </p>

      </section>

      {/* ABOUT SECTION */}
      <Parallax speed={0.5}>
      <section className="about-screen" id="about">

        <div className="about-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>
            Beyond the <span>Code.</span>
          </h2>
          <p>
            Developer by passion. Problem solver by mindset.
          </p>
        </div>

        <div className="about-grid">

          

          <div className="about-card about-education">
            <span className="card-label">1 / EDUCATION</span>
            <h3>M.Tech — CSE</h3>
            <p>Sri Sairam Engineering College</p>
            <div className="card-highlight">8.16 CGPA</div>
            <span className="card-small">2021 — 2026</span>
          </div>

          <div className="about-card about-focus">
            <span className="card-label">2 / MY FOCUS</span>
            <div className="focus-item">
              ✦ AI & Full-Stack with UI/UX Experiences
            </div>
          
           
            <div className="focus-item">
              ✦ Automation Systems
            </div>
          </div>

          <div className="about-card about-personality">
            <span className="card-label">3 / MY MINDSET</span>
            <h3>Curious by nature</h3>
            <p>
              Exploring new technologies,experimenting ideas,learning by building
            </p>
            <div className="mindset-tags">
              <span>Creative</span>
              <span>Adaptable</span>
              <span>Experimenting</span>
            </div>
          </div>

        </div>

        <a href="#home" className="about-back">
          ↑ Back to Home
        </a>

      </section> 
      </Parallax>
      
      {/* SKILLS SECTION */}
<section className="skills-section" id="skills">

  <div className="skills-heading">
    <p className="eyebrow">MY TECHNICAL TOOLKIT</p>
    <h2>Skills & <span>Technologies.</span></h2>
    <p>Technologies I use to turn ideas into working applications.</p>
  </div>

  <div className="skills-grid">

    <div className="skill-card">
      <span className="skill-icon">⌘</span>
      <h3>Frontend Development</h3>
      <div className="skill-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>React.js</span>
        <span>Next.js</span>
        <span>Tailwind CSS</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">⚙</span>
      <h3>Backend Development</h3>
      <div className="skill-tags">
        <span>Python</span>
        <span>Node.js</span>
        <span>Express.js</span>
        <span>REST APIs</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">✧</span>
      <h3>AI & Machine Learning</h3>
      <div className="skill-tags">
        <span>TensorFlow</span>
        <span>NLP</span>
        <span>Generative AI</span>
        <span>Neural Networks</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">▤</span>
      <h3>Database & Cloud</h3>
      <div className="skill-tags">
        <span>MongoDB</span>
        <span>Firebase</span>
        <span>SQL</span>
        <span>PL/SQL</span>
        <span>Oracle APEX</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">✦</span>
      <h3>Tools & Design</h3>
      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>Figma</span>
        <span>VS Code</span>
      </div>
    </div>

    <div className="skill-card game-dev-card">
      <span className="skill-icon">🎮</span>
      <h3>Game Development</h3>
      <div className="skill-tags">
        <span>Unity</span>
        <span>C#</span>
        <span>Unreal Engine</span>
      </div>
      <p className="self-learning">✦ Self-learning & exploring</p>
    </div>

  </div>

</section>
{/* EXPERIENCE SECTION */}
<section className="experience-section" id="experience">

  <div className="experience-heading">
    <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
    <h2>Experience & <span>Internships.</span></h2>
    <p>Learning, building and growing through real-world experiences.</p>
  </div>

  <div className="experience-timeline">
    <article className="experience-card">
      <div className="experience-date">DEC 2023 — FEB 2024</div>
      <div className="experience-content">
        <span className="experience-number">04 / FULL-STACK DEVELOPMENT</span>
        <h3>Full-Stack Web Development Intern</h3>
        <h4>Skolar</h4>
        <ul>
          <li>Optimized React.js components, reducing DOM re-renders by approximately 30%.</li>
          <li>Integrated frontend applications with Node.js REST APIs.</li>
          <li>Deployed applications on AWS EC2.</li>
          <li>Collaborated with development and design teams using Git in an Agile environment.</li>
        </ul>
        <div className="experience-tags">
          <span>React.js</span>
          <span>Node.js</span>
          <span>REST APIs</span>
          <span>AWS EC2</span>
          <span>Git</span>
        </div>
      </div>
    </article>
    <article className="experience-card">
      <div className="experience-date">JUL 2024 — SEP 2024</div>
      <div className="experience-content">
        <span className="experience-number">03 / MACHINE LEARNING</span>
        <h3>Machine Learning Intern</h3>
        <h4>Prodigy Infotech</h4>
        <ul>
          <li>Built and trained machine learning models using Python.</li>
          <li>Improved prediction accuracy by 20% through optimized preprocessing.</li>
        </ul>
        <div className="experience-tags">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>Data Preprocessing</span>
        </div>
      </div>
    </article>
    <article className="experience-card">
      <div className="experience-date">JAN 2025 — APR 2025</div>
      <div className="experience-content">
        <span className="experience-number">02 / ORACLE DEVELOPMENT</span>
        <h3>Oracle APEX Developer Intern</h3>
        <h4>Vibhathi Labs India Pvt. Ltd.</h4>
        <ul>
          <li>Built database-driven applications using Oracle APEX and PL/SQL.</li>
          <li>Designed interactive dashboards for real-time visualization.</li>
          <li>Developed SQL procedures and backend logic for ERP reporting.</li>
          <li>Worked on improving query performance and data retrieval efficiency.</li>
        </ul>
        <div className="experience-tags">
          <span>Oracle APEX</span>
          <span>SQL</span>
          <span>PL/SQL</span>
          <span>ERP</span>
        </div>
      </div>
    </article>

    

    

    

    <article className="experience-card">
      <div className="experience-date">DEC 2025 — FEB 2026</div>
      <div className="experience-content">
        <span className="experience-number">01 / DATA ANALYTICS</span>
        <h3>Data Analytics Intern</h3>
        <h4>Infosys Springboard</h4>
        <ul>
          <li>Analyzed and cleaned structured datasets using SQL and Python.</li>
          <li>Produced reports supporting data-driven decisions.</li>
        </ul>
        <div className="experience-tags">
          <span>Python</span>
          <span>SQL</span>
          <span>Data Analytics</span>
        </div>
      </div>
    </article>

  </div>
</section>
{/* CERTIFICATIONS & ACHIEVEMENTS */}
<section className="achievements-section" id="achievements">

  <div className="achievements-heading">
    <p className="eyebrow">MILESTONES & RECOGNITION</p>
    <h2>Certifications & <span>Achievements.</span></h2>
    <p>Continuous learning, technical growth and milestones along the way.</p>
  </div>

  <div className="certifications-grid">

    <article className="cert-card">
      <span className="cert-icon">☁</span>
      <span className="cert-category">CLOUD COMPUTING</span>
      <h3>AWS Certified Cloud Practitioner</h3>
      <p>Amazon Web Services</p>
    </article>

    <article className="cert-card">
      <span className="cert-icon">✦</span>
      <span className="cert-category">FRONTEND DEVELOPMENT</span>
      <h3>Meta Front-End Developer</h3>
      <p>Meta</p>
    </article>

    <article className="cert-card">
      <span className="cert-icon">✧</span>
      <span className="cert-category">MACHINE LEARNING</span>
      <h3>Machine Learning Specialization</h3>
      <p>DeepLearning.AI</p>
    </article>

    <article className="cert-card">
      <span className="cert-icon">▤</span>
      <span className="cert-category">DATA ANALYTICS</span>
      <h3>Google Data Analytics Professional Certificate</h3>
      <p>Google</p>
    </article>

    <article className="cert-card">
      <span className="cert-icon">◈</span>
      <span className="cert-category">CLOUD COMPUTING</span>
      <h3>Microsoft Azure Fundamentals</h3>
      <p>Microsoft</p>
    </article>

  </div>

<div className="patent-card">
  <div className="patent-top">
    <span className="patent-icon">◈</span>
    <span className="patent-label">PATENT APPLICATION</span>
  </div>

  <h3>AI-Based Robot for Clog Removal</h3>

  <p>
    An AI-powered robotic system designed to detect
    and remove drainage clogs using intelligent
    sensors, robotics and automated monitoring.
  </p>

  <div className="patent-details">
    <span>APPLICATION NO.</span>
    <strong>202441083969</strong>
    <span>STATUS</span>
    <strong>Published</strong>
  </div>

  <a
    href="https://www.quickcompany.in/patents/designing-an-artificial-intelligence-based-robot-for-clog-removal"
    target="_blank"
    rel="noopener noreferrer"
    className="patent-link"
  >
    View Patent Details ↗
  </a>
</div>


  <div className="achievement-highlight">
    <div className="achievement-top">
      <span className="achievement-label">FEATURED ACHIEVEMENT</span>
      <span className="achievement-icon">🏆</span>
    </div>

    <p className="achievement-category">STARTUP CAFÉ '24 · ANNA UNIVERSITY</p>

    <h3>Turning Ideas Into Impact.</h3>

    <div className="achievement-stats">
      <div>
        <strong>₹25,000</strong>
        <span>Seed Funding</span>
      </div>

      <div>
        <strong>3rd Place</strong>
        <span>Pitch Fest</span>
      </div>
    </div>

    <p className="achievement-description">
      Secured ₹25,000 in seed funding and achieved third place
      at Startup Café '24 Pitch Fest, Anna University.
      Selected for incubation at CBU (June 2024 – December 2026).
    </p>

    <span className="incubation-tag">
      ✦ SELECTED FOR INCUBATION
    </span>
  </div>

</section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">
        <div className="projects-heading">
          <p className="eyebrow">MY SELECTED WORK</p>
          <h2>Things I've <span>Built.</span></h2>
          <p>A collection of applications, experiments and ideas brought to life through code.</p>
        </div>

        <div className="projects-grid">

          <article className="project-card project-one">
            <div className="project-top">
              <span className="project-number">01 / AI PLATFORM</span>
              <span className="project-icon">✧</span>
            </div>
            <h3>Vertexa.AI</h3>
            <p>An AI voice-agent platform focused on creating intelligent voice interactions and automation experiences.</p>
            <div className="project-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
            </div>
            <div className="project-card-footer">
  <button
    className="project-view-button"
    onClick={() =>
      setSelectedProject({
        title: "Vertexa.AI",
        description: "AI voice-agent platform.",
        technologies: "React · Node.js · Express · MongoDB",
      })
    }
  >
    View Details ↗
  </button>

  <a
    href="https://vertexa-ai.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-link-button"
  >
    Live Demo ↗
  </a>
</div>
          </article>

          <article className="project-card project-two">
            <div className="project-top">
              <span className="project-number">02 / HEALTHCARE AI</span>
              <span className="project-icon">♡</span>
            </div>
            <h3>Healio</h3>
            <p>A multilingual AI healthcare assistant designed to support voice-based medical conversations and health information access.</p>
            <div className="project-tags">
              <span>Flutter</span>
              <span>Firebase</span>
              <span>Gemini AI</span>
              <span>Dart</span>
            </div>
            <div className="project-footer">
  <span>AI & MOBILE APP</span>

  <button
    className="project-view-button"
    onClick={() =>
      setSelectedProject({
        title: "Healio",
        description:
          "A multilingual AI healthcare assistant designed to support voice-based medical conversations and provide accessible health information.",
        technologies: "Flutter · Dart · Firebase · Gemini AI",
      })
    }
  >
    View Details ↗
  </button>
</div>
          </article>

          <article className="project-card project-three">
            <div className="project-top">
              <span className="project-number">03 / FOOD TECH</span>
              <span className="project-icon">⌘</span>
            </div>
            <h3>Elite Eats</h3>
            <p>A food delivery application featuring restaurant menus, cart management, favorites and order-related functionality.</p>
            <div className="project-tags">
              <span>React</span>
              <span>Tailwind CSS</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
            <div className="project-footer">
  <span>FULL STACK</span>

  <button
    className="project-view-button"
    onClick={() =>
      setSelectedProject({
        title: "Elite Eats",
        description:
          "A food delivery application featuring restaurant menus, cart management, favorites and order-related functionality.",
        technologies: "React · Tailwind CSS · Node.js · MongoDB",
      })
    }
  >
    View Details ↗
  </button>
</div>
          </article>

          <article className="project-card project-four">
            <div className="project-top">
              <span className="project-number">04 / WEB APPLICATION</span>
              <span className="project-icon">▤</span>
            </div>
            <h3>E-Learning Portal</h3>
            <p>A role-based learning management portal with separate experiences for administrators, instructors and students.</p>
            <div className="project-tags">
              <span>Oracle APEX</span>
              <span>SQL</span>
              <span>PL/SQL</span>
            </div>
            <div className="project-footer">
  <span>WEB DEVELOPMENT</span>

  <button
    className="project-view-button"
    onClick={() =>
      setSelectedProject({
        title: "E-Learning Portal",
        description:
          "A role-based learning management portal with separate dashboards and experiences for administrators, instructors and students.",
        technologies: "Oracle APEX · SQL · PL/SQL",
      })
    }
  >
    View Details ↗
  </button>
</div>
          </article>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's build
            <span> something amazing.</span>
          </h2>

          <p className="contact-description">
            I'm open to exciting opportunities, collaborations and
            conversations about technology, AI and development.
          </p>

          <a
            href="mailto:yuvashrikarunakaran60@gmail.com"
            className="contact-button"
          >
            Get in Touch <span>↗</span>
          </a>

          <div className="social-links">
  <a
    href="https://www.linkedin.com/in/yuvashri-karunakaran-070447226i6iyu/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn Profile"
    title="LinkedIn"
  >
    <span className="linkedin-icon">in</span>
  </a>

  <a
    href="https://github.com/yuvashrikarunakaran"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub Profile"
    title="GitHub"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.17 3.56 1.56.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
      />
    </svg>
  </a>
</div>
        </div>

        <p className="contact-footer">
          DESIGNED & BUILT BY YUVASHRI · 2026
        </p>
      </section>
      {/* PROJECT DETAILS MODAL */}
{selectedProject && (
  <div
    className="project-modal-overlay"
    onClick={() => setSelectedProject(null)}
  >
    <div
      className="project-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="modal-close"
        onClick={() => setSelectedProject(null)}
        aria-label="Close project details"
      >
        ×
      </button>

      <p className="eyebrow">PROJECT DETAILS</p>

      <h2>{selectedProject.title}</h2>

      <p className="modal-description">
        {selectedProject.description}
      </p>

      <div className="modal-tech">
        <span>TECH STACK</span>
        <p>{selectedProject.technologies}</p>
      </div>

      <button
        className="modal-done"
        onClick={() => setSelectedProject(null)}
      >
        Close Window
      </button>
    </div>
  </div>
)}



    </main>
  );
}
