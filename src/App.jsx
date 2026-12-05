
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
    number: "01",
    title: "Vehicle Service Booking System",
    category: "WEB DEVELOPMENT",
    description:
      "A web-based platform designed to simplify vehicle service bookings, customer registration and service management.",
    tech: ["Python", "HTML", "CSS", "SQL"],
    github:
      "https://github.com/elankathir14/VEHICLE-SERVICE-BOOKING-SYSTEM",
  },
  {
    number: "02",
    title: "AI Config Drift Detector",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "A configuration comparison tool that detects differences between JSON and YAML files and highlights changes based on their impact.",
    tech: ["Python", "JSON", "YAML", "DeepDiff"],
    github: "https://github.com/elankathir14/config-drift-detector",
  },
  {
    number: "03",
    title: "AI-Based Crop Yield Prediction",
    category: "MACHINE LEARNING",
    description:
      "A smart dashboard concept for crop yield prediction using agricultural inputs such as soil, rainfall, temperature and irrigation.",
    tech: ["Python", "Machine Learning", "Dashboard"],
    github: "",
  },
];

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
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-visual">
                <div className="visual-symbol">
                  {project.number === "01"
                    ? "⌘"
                    : project.number === "02"
                    ? "{" + "}" 
                    : "✳"}
                </div>
                <span className="visual-caption">PROJECT / {project.number}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {project.github ? (
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub ↗
                </a>
              ) : (
                <span className="project-link project-private">
                  Project details available on request
                </span>
              )}
            </article>
          ))}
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
