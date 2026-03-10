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

export function FacultyPageClient({ facultyData, apiError }: FacultyPageClientProps) {
  const [mode, setMode] = useState<ViewMode>("light");

  return (
    <div className="siteShell">
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav />

      <main
        id="main-content"
        className={`container ${styles.main} ${styles.pageFrame}`}
        data-mode={mode}
      >
        <Reveal as="header" className={styles.hero} delay={60}>
          <div className={styles.heroGrid}>
            <div>
              <p>Live API Powered View</p>
              <h1>Faculty Profiles and Scholarly Records</h1>
              <p className={styles.subtext}>
                Faculty records are integrated from the official institute data service.
              </p>

              <div className={styles.heroActions}>
                <a href="https://www.nitp.ac.in/Department" target="_blank" rel="noreferrer">
                  Institute Departments
                </a>
                <Link href="/department/cse">CSE Department Page</Link>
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

        {apiError ? (
          <Reveal as="section" className={styles.errorCard} aria-live="polite" role="status" delay={100}>
            <h2>Unable to load faculty data right now</h2>
            <p>{apiError}</p>
          </Reveal>
        ) : (
          facultyData && <FacultyClient data={facultyData} />
        )}
      </main>

      <SiteFooter />
    </div>
  );
}