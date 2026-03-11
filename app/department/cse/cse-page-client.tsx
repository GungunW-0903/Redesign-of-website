"use client";

import Link from "next/link";
import { useState } from "react";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { ViewModeToggle, type ViewMode } from "@/components/ViewModeToggle";
import styles from "./page.module.css";

const sectionLinks = [
  { id: "iit-edge", label: "IIT-Style Edge" },
  { id: "overview", label: "Overview" },
  { id: "highlights", label: "Highlights" },
  { id: "programs", label: "Programs" },
  { id: "labs", label: "Labs" },
  { id: "research-thrusts", label: "Research Thrusts" },
  { id: "curriculum", label: "Curriculum Path" },
  { id: "student-services", label: "Student Services" },
  { id: "outcomes", label: "Outcomes" },
];

const heroBadges = [
  "Research-mentored cohorts",
  "Industry problem statements",
  "Innovation and startup support",
];

const cseEdgeSignals = [
  {
    tag: "Academic Rigor",
    title: "Studio-style learning before specialization",
    note: "Course design prioritizes concept depth, lab intensity, and continuous coding practice from early semesters.",
  },
  {
    tag: "Research Orientation",
    title: "Faculty-guided pathways into publications",
    note: "Mentored project groups help students transition from classroom understanding to research-grade outputs.",
  },
  {
    tag: "Industry Alignment",
    title: "Capstone and internship-ready engineering",
    note: "Each stage of the curriculum is mapped to product development, systems thinking, and placement outcomes.",
  },
];

const iitInspiredTracks = [
  {
    phase: "Year 1 and Year 2",
    focus: "Mathematical foundations, programming discipline, and systems fundamentals.",
  },
  {
    phase: "Year 3",
    focus: "Advanced coursework with domain labs in AI, cloud, data, and cyber security.",
  },
  {
    phase: "Year 4",
    focus: "Capstone execution, internships, research papers, and placement acceleration.",
  },
];

const departmentStats = [
  {
    value: "1886 Legacy",
    label: "Institute Heritage",
    detail: "Part of one of India's oldest technical education lineages with a modern CSE ecosystem.",
  },
  {
    value: "UG + PG + PhD",
    label: "Academic Pathways",
    detail: "Integrated progression from foundational computing to advanced doctoral research.",
  },
  {
    value: "Project-Driven",
    label: "Practice Focus",
    detail: "Laboratory, capstone, and mentorship models designed around applied engineering.",
  },
  {
    value: "Research Active",
    label: "Scholarly Culture",
    detail: "Faculty-supervised projects and publications in AI, systems, security, and data science.",
  },
];

const programs = [
  {
    name: "B.Tech in Computer Science and Engineering",
    details: "Foundational to advanced computing with core labs, electives, and capstone projects.",
    highlights: ["4 years", "Industry projects", "Placement mentoring"],
  },
  {
    name: "M.Tech in Computer Science and Engineering",
    details:
      "Specialized coursework and research-intensive dissertation in modern computational domains.",
    highlights: ["2 years", "Research seminars", "Publication support"],
  },
  {
    name: "Ph.D. in CSE",
    details:
      "Doctoral track focused on fundamental and applied research in AI, systems, networking, and security.",
    highlights: ["Flexible coursework", "Research grants", "Conference travel support"],
  },
];

const labs = [
  {
    title: "AI and Data Intelligence Lab",
    note: "Machine learning, vision systems, and large-scale data analytics projects.",
  },
  {
    title: "Systems and Cloud Research Lab",
    note: "Distributed systems, scheduling, edge computing, and high-performance workloads.",
  },
  {
    title: "Cyber Security and Networks Lab",
    note: "Applied cryptography, secure systems, and network resilience experimentation.",
  },
  {
    title: "Software Engineering Studio",
    note: "Collaborative product engineering, testing automation, and modern development workflows.",
  },
];

const researchThrusts = [
  {
    title: "Artificial Intelligence and Responsible ML",
    focus: "Learning systems, explainable AI, and applied intelligence for societal and industrial use-cases.",
    keywords: ["Machine Learning", "Computer Vision", "Responsible AI"],
  },
  {
    title: "Secure and Dependable Systems",
    focus: "Cybersecurity, privacy-aware systems, and reliability engineering for modern digital infrastructure.",
    keywords: ["Cyber Security", "Cryptography", "Trustworthy Systems"],
  },
  {
    title: "Cloud, Edge, and Data Platforms",
    focus: "Distributed systems, cloud orchestration, and analytics platforms for large-scale computing.",
    keywords: ["Cloud", "Distributed Systems", "Big Data"],
  },
];

const curriculumFlow = [
  {
    stage: "Year 1",
    focus: "Computational thinking, programming fundamentals, mathematics, and engineering science.",
  },
  {
    stage: "Year 2",
    focus: "Data structures, algorithm design, digital systems, and operating systems fundamentals.",
  },
  {
    stage: "Year 3",
    focus: "Core specializations: databases, networking, AI foundations, software engineering.",
  },
  {
    stage: "Year 4",
    focus: "Elective depth, major project, internship integration, and pre-placement acceleration.",
  },
];

const studentServices = [
  {
    title: "Academic Advising",
    description:
      "Semester-wise support for course choices, research direction, and progression milestones.",
  },
  {
    title: "Career and Placement Enablement",
    description:
      "Structured coding practice tracks, mock interviews, and company-specific preparation modules.",
  },
  {
    title: "Innovation and Research Mentorship",
    description:
      "Faculty-guided research groups and support for patents, publications, and prototypes.",
  },
];

const outcomeTracks = [
  {
    title: "Industry Readiness",
    description:
      "Placement-aligned skill tracks, coding interview preparation, and mock assessment cycles.",
  },
  {
    title: "Higher Studies and Research",
    description:
      "Publication mentoring, proposal development, and guidance for master's and doctoral admissions.",
  },
  {
    title: "Innovation and Entrepreneurship",
    description:
      "Project incubation support, interdisciplinary product development, and startup orientation pathways.",
  },
];

export function CsePageClient() {
  const [mode, setMode] = useState<ViewMode>("dark");

  return (
    <div className="siteShell">
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav variant={mode === "dark" ? "dark" : "light"} />

      <main
        id="main-content"
        className={`container ${styles.main} ${styles.pageFrame}`}
        data-mode={mode}
      >
        <Reveal as="header" className={styles.hero} delay={60}>
          <div className={styles.heroGrid}>
            <div>
              <p>Department Experience Redesign</p>
              <h1>Computer Science and Engineering at NIT Patna</h1>
              <p className={styles.heroText}>
                A structured digital profile for prospective students, enrolled learners,
                researchers, and recruiters with clear pathways into programs, labs,
                curriculum, and outcomes.
              </p>

              <div className={styles.heroActions}>
                <Link href="/admissions-admin-portal#admissions">
                  Admissions Portal
                </Link>
                <Link href="/faculty">Faculty Explorer</Link>
              </div>

              <div className={styles.heroBadges}>
                {heroBadges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            </div>

            <aside className={styles.heroPanel} aria-label="Department snapshot">
              <p className={styles.heroPanelLabel}>Department Snapshot</p>
              <ul>
                <li>
                  <span>Program Structure</span>
                  <strong>B.Tech, M.Tech, Ph.D.</strong>
                </li>
                <li>
                  <span>Focus Areas</span>
                  <strong>AI, Systems, Security, Data</strong>
                </li>
                <li>
                  <span>Learning Model</span>
                  <strong>Theory + Labs + Projects</strong>
                </li>
              </ul>
            </aside>
          </div>

          <div className={styles.toggleRow}>
            <ViewModeToggle label="CSE Page Mode" mode={mode} onChange={setMode} />
          </div>
        </Reveal>

        <Reveal as="nav" className={styles.jumpNav} aria-label="Department section navigation" delay={90}>
          {sectionLinks.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </Reveal>

        <Reveal as="section" id="iit-edge" className={`${styles.section} ${styles.edgeSection}`} delay={105}>
          <p className={styles.sectionKicker}>IIT-Inspired Department Positioning</p>
          <h2>Engineered for rigorous academics, visible research, and high-impact outcomes.</h2>
          <div className={styles.edgeGrid}>
            {cseEdgeSignals.map((signal) => (
              <article key={signal.title} className={styles.edgeCard}>
                <p className={styles.edgeTag}>{signal.tag}</p>
                <h3>{signal.title}</h3>
                <p>{signal.note}</p>
              </article>
            ))}
          </div>

          <div className={styles.trackGrid}>
            {iitInspiredTracks.map((track) => (
              <article key={track.phase} className={styles.trackCard}>
                <p className={styles.trackPhase}>{track.phase}</p>
                <p>{track.focus}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="overview" className={styles.section} delay={110}>
          <h2>Department Overview</h2>
          <p>
            The CSE department integrates theory, research, and applied engineering. Students
            get exposure to contemporary computational methods while building strong foundations
            in algorithms, systems, and software design.
          </p>
        </Reveal>

        <Reveal as="section" id="highlights" className={styles.section} delay={130}>
          <h2>Department Highlights</h2>
          <div className={styles.highlightsGrid}>
            {departmentStats.map((item) => (
              <article key={item.label} className={styles.highlightCard}>
                <h3>{item.value}</h3>
                <h4>{item.label}</h4>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="programs" className={styles.section} delay={150}>
          <h2>Academic Programs</h2>
          <div className={styles.programGrid}>
            {programs.map((program) => (
              <article key={program.name} className={styles.programCard}>
                <h3>{program.name}</h3>
                <p>{program.details}</p>
                <ul>
                  {program.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="labs" className={styles.section} delay={170}>
          <h2>Research and Development Labs</h2>
          <div className={styles.labGrid}>
            {labs.map((lab) => (
              <article key={lab.title} className={styles.labCard}>
                <h3>{lab.title}</h3>
                <p>{lab.note}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="research-thrusts" className={styles.section} delay={190}>
          <h2>Research Thrust Areas</h2>
          <div className={styles.thrustGrid}>
            {researchThrusts.map((thrust) => (
              <article key={thrust.title} className={styles.thrustCard}>
                <h3>{thrust.title}</h3>
                <p>{thrust.focus}</p>
                <ul>
                  {thrust.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="curriculum" className={styles.section} delay={210}>
          <h2>Curriculum and Outcome Navigation</h2>
          <ol className={styles.timeline}>
            {curriculumFlow.map((entry) => (
              <li key={entry.stage}>
                <h3>{entry.stage}</h3>
                <p>{entry.focus}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal as="section" id="student-services" className={styles.section} delay={230}>
          <h2>Student Services and Academic Support</h2>
          <div className={styles.serviceGrid}>
            {studentServices.map((service) => (
              <article key={service.title} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="outcomes" className={styles.section} delay={250}>
          <h2>Career and Research Outcomes</h2>
          <div className={styles.serviceGrid}>
            {outcomeTracks.map((track) => (
              <article key={track.title} className={styles.serviceCard}>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </main>

      <SiteFooter variant={mode === "dark" ? "dark" : "light"} />
    </div>
  );
}