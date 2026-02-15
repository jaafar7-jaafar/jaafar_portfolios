import React, { useEffect, useRef, useState } from "react";
import profileImg from "../assets/profile.jpeg";
import "./Home.css";

// ---- Social Links Data ----
const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/jaafar7-jaafar",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: "#e8e8e8",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jaafar-jaafar-2a47a63b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "#0A66C2",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/jaafarjaafar7?igsh=bWgwNHFlOGE1bWpv&utm_source=qr",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
    color: "#E1306C",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/96176122418",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
    color: "#25D366",
  },
];

// ---- Skills Data ----
const skills = [
  { name: "React.js", level: 92, category: "Frontend" },
  { name: "JavaScript (ES6+)", level: 90, category: "Frontend" },
  { name: "TypeScript", level: 80, category: "Frontend" },
  { name: "HTML5 & CSS3", level: 95, category: "Frontend" },
  { name: "Next.js", level: 78, category: "Frontend" },
  { name: "Node.js", level: 72, category: "Backend" },
  { name: "Tailwind CSS", level: 88, category: "Frontend" },
  { name: "Git & GitHub", level: 85, category: "Tools" },
  { name: "Figma / UI Design", level: 70, category: "Design" },
  { name: "REST APIs", level: 82, category: "Backend" },
  { name: "PHP", level: 82, category: "Backend" },
];

// ---- Projects Data ----
const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-featured shopping platform with cart, auth, and payment integration. Built with React, Redux, and Node.js.",
    tags: ["React", "Node.js", "Mysql", "Stripe"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    title: "coachylb.com",
    description:
      "A huge Fitness online SaaS you can check it on the net.",
    tags: ["PHP", "HTML", "CSS"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Portfolio Dashboard",
    description:
      "Admin dashboard with data visualization, dark/light mode, and responsive tables.",
    tags: ["React", "Recharts", "Tailwind"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Weather App",
    description:
      "Location-aware weather forecast with animated weather icons and 7-day forecast.",
    tags: ["JavaScript", "OpenWeather API", "CSS3"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Nutrition Web app",
    description:
      "A nutrition web app for dietitions ",
    tags: ["React.js", "Express", "TailWind"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Task Manager",
    description:
      "Drag-and-drop Kanban board with local storage persistence and priority labels.",
    tags: ["React", "DnD Kit", "TypeScript"],
    link: "#",
    github: "#",
    featured: false,
  },
];

// ---- Reveal Hook ----
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ---- Skill Bar Component ----
function SkillBar({ name, level, category, delay }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-level">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width: animated ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

// ---- Main Component ----
export default function Home() {
  const heroRef = useRef(null);
  const aboutRef = useReveal();
  const skillsRef = useReveal();
  const projectsRef = useReveal();
  const contactRef = useReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  // Parallax effect on hero
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleFormChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setFormStatus(""), 4000);
    }, 1500);
  };

  return (
    <main className="home">
      {/* ======== HERO SECTION ======== */}
      <section id="home" className="hero-section">
        {/* Animated background */}
        <div className="hero-bg">
          <div
            className="orb orb-cyan"
            style={{ width: 600, height: 600, top: "-100px", left: "-150px" }}
          />
          <div
            className="orb orb-purple"
            style={{ width: 500, height: 500, top: "50%", right: "-100px" }}
          />
          <div
            className="orb orb-pink"
            style={{ width: 400, height: 400, bottom: "-50px", left: "30%" }}
          />
          <div className="hero-grid" />
        </div>

        <div className="hero-content" ref={heroRef}>
          <div className="hero-badge">
            <span className="badge-dot" />
            <span>Available for Work</span>
          </div>

          <div className="hero-text">
            <div className="hero-greeting">Hello, I'm</div>
            <h1 className="hero-name">
              <span className="name-line">Jaafar</span>
              <span className="name-line accent-line">Jaafar</span>
            </h1>
            <p className="hero-tagline">
              Crafting <span className="highlight">immersive</span> web
              experiences with pixel-perfect precision and cutting-edge
              technology.
            </p>
          </div>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View My Work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M8 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                data-hover
                title={s.name}
                style={{ "--hover-color": s.color }}
              >
                {s.icon}
              </a>
            ))}
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">2+</span>
              <span className="stat-label">Years Exp.</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">20+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Clients</span>
            </div>
          </div>
        </div>

        {/* Profile Image */}
        <div className="hero-image-wrapper">
          <div className="hero-image-glow" />
          <div className="hero-image-ring" />
          <div className="hero-image-ring ring-2" />
          <img
            src={profileImg}
            alt="Jaafar - Web Developer"
            className="hero-image"
          />
          <div className="floating-badge badge-react">
            <svg viewBox="0 0 24 24" fill="#61DAFB" width="18" height="18">
              <circle cx="12" cy="11.191" r="2.503" />
              <path
                d="M12 5.965c2.576 0 4.957.354 6.785.924.237.075.463.154.677.237.879.342 1.573.75 2.034 1.185.461.434.704.893.704 1.38s-.243.946-.704 1.38c-.461.434-1.155.843-2.034 1.185a16.566 16.566 0 0 1-.677.237c-1.828.57-4.209.924-6.785.924s-4.957-.354-6.785-.924a16.583 16.583 0 0 1-.677-.237c-.879-.342-1.573-.751-2.034-1.185C2.043 10.637 1.8 10.178 1.8 9.691s.243-.946.704-1.38c.461-.434 1.155-.843 2.034-1.185.214-.083.44-.162.677-.237C7.043 6.319 9.424 5.965 12 5.965z"
                fill="#61DAFB"
                fillOpacity=".3"
              />
            </svg>
            React.js
          </div>
          <div className="floating-badge badge-js">
            <span
              style={{ color: "#F7DF1E", fontWeight: 800, fontSize: "14px" }}
            >
              JS
            </span>
            JavaScript
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span>Scroll Down</span>
        </div>
      </section>

      {/* ======== ABOUT SECTION ======== */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="reveal" ref={aboutRef}>
            <div className="section-label">About Me</div>
            <div className="about-grid">
              <div className="about-text">
                <h2 className="section-title">
                  Passionate about creating
                  <br />
                  <span className="gradient-text">digital masterpieces</span>
                </h2>
                <p className="about-desc">
                  I'm Jaafar, a Frontend Web Developer with 2+ years of experience
                  building modern, responsive, and performant web applications.
                  I specialize in React.js and love transforming complex designs
                  into elegant user experiences.
                </p>
                <p className="about-desc">
                  Based in Lebanon 🇱🇧, I work with clients worldwide, delivering
                  pixel-perfect interfaces that combine great design with clean,
                  maintainable code. I'm passionate about performance,
                  accessibility, and staying on the bleeding edge of frontend
                  tech.
                </p>
                <div className="about-info-grid">
                  <div className="info-item">
                    <span className="info-label">Name</span>
                    <span className="info-value">Jaafar</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Phone</span>
                    <span className="info-value">+961 76 122 418</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Location</span>
                    <span className="info-value">Lebanon 🇱🇧</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Email</span>
                    <span className="info-value">jaafarjaafar380@gmail.com</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Experience</span>
                    <span className="info-value">2+ Years</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Available</span>
                    <span className="info-value available">For Hire ✓</span>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="btn-primary inline-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Get Cv
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 2v8M4 7l4 4 4-4M2 13h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="about-image-col">
                <div className="about-image-card">
                  <img src={profileImg} alt="Omar" className="about-image" />
                  <div className="about-image-overlay" />
                </div>
                <div className="about-exp-badge">
                  <span className="exp-number">2+</span>
                  <span className="exp-text">
                    Years of
                    <br />
                    Experience
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======== SKILLS SECTION ======== */}
      <section id="skills" className="skills-section">
        <div className="container">
          <div className="reveal" ref={skillsRef}>
            <div className="section-label">My Skills</div>
            <h2 className="section-title">
              Technical <span className="gradient-text">Expertise</span>
            </h2>
            <p className="section-subtitle">
              A toolkit of modern technologies I use to build fast, scalable,
              and beautiful web apps.
            </p>

            <div className="skills-grid">
              {skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  category={skill.category}
                  delay={i * 80}
                />
              ))}
            </div>

            {/* Tech icons row */}
            <div className="tech-icons-row">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Tailwind",
                "Git",
                "Figma",
                "MongoDB",
                "PHP",
              ].map((tech) => (
                <div className="tech-pill" key={tech}>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======== PROJECTS SECTION ======== */}
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="reveal" ref={projectsRef}>
            <div className="section-label">My Work</div>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              A selection of projects I've built — from concept to deployment.
            </p>

            <div className="projects-grid">
              {projects.map((project, i) => (
                <div
                  className={`project-card ${project.featured ? "featured" : ""}`}
                  key={project.title}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {project.featured && (
                    <div className="featured-badge">Featured</div>
                  )}
                  <div className="project-top">
                    <div className="project-folder">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--accent-cyan)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                    <div className="project-links">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                        data-hover
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          width="18"
                          height="18"
                        >
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Demo"
                        data-hover
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          width="18"
                          height="18"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======== CONTACT SECTION ======== */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="reveal" ref={contactRef}>
            <div className="section-label">Contact</div>
            <h2 className="section-title">
              Let's <span className="gradient-text">Work Together</span>
            </h2>
            <p className="section-subtitle">
              Have a project in mind? I'd love to hear about it. Drop me a
              message and let's make something amazing.
            </p>

            <div className="contact-grid">
              {/* Contact Info */}
              <div className="contact-info">
                <div className="contact-card">
                  <div className="contact-icon">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <span className="contact-card-label">Phone / WhatsApp</span>
                    <a
                      href="https://wa.me/96176122418"
                      className="contact-card-value"
                    >
                      +961 76 122 418
                    </a>
                  </div>
                </div>
                <div className="contact-card">
                  <div className="contact-icon">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <span className="contact-card-label">Email</span>
                    <a
                      href="mailto:ook472815@gmail.com"
                      className="contact-card-value"
                    >
                     jaafarjaafar380@gmail.com
                    </a>
                  </div>
                </div>

                {/* Social links */}
                <div className="contact-socials">
                  <p className="contact-socials-title">Find me on</p>
                  <div className="contact-social-row">
                    {socialLinks.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-btn"
                        style={{ "--hover-color": s.color }}
                        data-hover
                      >
                        {s.icon}
                        <span>{s.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="your name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={`btn-primary form-submit ${formStatus}`}
                  disabled={formStatus === "sending"}
                >
                  {formStatus === "sending" && (
                    <>
                      <div className="btn-spinner" />
                      Sending...
                    </>
                  )}
                  {formStatus === "sent" && (
                    <>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M2 8l4 4 8-8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Message Sent!
                    </>
                  )}
                  {!formStatus && (
                    <>
                      Send Message
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M2 8h12M9 3l5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ======== FOOTER ======== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <p className="footer-copy">
              © 2026 <span className="gradient-text">Jaafar</span>. Crafted with
              ❤️ in Lebanon
            </p>
            <div className="footer-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social"
                  title={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
