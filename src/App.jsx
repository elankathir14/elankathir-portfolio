
import React, { useState } from "react";
import "./App.css";

const skills = [
  { name: "Java", level: "Programming" },
  { name: "Python", level: "Programming" },
  { name: "SQL", level: "Database" },
  { name: "HTML", level: "Frontend" },
  { name: "CSS", level: "Frontend" },
  { name: "Git & GitHub", level: "Tools" },
  { name: "Machine Learning", level: "AI / ML" },
  { name: "AI Tools", level: "Technology" },
  { name: "Problem Solving", level: "Core Skill" },
];

const projects = [
  {
    id: "aquatrace-ai",
    displayOrder: 1,
    title: "AquaTrace AI – Plastic Pollution Tracking System",
    category: "AI & COMPUTER VISION",
    description:
      "An AI-powered marine plastic pollution monitoring platform that detects plastic waste from uploaded images, tracks pollution observations, identifies pollution hotspots, predicts drift patterns and supports cleanup activities.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "YOLOv8"],
    github:
      "https://github.com/elankathir14/Plastic_pollution_TrackingSystem",
  },
  {
    id: "vehicle-service-booking",
    displayOrder: 2,
    title: "Vehicle Service Booking System",
    category: "WEB DEVELOPMENT",
    description:
      "A web-based vehicle service management platform that allows customers to register vehicles, book service appointments and manage vehicle servicing activities.",
    tech: ["Python", "Flask", "HTML", "CSS", "SQL"],
    github:
      "https://github.com/elankathir14/VEHICLE-SERVICE-BOOKING-SYSTEM",
  },
  {
    id: "task-flow",
    displayOrder: 3,
    title: "Task Flow",
    category: "PRODUCTIVITY & WEB APP",
    description:
      "A task management and productivity application featuring a project workspace, Kanban workflow board with drag-and-drop, deadline calendar, search filters and dark/light theme support.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    github: "https://github.com/elankathir14/TaskFlow",
  },
];

const orderedProjects = [...projects].sort(
  (a, b) => a.displayOrder - b.displayOrder
);

const PROJECT_ICONS = {
  "aquatrace-ai": (
    <>
      <circle cx="12" cy="11" r="3" />
      <path d="M5.5 11a6.5 6.5 0 0 1 13 0" />
      <path d="M2.5 16c2.2 1.4 4.3 1.4 6.3 0 2-1.4 4.2-1.4 6.4 0 2 1.4 4.1 1.4 6.3 0" />
      <path d="M4.5 20c1.8 1 3.5 1 5.2 0 1.8-1 3.6-1 5.4 0 1.7 1 3.4 1 5.2 0" />
    </>
  ),
  "vehicle-service-booking": (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  "task-flow": (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M9 4v16" />
      <path d="M15 4v16" />
      <path d="M5 9h2" />
      <path d="M11 11h2" />
      <path d="M17 8h2" />
    </>
  ),
};

function ProjectVisualIcon({ projectId }) {
  const paths = PROJECT_ICONS[projectId];
  if (!paths) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="github-btn-icon"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const certifications = [
  {
    title: "Python Foundation",
    provider: "Infosys",
    description: "Python programming fundamentals",
  },
  {
    title: "Pega Internship",
    provider: "Pega",
    description: "Internship experience and practical learning",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          ELAN<span>KATHIR</span><b>.</b>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <a className="nav-button" href="#contact">
          Let's Talk ↗
        </a>
      </header>

      {/* HERO */}
      <section className="hero section" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO LEARNING & OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, WORLD! I'M</p>

          <h1>
            Elankathir
            <br />
            <span>K.</span>
          </h1>

          <h2>
            AI & Data Science <span>Developer</span>
          </h2>

          <p className="hero-description">
            I build intelligent solutions, explore emerging technologies and
            turn ideas into practical digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work ↗
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/elankathir14"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/elankathir-k-38bb013b1/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://leetcode.com/u/Elankathir14/"
              target="_blank"
              rel="noreferrer"
            >
              LeetCode ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="profile-card">
            <div className="profile-icon">EK<span>.</span></div>
            <p className="profile-label">DEVELOPER PROFILE</p>
            <h3>Think. Build. Innovate.</h3>
            <p className="profile-subtitle">
              Turning curiosity into technology.
            </p>
            <div className="profile-tags">
              <span>AI</span>
              <span>JAVA</span>
              <span>PYTHON</span>
            </div>
            <div className="card-bottom">
              <span>BASED IN INDIA</span>
              <span>● AVAILABLE</span>
            </div>
          </div>
          <div className="floating-chip chip-one">{"{ }"} Code</div>
          <div className="floating-chip chip-two">✦ Innovation</div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat">
          <h3>8.33</h3>
          <p>CGPA</p>
        </div>
        <div className="stat">
          <h3>03+</h3>
          <p>PROJECTS</p>
        </div>
        <div className="stat">
          <h3>09+</h3>
          <p>TECHNICAL SKILLS</p>
        </div>
        <div className="stat">
          <h3>2029</h3>
          <p>GRADUATION</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About <span>Me.</span></h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h3>Curious mind. <span>Creative builder.</span></h3>
            <p>
              I'm Elankathir K., a second-year B.Tech Artificial Intelligence
              and Data Science student at VSB Engineering College, Karur.
            </p>
            <p>
              I'm passionate about programming, artificial intelligence,
              machine learning and software development. I enjoy learning
              new technologies and building projects that solve real-world
              problems.
            </p>
            <p>
              My current focus is strengthening my development skills,
              improving problem-solving abilities and gaining practical
              industry experience.
            </p>
            <a href="#contact" className="text-link">
              Let's connect ↗
            </a>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span>01 / EDUCATION</span>
              <h3>B.Tech – AI & DS</h3>
              <p>VSB Engineering College, Karur</p>
            </div>
            <div className="detail-card">
              <span>02 / INTEREST</span>
              <h3>AI & Software</h3>
              <p>Intelligent applications and development</p>
            </div>
            <div className="detail-card">
              <span>03 / CURRENT FOCUS</span>
              <h3>Building & Learning</h3>
              <p>Projects, coding and problem solving</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2>Technical <span>Skills.</span></h2>
          <p className="section-description">
            Technologies and tools I'm learning and working with.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.name}>
              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.level}</p>
              </div>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Featured <span>Projects.</span></h2>
          <p className="section-description">
            A few ideas transformed into practical projects.
          </p>
        </div>

        <div className="projects-grid">
          {orderedProjects.map((project, index) => {
            const projectNumber = String(index + 1).padStart(2, "0");
            return (
              <article className="project-card" key={project.id}>
                <div className="project-top">
                  <span className="project-number">{projectNumber}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-visual">
                  <div className="project-icon-wrap">
                    <ProjectVisualIcon projectId={project.id} />
                  </div>
                  <span className="visual-caption">
                    PROJECT / {projectNumber}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {project.github ? (
                    <a
                      className="project-github-btn"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GitHubIcon />
                      <span>View on GitHub</span>
                      <span className="btn-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <span className="project-link project-private">
                      Project details available on request
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section education-section" id="education">
        <div className="section-heading">
          <p className="eyebrow">MY ACADEMIC JOURNEY</p>
          <h2>Education & <span>Experience.</span></h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <p className="timeline-date">2025 – 2029</p>
            <h3>B.Tech – Artificial Intelligence and Data Science</h3>
            <h4>VSB Engineering College, Karur</h4>
            <p>Currently pursuing second year · CGPA: 8.33</p>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <p className="timeline-date">INTERNSHIP</p>
            <h3>Pega Internship</h3>
            <h4>Pega</h4>
            <p>Practical exposure and professional learning.</p>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <p className="timeline-date">SCHOOL EDUCATION</p>
            <h3>Higher Secondary Education</h3>
            <h4>AKT School, Kallakurichi</h4>
            <p>HSC: 83% · SSLC: 63.4%</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section certifications-section">
        <div className="section-heading">
          <p className="eyebrow">CONTINUOUS LEARNING</p>
          <h2>Certifications & <span>Achievements.</span></h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div className="cert-card" key={cert.title}>
              <span className="cert-icon">✦</span>
              <span className="cert-index">0{index + 1}</span>
              <h3>{cert.title}</h3>
              <h4>{cert.provider}</h4>
              <p>{cert.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="contact-box">
          <p className="eyebrow">HAVE AN IDEA?</p>
          <h2>Let's build something <span>great.</span></h2>
          <p>
            Interested in collaboration, projects, internships or just
            connecting? My inbox is open.
          </p>

          <a
            className="btn btn-primary"
            href="mailto:elankathir142008@gmail.com"
          >
            Send Me an Email ↗
          </a>

          <div className="contact-links">
            <a href="mailto:elankathir142008@gmail.com">Email</a>
            <a
              href="https://www.linkedin.com/in/elankathir-k-38bb013b1/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/elankathir14"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://leetcode.com/u/Elankathir14/"
              target="_blank"
              rel="noreferrer"
            >
              LeetCode
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          ELAN<span>KATHIR</span><b>.</b>
        </a>
        <p>Designed & built with React by Elankathir K.</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
