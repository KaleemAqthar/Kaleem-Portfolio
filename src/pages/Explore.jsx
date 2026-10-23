import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  ExternalLink,
  Code2,
  Database,
  Monitor,
  Server,
  Award,
  Sparkles,
  Layers,
  GraduationCap,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

/* =========================================================
   TIMELINE A DATA — CODEGNAN IT SOLUTIONS
   Chronological order by certificate issue date:
   - Python Programming: 10 July 2026
   - SQL & Database Management: 10 July 2026
   - Frontend Development: 10 July 2026
   - Flask & Backend Development: 7 September 2026
========================================================= */

const codegnanMilestones = [
  {
    id: "codegnan-python",
    number: "01",
    title: "Python Programming",
    organization: "Codegnan IT Solutions",
    roleSubtitle: "Full-Stack Trainee Milestone",
    date: "10 July 2026",
    duration: "Full-Time Curriculum",
    coverage:
      "Fundamentals through advanced Python concepts, object-oriented programming, modular problem-solving, and core Data Structures and Algorithms (DSA).",
    skills: ["Python 3", "OOP", "DSA", "Problem Solving", "File I/O"],
    icon: Code2,
    accentBorder: "border-sky-500/30",
    accentBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    verifyUrl: "/Python_Certificate.pdf",
    isPdf: true,
  },
  {
    id: "codegnan-sql",
    number: "02",
    title: "SQL & Database Management",
    organization: "Codegnan IT Solutions",
    roleSubtitle: "Relational Database Milestone",
    date: "10 July 2026",
    duration: "Full-Time Curriculum",
    coverage:
      "Comprehensive relational database design, complex SQL queries, JOINs, indexing, schema design, constraints, and relational database operations.",
    skills: ["MySQL", "Relational Schema", "Complex Joins", "Data Integrity", "CRUD"],
    icon: Database,
    accentBorder: "border-emerald-500/30",
    accentBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    verifyUrl: "/sql_certificate.pdf",
    isPdf: true,
  },
  {
    id: "codegnan-frontend",
    number: "03",
    title: "Frontend Development",
    organization: "Codegnan IT Solutions",
    roleSubtitle: "Client-Side Engineering Milestone",
    date: "10 July 2026",
    duration: "Full-Time Curriculum",
    coverage:
      "Modern client-side engineering covering HTML, CSS, Bootstrap, modern JavaScript (ES6+), React.js component architectures, state management, and Next.js.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Bootstrap"],
    icon: Monitor,
    accentBorder: "border-cyan-500/30",
    accentBg: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    verifyUrl: "/frontend_development.pdf",
    isPdf: true,
  },
  {
    id: "codegnan-flask",
    number: "04",
    title: "Flask & Backend Development",
    organization: "Codegnan IT Solutions",
    roleSubtitle: "Server-Side & API Milestone",
    date: "7 September 2026",
    duration: "Full-Time Curriculum",
    coverage:
      "Python backend development with Flask, building robust RESTful APIs, request handling, user authentication, session management, and full database integration.",
    skills: ["Python", "Flask", "REST APIs", "Authentication", "DB Integration"],
    icon: Server,
    accentBorder: "border-purple-500/30",
    accentBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    verifyUrl: "/Flask_Certificate.pdf",
    isPdf: true,
  },
];

/* =========================================================
   TIMELINE B DATA — SELF-PACED LEARNING & CERTIFICATIONS
   Chronological order:
   - Programming with JavaScript (Meta · Coursera): 6 October 2025 (47 hours)
   - React Basics (Meta · Coursera): 12 October 2025 (29 hours)
   - Advanced React (Meta · Coursera): 23 October 2025 (26 hours)
   - Python Basics (HackerRank): Completion date not specified
========================================================= */

const selfPacedCertifications = [
  {
    id: "meta-js",
    number: "01",
    title: "Programming with JavaScript",
    platform: "Meta · Coursera",
    credentialType: "Professional Certificate Course",
    date: "6 October 2025",
    duration: "Approx. 47 hours",
    coverage:
      "Core JavaScript syntax, data types, loops, functional programming, object-oriented concepts, unit testing with Jest, and interactive DOM manipulation.",
    skills: ["JavaScript (ES6+)", "Unit Testing (Jest)", "DOM API", "OOP", "Functional JS"],
    icon: Code2,
    accentBorder: "border-amber-500/30",
    accentBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/61VWW38546U1",
    isPdf: false,
  },
  {
    id: "meta-react-basics",
    number: "02",
    title: "React Basics",
    platform: "Meta · Coursera",
    credentialType: "Professional Certificate Course",
    date: "12 October 2025",
    duration: "Approx. 29 hours",
    coverage:
      "Fundamental principles of React component architecture, JSX, props, state management, event handling, component hierarchies, and conditional UI rendering.",
    skills: ["React.js", "JSX", "Props & State", "Component Hierarchy", "Event Handling"],
    icon: Layers,
    accentBorder: "border-sky-500/30",
    accentBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/R3BPCUBJGTN7",
    isPdf: false,
  },
  {
    id: "meta-react-advanced",
    number: "03",
    title: "Advanced React",
    platform: "Meta · Coursera",
    credentialType: "Professional Certificate Course",
    date: "23 October 2025",
    duration: "Approx. 26 hours",
    coverage:
      "Advanced React design patterns, custom hooks, React Context API, component composition, integration testing, render optimization, and scalable client architecture.",
    skills: ["Advanced React", "Custom Hooks", "Context API", "Component Composition", "Optimization"],
    icon: Sparkles,
    accentBorder: "border-indigo-500/30",
    accentBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/YR0M45H9O8QO",
    isPdf: false,
  },
  {
    id: "hackerrank-python",
    number: "04",
    title: "Python Basics",
    platform: "HackerRank",
    credentialType: "Skill Verification Assessment",
    date: "Completion date not specified",
    duration: null,
    coverage:
      "Foundational Python programming syntax, control flow statements, data types, collections, list comprehensions, and algorithmic problem-solving on HackerRank.",
    skills: ["Python", "Algorithm Solving", "Control Flow", "Data Structures"],
    icon: Award,
    accentBorder: "border-emerald-500/30",
    accentBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    verifyUrl: "https://www.hackerrank.com/certificates/iframe/dd336d1f0f72",
    isPdf: false,
  },
];

/* =========================================================
   TIMELINE ITEM COMPONENT
   Alternating Left/Right on Desktop, Single-Column on Mobile
========================================================= */

function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0;
  const Icon = item.icon;

  return (
    <div className={`explore-timeline-item ${isLeft ? "is-left" : "is-right"}`}>
      {/* Central / Left Node */}
      <div className="explore-timeline-node">
        <span className="explore-node-number">{item.number}</span>
      </div>

      {/* Card Wrapper with Connector Arm */}
      <div className="explore-timeline-card-wrapper">
        <div className="explore-timeline-connector" aria-hidden="true" />
        <TimelineCard item={item} Icon={Icon} />
      </div>
    </div>
  );
}

/* =========================================================
   TIMELINE CARD COMPONENT
   All metadata, tags, and verification actions inside the card
========================================================= */

function TimelineCard({ item, Icon }) {
  return (
    <article className="explore-card">
      {/* Top row: Category tag & Verified badge */}
      <div className="explore-card-header">
        <div className="explore-card-category">
          <div
            className={`explore-card-category-icon ${item.accentBorder} ${item.accentBg}`}
          >
            <Icon size={16} />
          </div>
          <span className="explore-card-category-text">
            {item.roleSubtitle || item.credentialType}
          </span>
        </div>

        <span className="explore-card-verified-badge">
          <CheckCircle2 size={13} />
          <span>Verified</span>
        </span>
      </div>

      {/* Title & Organization Heading with Clean Spacing */}
      <div className="explore-card-title-group">
        <h3 className="explore-card-title">
          {item.title}
        </h3>
        <p className="explore-card-org">
          {item.organization || item.platform}
        </p>
      </div>

      {/* Meta chips: Date & Duration */}
      <div className="explore-card-meta">
        <span className="explore-card-meta-chip">
          <CalendarDays size={13} className="text-sky-500" />
          <span>{item.date}</span>
        </span>

        {item.duration && (
          <span className="explore-card-meta-chip">
            <Clock size={13} className="text-amber-500" />
            <span>{item.duration}</span>
          </span>
        )}
      </div>

      {/* Description / Coverage */}
      <p className="explore-card-desc">
        {item.coverage}
      </p>

      {/* Skills / Tech Stack tags */}
      {item.skills && (
        <div className="explore-card-skills">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="explore-card-skill-tag"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Card Action Footer */}
      <div className="explore-card-footer">
        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium truncate">
          {item.isPdf ? "Official PDF Document" : "Direct Verification"}
        </span>

        <a
          href={item.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="timeline-verify-btn"
          aria-label={`Verify certificate for ${item.title}`}
        >
          <span>Verify Certificate</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </article>
  );
}

/* =========================================================
   EXPLORE PAGE MAIN COMPONENT
========================================================= */

export default function Explore() {
  // Always scroll to top upon landing on Explore page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="explore-page-wrapper">

      {/* ===================================================
          1. TOP NAVIGATION BAR
      =================================================== */}
      <div className="explore-top-bar">
        <Link
          to="/"
          className="explore-back-btn"
          aria-label="Back to Portfolio Homepage"
        >
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </Link>

        <span className="explore-top-badge">
          <GraduationCap size={16} />
          <span>Verified Learning Journey</span>
        </span>
      </div>

      {/* ===================================================
          2. HERO SECTION
      =================================================== */}
      <header className="explore-hero">
        <div className="section-divider mb-6">
          <div className="section-divider-line" />
          <span className="section-divider-label">
            LEARNING PATHWAYS &amp; CREDENTIALS
          </span>
          <div className="section-divider-line" />
        </div>

        <h1>
          EXPLORE MY WORK
        </h1>

        <p className="explore-hero-subtitle">
          From structured technical training to self-paced learning, explore
          my journey through development, programming, and modern web
          technologies.
        </p>

        {/* 3 Summary Cards */}
        <div className="explore-summary-grid">
          {/* Card 1 */}
          <div className="explore-summary-card">
            <div>
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                <BookOpen size={20} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Training Track
              </p>
              <h3 className="mt-1 text-base font-bold text-neutral-900 dark:text-white">
                Codegnan IT Solutions
              </h3>
            </div>
            <p className="mt-3 text-xs font-semibold text-sky-600 dark:text-sky-400">
              4 Full-Stack Milestones
            </p>
          </div>

          {/* Card 2 */}
          <div className="explore-summary-card">
            <div>
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                <Award size={20} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Verified Credentials
              </p>
              <h3 className="mt-1 text-base font-bold text-neutral-900 dark:text-white">
                Meta &amp; HackerRank
              </h3>
            </div>
            <p className="mt-3 text-xs font-semibold text-purple-600 dark:text-purple-400">
              4 Industry Certifications
            </p>
          </div>

          {/* Card 3 */}
          <div className="explore-summary-card">
            <div>
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <ShieldCheck size={20} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Verification
              </p>
              <h3 className="mt-1 text-base font-bold text-neutral-900 dark:text-white">
                100% Authentic
              </h3>
            </div>
            <p className="mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Direct Proof &amp; PDF Links
            </p>
          </div>
        </div>
      </header>

      {/* ===================================================
          3. TIMELINE A — CODEGNAN IT SOLUTIONS
      =================================================== */}
      <section className="explore-timeline-section">
        {/* Section Header */}
        <div className="explore-section-header">
          <div className="explore-section-badge sky">
            <BookOpen size={14} />
            <span>Structured Technical Training</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            CODEGNAN IT SOLUTIONS
          </h2>

          <p className="mt-2 text-sm sm:text-base font-medium text-neutral-600 dark:text-neutral-400">
            Python Full Stack Development Training · April 2026 – August 2026
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="explore-timeline-container">
          <div className="explore-timeline-spine" aria-hidden="true" />

          {codegnanMilestones.map((milestone, index) => (
            <TimelineItem
              key={milestone.id}
              item={milestone}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ===================================================
          4. TIMELINE B — SELF-PACED LEARNING & CERTIFICATIONS
      =================================================== */}
      <section className="explore-timeline-section">
        {/* Section Header */}
        <div className="explore-section-header">
          <div className="explore-section-badge purple">
            <Award size={14} />
            <span>Online Platforms &amp; Credentials</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            SELF-PACED LEARNING &amp; CERTIFICATIONS
          </h2>

          <p className="mt-2 text-sm sm:text-base font-medium text-neutral-600 dark:text-neutral-400">
            Independent learning and verified credentials from online learning platforms.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="explore-timeline-container">
          <div className="explore-timeline-spine" aria-hidden="true" />

          {selfPacedCertifications.map((cert, index) => (
            <TimelineItem
              key={cert.id}
              item={cert}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ===================================================
          5. BOTTOM CALL-TO-ACTION SECTION
      =================================================== */}
      <div className="explore-bottom-cta">
        <h3>
          Interested in collaborating or discussing an opportunity?
        </h3>
        <p>
          Explore my hands-on projects, view code repositories on GitHub, or get in touch directly.
        </p>

        <div className="explore-bottom-cta-actions">
          <Link
            to="/"
            className="explore-primary-btn"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>

          <Link
            to="/#projects"
            onClick={() => {
              setTimeout(() => {
                const elem = document.getElementById("projects");
                if (elem) elem.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="explore-secondary-btn"
          >
            <span>View Projects</span>
            <ArrowRight size={15} />
          </Link>

          <Link
            to="/contact-me"
            className="explore-secondary-btn"
          >
            Contact Me
          </Link>
        </div>
      </div>

    </div>
  );
}
