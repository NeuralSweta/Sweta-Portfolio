
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Code2,
  Moon,
  Sun,
  Menu,
  X,
  Mail,
  MapPin,
  GraduationCap,
  ExternalLink,
  Sparkles,
  Brain,
  Database,
  Terminal,
} from "lucide-react";
import "./styles.css";

function GithubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.01 2.9 1.44.1-.71.39-1.2.71-1.47-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.54.23 2.69.11 2.97.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.25-5.1 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53C22 2.68 21.31 2 20.45 2ZM8.06 18.34H5.1V9.8h2.96v8.54ZM6.58 8.63a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.26 9.71h-2.95v-4.15c0-.99-.02-2.27-1.39-2.27-1.39 0-1.6 1.08-1.6 2.2v4.22H9.94V9.8h2.84v1.17h.04c.4-.74 1.36-1.52 2.8-1.52 2.99 0 3.22 1.97 3.22 4.53v4.36Z" />
    </svg>
  );
}

const links = {
  github: "https://github.com/NeuralSweta",
  linkedin: "https://www.linkedin.com/in/sweta-jha-ab1a8b35b/",
  leetcode: "https://leetcode.com/u/Swetajha_11/",
  email: "mailto:swetajhaofficial11@gmail.com",
};

const projects = [
  {
    name: "Bodhi",
    subtitle: "AI-Powered Repository Understanding",
    description:
      "An intelligent codebase understanding platform that helps developers explore large repositories, understand architecture, trace code relationships, and resolve issues with AI-assisted explanations.",
    tags: ["React", "Node.js", "MongoDB", "RAG", "Tree-sitter", "LLMs"],
    icon: Brain,
    color: "purple",
    github: "https://github.com/NeuralSweta/Bodhi",
    featured: true,
  },
  {
    name: "CityFlow",
    subtitle: "Smart Urban Traffic & Route Intelligence",
    description:
      "A smart city mobility platform focused on route intelligence and helping users navigate urban roads with useful traffic and accessibility considerations.",
    tags: ["React", "Node.js", "REST API", "Maps", "Backend"],
    icon: Database,
    color: "blue",
    github: "https://github.com/NeuralSweta/City_Flow",
    live: "https://cityflow-4py4.vercel.app/",
    featured: false,
  },
];

const skills = [
  { category: "Languages", items: ["C++", "Python", "JavaScript"] },
  { category: "Frontend", items: ["React", "HTML", "CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { category: "AI & Data", items: ["LLMs", "RAG", "MongoDB", "PostgreSQL"] },
  { category: "Core CS", items: ["DSA", "OOP", "DBMS", "OS", "Computer Networks"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-mark">S</span>
          <span>Sweta Jha<span className="logo-dot">.</span></span>
        </a>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              Open to internships & opportunities
            </div>

            <span className="hero-eyebrow">COMPUTER SCIENCE UNDERGRADUATE</span>

            <h1>
              Hi, I'm
              <br />
              <span className="gradient-text">Sweta Jha.</span>
              <br />
              <span className="hero-role">Full Stack Developer</span>
              <br />
              <span className="hero-role">& AI Engineer.</span>
            </h1>

            <p className="hero-description">
              I build intelligent, scalable web applications and explore how AI
              can make software development smarter. I love solving problems,
              learning deeply, and turning ideas into real products.
            </p>

            <div className="hero-buttons">
              <a className="button primary" href="#projects">
                Explore Projects <ArrowUpRight size={18} />
              </a>

              <a className="button secondary" href={links.email}>
                Get in Touch <Mail size={18} />
              </a>
            </div>

            <div className="social-links">
              <a href={links.github} target="_blank" rel="noreferrer">
                <GithubIcon size={18} /> GitHub <ArrowUpRight size={13} />
              </a>

              <a href={links.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon size={18} /> LinkedIn <ArrowUpRight size={13} />
              </a>

              <a href={links.leetcode} target="_blank" rel="noreferrer">
                <Code2 size={18} /> LeetCode <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="profile-card">
              <div className="profile-glow" />

              <img
                src="/sweta-profile.webp"
                alt="Sweta Jha"
                className="profile-image"
              />

              <div className="profile-caption">
                <Sparkles size={16} />
                <span>Building with curiosity</span>
              </div>
            </div>

            <div className="floating-badge badge-code">
              <Code2 size={19} />
              <span>Full Stack</span>
            </div>

            <div className="floating-badge badge-ai">
              <Brain size={19} />
              <span>AI / RAG</span>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="eyebrow">A little about me</span>
            <h2>
              Curious mind.
              <br />
              <span className="gradient-text">Builder mindset.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <p>
                I'm a Computer Science undergraduate who enjoys building
                full-stack applications and exploring practical AI systems.
                I believe the best way to learn is to build, test, understand,
                and improve.
              </p>

              <p>
                Currently focused on strengthening my engineering fundamentals,
                creating meaningful projects, and preparing for product-based
                software engineering opportunities.
              </p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number">8.75</span>
                <span className="stat-label">CGPA</span>
              </div>

              <div className="stat-card">
                <span className="stat-number">02</span>
                <span className="stat-label">Featured Projects</span>
              </div>

              <div className="stat-card">
                <span className="stat-number">CSE</span>
                <span className="stat-label">Undergraduate</span>
              </div>

              <div className="stat-card">
                <span className="stat-number">AI + Web</span>
                <span className="stat-label">Focus Areas</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="eyebrow">My toolkit</span>
            <h2>
              Skills & <span className="gradient-text">technologies.</span>
            </h2>
            <p>
              Tools and technologies I use to build applications and explore
              intelligent software.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.category}>
                <div className="skill-icon">
                  <Terminal size={20} />
                </div>

                <h3>{skill.category}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="eyebrow">Selected work</span>
            <h2>
              Projects that <span className="gradient-text">matter.</span>
            </h2>
            <p>
              Learning by building real applications and solving practical
              problems.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => {
              const ProjectIcon = project.icon;

              return (
                <article
                  className={`project-card ${project.featured ? "featured" : ""}`}
                  key={project.name}
                >
                  <div className="project-topline">
                    <span className="project-index">
                      PROJECT / 0{index + 1}
                    </span>

                    <div className={`project-icon ${project.color}`}>
                      <ProjectIcon size={24} />
                    </div>
                  </div>

                  <span className="project-label">
                    {project.featured ? "AI & DEVELOPER TOOLS" : "SMART CITY"}
                  </span>

                  <h3>{project.name}</h3>
                  <h4>{project.subtitle}</h4>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      className="project-cta"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GithubIcon size={17} />
                      View source
                      <ArrowUpRight size={15} />
                    </a>

                    {project.live && (
                      <a
                        className="project-cta secondary-cta"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live demo
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <span className="eyebrow">Academic journey</span>
            <h2>
              Education & <span className="gradient-text">growth.</span>
            </h2>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={27} />
            </div>

            <div className="education-content">
              <span className="education-date">2024 — 2028</span>
              <h3>Bachelor of Technology — Computer Science</h3>
              <p>Galgotias University</p>

              <div className="education-meta">
                <span>
                  <MapPin size={15} />
                  Greater Noida, India
                </span>
              </div>
            </div>

            <div className="cgpa">
              <span>CGPA</span>
              <strong>8.75</strong>
              <small>/ 10</small>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <div className="contact-glow" />

            <span className="eyebrow">Let's connect</span>

            <h2>
              Have an opportunity or
              <br />
              <span className="gradient-text">an interesting idea?</span>
            </h2>

            <p>
              I'm always open to learning, collaborating, and building
              something meaningful.
            </p>

            <a className="button primary" href={links.email}>
              Say Hello <Mail size={18} />
            </a>

            <div className="contact-socials">
              <a href={links.github} target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub
              </a>

              <a href={links.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon /> LinkedIn
              </a>

              <a href={links.leetcode} target="_blank" rel="noreferrer">
                <Code2 /> LeetCode
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          <span className="logo-mark">S</span>
          <span>Sweta Jha<span className="logo-dot">.</span></span>
        </a>

        <p>Designed & built with curiosity. © {new Date().getFullYear()} Sweta Jha</p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
