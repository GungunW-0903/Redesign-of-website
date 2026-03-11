"use client";

import Link from "next/link";
import { useState } from "react";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { ViewModeToggle, type ViewMode } from "@/components/ViewModeToggle";
import type { FacultyApiResponse } from "@/lib/faculty";
import { FacultyClient } from "./faculty-client";
import styles from "./page.module.css";

interface FacultyPageClientProps {
  facultyData: FacultyApiResponse | null;
  apiError: string;
}

const heroBadges = [
  "Live API-driven records",
  "Research and mentoring visibility",
  "Data explorer for quick decisions",
];

const academicLens = [
  {
    title: "Research Visibility",
    body: "Show publication strength, indexing profile, and scholarly continuity in a recruiter-ready format.",
  },
  {
    title: "Mentoring Depth",
    body: "Highlight supervised projects, academic leadership, and longitudinal student outcomes.",
  },
  {
    title: "Professional Credibility",
    body: "Present education, work experience, and citation-linked records in one coherent faculty narrative.",
  },
];

export function FacultyPageClient({ facultyData, apiError }: FacultyPageClientProps) {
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
              <p>Institute Academic Intelligence Layer</p>
              <h1>Faculty Profiles, Research Depth, and Scholarly Signals</h1>
              <p className={styles.subtext}>
                Faculty records are integrated from the official institute data service and arranged
                as a clean, decision-ready profile for students, collaborators, and recruiters.
              </p>

              <div className={styles.heroActions}>
                <a href="https://www.nitp.ac.in/Department" target="_blank" rel="noreferrer">
                  Institute Departments
                </a>
                <Link href="/department/cse">CSE Department Page</Link>
              </div>

              <div className={styles.heroBadges}>
                {heroBadges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            </div>

            <aside className={styles.heroMeta} aria-label="Faculty integration details">
              <p className={styles.metaLabel}>Data and Delivery</p>
              <ul>
                <li>
                  <span>Rendering</span>
                  <strong>Static + ISR</strong>
                </li>
                <li>
                  <span>Revalidation Window</span>
                  <strong>30 Minutes</strong>
                </li>
                <li>
                  <span>Integrated Content</span>
                  <strong>Publications, Projects, Education</strong>
                </li>
              </ul>
            </aside>
          </div>

          <div className={styles.toggleRow}>
            <ViewModeToggle label="Faculty Page Mode" mode={mode} onChange={setMode} />
          </div>
        </Reveal>

        <Reveal as="section" className={styles.lensGrid} aria-label="Faculty experience highlights" delay={90}>
          {academicLens.map((item) => (
            <article key={item.title} className={styles.lensCard}>
              <p className={styles.lensBadge}>Faculty Lens</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </Reveal>

        {apiError ? (
          <Reveal as="section" className={styles.errorCard} aria-live="polite" role="status" delay={100}>
            <h2>Unable to load faculty data right now</h2>
            <p>{apiError}</p>
          </Reveal>
        ) : (
          facultyData && <FacultyClient data={facultyData} />
        )}
      </main>

      <SiteFooter variant={mode === "dark" ? "dark" : "light"} />
    </div>
  );
}