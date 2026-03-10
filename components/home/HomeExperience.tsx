"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import styles from "./HomeExperience.module.css";

type AudienceView = {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  highlights: string[];
  chips: string[];
  metric: string;
  ctaLabel: string;
  ctaHref: string;
  note: string;
  accent: string;
  accentSoft: string;
};

const audienceViews: AudienceView[] = [
  {
    id: "admissions",
    label: "Admissions and Applicants",
    eyebrow: "Prospective Students",
    headline: "Help applicants understand programmes, deadlines, and campus pathways quickly.",
    description:
      "Applications, programme options, academic units, and campus context should be reachable without forcing visitors to hunt through multiple menus.",
    highlights: [
      "Lead with B.Tech, M.Tech, and doctoral pathways.",
      "Promote notices, fee-related actions, and admission updates clearly.",
      "Give applicants early visibility into campus life and outcomes.",
    ],
    chips: ["Programmes", "Deadlines", "Campus", "Admission Routes"],
    metric: "Admissions-first path",
    ctaLabel: "See Academic Pathways",
    ctaHref: "/#academics",
    note: "Best for applicants comparing programmes and entry routes.",
    accent: "#d9b56f",
    accentSoft: "rgba(217, 181, 111, 0.16)",
  },
  {
    id: "students",
    label: "Current Students",
    eyebrow: "Academic Utility",
    headline: "Bring notices, academic links, and departmental access closer to daily users.",
    description:
      "Current students need quick movement between notices, departments, academic schedules, and essential institute services.",
    highlights: [
      "Prioritize academic notices and important institute announcements.",
      "Keep department entry points available from the first scroll.",
      "Support keyboard-friendly and mobile-friendly repeat navigation.",
    ],
    chips: ["Notices", "Academic Links", "Departments", "Services"],
    metric: "Student utility first",
    ctaLabel: "Go To Announcements",
    ctaHref: "/#announcements",
    note: "Best for enrolled students and repeat campus users.",
    accent: "#8fb4f1",
    accentSoft: "rgba(143, 180, 241, 0.15)",
  },
  {
    id: "research",
    label: "Research Scholars and Faculty",
    eyebrow: "Research Visibility",
    headline: "Showcase research strength through people, publications, and ongoing work.",
    description:
      "A strong institute homepage should make research impact legible through faculty expertise, sponsored work, and publication-led credibility.",
    highlights: [
      "Bring faculty expertise and publications into prominent view.",
      "Feature sponsored research and innovation themes clearly.",
      "Support collaboration discovery through structured academic pages.",
    ],
    chips: ["Faculty", "Projects", "Publications", "Labs"],
    metric: "Research-led discovery",
    ctaLabel: "Open Faculty Profiles",
    ctaHref: "/faculty",
    note: "Best for scholars, collaborators, and research-driven visitors.",
    accent: "#76cdb5",
    accentSoft: "rgba(118, 205, 181, 0.16)",
  },
  {
    id: "industry",
    label: "Recruiters and Partners",
    eyebrow: "External Engagement",
    headline: "Use outcomes, departments, and research themes to build trust with external stakeholders.",
    description:
      "Recruiters, partners, and visiting experts should be able to assess institute capability without navigating deep administrative structures.",
    highlights: [
      "Connect departments and faculty pages with collaboration intent.",
      "Signal placements, innovation, and research depth together.",
      "Reduce friction for external users looking for the right academic unit.",
    ],
    chips: ["Placements", "Innovation", "Departments", "Expertise"],
    metric: "Partnership-ready interface",
    ctaLabel: "Visit CSE Department",
    ctaHref: "/department/cse",
    note: "Best for recruiters, partners, and institutional evaluators.",
    accent: "#cf8c62",
    accentSoft: "rgba(207, 140, 98, 0.16)",
  },
];

export function HomeExperience() {
  const [activeId, setActiveId] = useState(audienceViews[0].id);
  const [isPending, startTransition] = useTransition();

  const activeView = useMemo(
    () => audienceViews.find((view) => view.id === activeId) ?? audienceViews[0],
    [activeId]
  );

  const panelStyle = {
    "--view-accent": activeView.accent,
    "--view-accent-soft": activeView.accentSoft,
  } as CSSProperties;

  return (
    <section className={styles.experience}>
      <div className={styles.copyColumn}>
        <p className={styles.kicker}>Purpose-Based Navigation</p>
        <h2>Let each visitor enter NIT Patna through the pathway that fits their intent.</h2>
        <p className={styles.intro}>
          This section adds useful interaction to the landing page. Instead of a
          one-size-fits-all homepage, visitors can switch to an admissions,
          student, research, or partnership view.
        </p>

        <div className={styles.tabs} role="tablist" aria-label="Homepage audience views">
          {audienceViews.map((view) => {
            const isActive = activeView.id === view.id;

            return (
              <button
                key={view.id}
                id={`audience-tab-${view.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`audience-panel-${view.id}`}
                className={isActive ? styles.tabActive : styles.tabButton}
                onClick={() => {
                  startTransition(() => {
                    setActiveId(view.id);
                  });
                }}
              >
                <span>{view.label}</span>
                <small>{view.eyebrow}</small>
              </button>
            );
          })}
        </div>
      </div>

      <article
        id={`audience-panel-${activeView.id}`}
        role="tabpanel"
        aria-labelledby={`audience-tab-${activeView.id}`}
        aria-busy={isPending}
        className={`${styles.panel} ${isPending ? styles.panelPending : ""}`}
        style={panelStyle}
      >
        <div className={styles.panelHeader}>
          <p>{activeView.eyebrow}</p>
          <strong>{activeView.metric}</strong>
        </div>

        <h3>{activeView.headline}</h3>
        <p className={styles.panelText}>{activeView.description}</p>

        <ul className={styles.checkList}>
          {activeView.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className={styles.chipRow} aria-label="Key content blocks">
          {activeView.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>

        <div className={styles.panelActions}>
          <Link href={activeView.ctaHref} className={styles.primaryCta}>
            {activeView.ctaLabel}
          </Link>
          <span className={styles.signalNote}>{activeView.note}</span>
        </div>
      </article>
    </section>
  );
}