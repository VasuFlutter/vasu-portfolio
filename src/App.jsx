import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Smartphone,
  Code2,
  Layers3,
  Database,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "GroFuze",
    category: "FOOD & GROCERY DELIVERY",
    period: "June 2025 — Present",
    description:
      "An on-demand food and grocery delivery platform connecting customers with products, stores and delivery services.",
    contribution:
      "Developed responsive marketplace, product, cart, checkout, order and profile experiences. Integrated APIs, payment services, maps and notifications.",
    stack: ["Flutter", "Dart", "Provider", "Dio", "Firebase", "Razorpay"],
    link: "https://play.google.com/store/apps/details?id=com.grofuze.customer",
    linkText: "View live app",
    symbol: "G",
  },
  {
    number: "02",
    name: "The PINN",
    category: "NEWS & CONTENT PLATFORM",
    period: "November 2024 — June 2025",
    description:
      "A news platform featuring categories, trending headlines, detailed articles and user-submitted news for editorial review.",
    contribution:
      "Built application screens using MVVM and Provider, integrated REST APIs, implemented news submission, profile features and Google Maps integration.",
    stack: ["Flutter", "Dart", "MVVM", "Provider", "REST API", "Google Maps"],
    link: "",
    linkText: "",
    symbol: "P",
  },
  {
    number: "03",
    name: "WillWing Catalogue",
    category: "HRMS APPLICATION",
    period: "May 2024 — November 2024",
    description:
      "An HRMS application designed to manage employee attendance, leave requests, payslips and employee profiles.",
    contribution:
      "Developed attendance calendar, leave management, profile and payslip features with local database storage and cloud integration.",
    stack: ["Flutter", "Dart", "SQLite", "Supabase", "Provider", "MVVM"],
    link: "",
    linkText: "",
    symbol: "W",
  },
];

const expertise = [
  {
    icon: Smartphone,
    title: "Cross-platform Development",
    description:
      "Building responsive applications for Android, Web and Windows.",
    skills: ["Flutter", "Dart", "Flutter Web", "Responsive UI"],
  },
  {
    icon: Layers3,
    title: "Architecture & State",
    description:
      "Creating maintainable application structures and managing complex UI states.",
    skills: ["Provider", "Riverpod", "BLoC", "MVVM"],
  },
  {
    icon: Database,
    title: "Backend & Integrations",
    description:
      "Connecting applications with APIs, databases and third-party services.",
    skills: ["REST APIs", "Firebase", "Supabase", "SQLite"],
  },
  {
    icon: Code2,
    title: "Tools & Quality",
    description:
      "Developing, debugging, testing and maintaining production applications.",
    skills: ["Git", "GitHub", "Appium", "CI/CD", "Unit Testing"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      {/* Navigation */}
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          VASU{"\u00A0 \u00A0"}TATAPUDI
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "navigation open" : "navigation"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a className="button-primary" href="#projects">
              View my projects <ArrowUpRight size={17} />
            </a>

            <a
              className="button-secondary"
              href="/Vasu_Tatapudi_Flutter_Resume.pdf"
              download="Vasu_Tatapudi_Flutter_Resume.pdf"
            >
              Download Resume <ArrowDownRight size={17} />
            </a>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Flutter Developer
            <br />
            building cross-platform apps
            <br />
            <span>for real-world impact.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            I'm Vasu Tatapudi, a Flutter Developer with 2+ years
            of professional experience building applications for
            Android, Web and Windows. I specialize in Flutter,
            Dart, state management, REST API integration and
            third-party services.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a className="button-primary" href="#projects">
              View my projects <ArrowUpRight size={17} />
            </a>

            <a className="button-secondary" href="#contact">
              Contact me <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="art-topline">
            <span></span>
          </div>

          <div className="art-monogram">V</div>

          <div className="art-bottom">
            <div>
              <span className="art-label">SPECIALIZATION</span>
              <strong>Flutter & Cross-platform</strong>
            </div>

            <div className="art-location">
              <MapPin size={15} />
              Visakhapatnam, India
            </div>
          </div>

          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
        </motion.div>

        <div className="hero-index">
          <span>01</span>
          <span className="index-line" />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </section>

      {/* Introduction Strip */}
      <section className="intro-strip">
        <div className="section-shell intro-inner">
          <span>02+ YEARS OF EXPERIENCE</span>
          <span className="intro-separator">✳</span>
          <span>ANDROID · WEB · WINDOWS</span>
          <span className="intro-separator">✳</span>
          <span>DESIGNING & DEVELOPING</span>
        </div>
      </section>

      {/* About */}
      <section className="content-section section-shell" id="about">
        <div className="section-heading">
          <span className="eyebrow">01 / A LITTLE ABOUT ME</span>

          <h2>
            Building applications.
            <br />
            <span>Solving real-world problems.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-lead">
            <p>
              I'm passionate about transforming ideas into
              reliable, intuitive and user-focused applications.
            </p>
          </div>

          <div className="about-detail">
            <p>
              I am a Flutter Developer with 2+ years of professional
              experience designing, developing and maintaining
              cross-platform applications for Android, Web and
              Windows. I have contributed to consumer-facing
              products, enterprise applications and business
              solutions.
            </p>

            <p>
              My technical expertise includes Flutter, Dart,
              Provider, Riverpod, BLoC, MVVM architecture,
              REST API integration, SQLite, Supabase and Firebase.
              I also have hands-on experience integrating third-party
              services such as Google Maps, authentication,
              push notifications and payment gateways.
            </p>

            <p>
              I focus on building responsive user interfaces,
              writing clean and maintainable code, optimizing
              application performance and delivering reliable
              solutions that meet real-world business requirements.
            </p>

            <a className="text-link" href="#projects">
              Explore my projects <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="expertise-section" id="expertise">
        <div className="section-shell content-section">
          <div className="section-heading">
            <span className="eyebrow">02 / TECHNICAL SKILLS</span>

            <h2>
              My development <span>toolkit.</span>
            </h2>

            <p className="section-intro">
              Technologies, tools and development practices I use
              to build scalable and maintainable applications.
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="expertise-item"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="expertise-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <span className="item-number">
                    0{index + 1} / 04
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="skill-list">
                    {item.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="content-section section-shell" id="experience">
        <div className="section-heading">
          <span className="eyebrow">03 / PROFESSIONAL JOURNEY</span>

          <h2>
            Experience shaped
            <br />
            <span>by real-world development.</span>
          </h2>

          <p className="section-intro">
            Building cross-platform applications and contributing
            to real-world software products.
          </p>
        </div>

        <motion.div
          className="experience-row"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="experience-date">
            MAY 2024 — PRESENT
          </div>

          <div className="experience-main">
            <span className="experience-company">
              WILLWING TECH SERVICES PVT. LTD.
            </span>

            <h3>Flutter Developer</h3>

            <p>
              Developing and maintaining cross-platform applications
              for Android, Web and Windows, including enterprise
              solutions and consumer-facing products.
            </p>

            <p>
              Working with Flutter architecture, responsive UI
              development, REST API integration, database operations,
              third-party services and application performance
              optimization.
            </p>

            <div className="experience-tags">
              <span>Flutter</span>
              <span>Dart</span>
              <span>Provider</span>
              <span>Riverpod</span>
              <span>MVVM</span>
              <span>REST APIs</span>
              <span>SQLite</span>
              <span>Supabase</span>
              <span>Firebase</span>
              <span>Git & GitHub</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="projects-section" id="projects">
        <div className="section-shell content-section">
          <div className="section-heading">
            <span className="eyebrow">04 / FEATURED PROJECTS</span>

            <h2>
              Selected work.
              <br />
              <span>Built with purpose.</span>
            </h2>

            <p className="section-intro">
              Real-world applications I've contributed to,
              combining Flutter development, API integration
              and practical problem-solving.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <motion.article
                className="project-row"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="project-identity">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <div className="project-symbol">
                    {project.symbol}
                  </div>
                </div>

                <div className="project-content">
                  <span className="eyebrow">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <span className="project-period">
                    {project.period}
                  </span>

                  <p>{project.description}</p>

                  <p className="contribution">
                    <strong>My Contribution:</strong>{" "}
                    {project.contribution}
                  </p>

                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-action">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkText}
                      <ArrowUpRight size={18} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                    >
                      PROJECT DETAILS
                      <ArrowUpRight size={18} />
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Case Study Popup */}
      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="project-modal-close"
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={22} />
            </button>

            <span className="eyebrow">
              PROJECT CASE STUDY / {selectedProject.number}
            </span>

            <h2 id="project-modal-title">
              {selectedProject.name}
            </h2>

            <span className="project-modal-period">
              {selectedProject.period}
            </span>

            <div className="project-modal-divider" />

            <h3>01 / Application Workflow</h3>

            {selectedProject.name === "The PINN" ? (
              <>
                <p>
                  Users explore news categories, discover trending
                  headlines, read detailed articles and submit news
                  content for editorial review.
                </p>

                <div className="case-study-flow">
                  <span>News Categories</span>
                  <ArrowUpRight size={15} />
                  <span>Articles</span>
                  <ArrowUpRight size={15} />
                  <span>News Submission</span>
                  <ArrowUpRight size={15} />
                  <span>Editorial Review</span>
                </div>
              </>
            ) : (
              <>
                <p>
                  Employees use the application to access attendance
                  records, manage leave requests, view payslips and
                  maintain their profile information.
                </p>

                <div className="case-study-flow">
                  <span>Employee Access</span>
                  <ArrowUpRight size={15} />
                  <span>Attendance</span>
                  <ArrowUpRight size={15} />
                  <span>Leave Management</span>
                  <ArrowUpRight size={15} />
                  <span>Payslips</span>
                </div>
              </>
            )}

            <h3>02 / Technical Implementation</h3>

            <div className="case-study-tech-grid">
              {selectedProject.stack.map((tech) => (
                <div className="case-study-tech" key={tech}>
                  <Code2 size={15} />
                  {tech}
                </div>
              ))}
            </div>

            <h3>03 / Key Development Areas</h3>

            {selectedProject.name === "The PINN" ? (
              <ul className="case-study-list">
                <li>News listing and category interfaces</li>
                <li>Trending news and article detail screens</li>
                <li>User-submitted news functionality</li>
                <li>User profile and Google Maps integration</li>
                <li>REST API integration and state management</li>
              </ul>
            ) : (
              <ul className="case-study-list">
                <li>Employee attendance calendar</li>
                <li>Leave request and approval functionality</li>
                <li>Payslip generation and PDF viewing</li>
                <li>Employee profile management</li>
                <li>SQLite storage and Supabase integration</li>
              </ul>
            )}

            <h3>04 / Development Focus</h3>

            <p>
              {selectedProject.name === "The PINN"
                ? "Application architecture, API data handling, reusable interfaces, navigation and third-party service integration."
                : "Data persistence, attendance and leave workflows, state management, local database operations and cloud integration."}
            </p>

            <button
              className="project-modal-done"
              type="button"
              onClick={() => setSelectedProject(null)}
            >
              Close Case Study <X size={16} />
            </button>
          </motion.div>
        </div>
      )}

      {/* Contact */}
      <section className="contact-section section-shell" id="contact">
        <span className="eyebrow">05 / GET IN TOUCH</span>

        <h2>
          Let's work
          <br />
          <span>on something great.</span>
        </h2>

        <p>
          Looking for a Flutter Developer for your next project
          or team? I'd love to connect and discuss opportunities,
          collaborations and interesting ideas.
        </p>

        <a
          className="contact-email"
          href="mailto:vasutatapudi0@gmail.com"
        >
          <Mail size={19} />
          vasutatapudi0@gmail.com
          <ArrowUpRight size={18} />
        </a>

        <div className="contact-meta">
          <span>
            <MapPin size={15} />
            Visakhapatnam, India
          </span>

          <a href="tel:+917330661306">
            +91 7330661306
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/vasu-tatapudi-94498b2a4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="Visit LinkedIn profile"
          >
            <FaLinkedin size={19} />
          </a>

          <a
            href="https://github.com/VasuFlutter"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="Visit GitHub profile"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="mailto:vasutatapudi0@gmail.com"
            aria-label="Email"
            title="Send an email"
          >
            <Mail size={19} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer section-shell">
        <a className="brand" href="#home">
          VT
        </a>

        <span>
          © {new Date().getFullYear()} Vasu Tatapudi. All rights reserved.
        </span>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;
