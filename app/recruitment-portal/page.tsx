import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

export const revalidate = 3600;

const recruitmentPillars = [
  {
    label: "Academic Appointments",
    title: "Faculty and Professor of Practice",
    body: "Positions for Professor, Associate Professor, and Assistant Professor across engineering and science disciplines, in accordance with MHRD and institute norms.",
  },
  {
    label: "Non-Teaching Cadre",
    title: "Officers, Assistants, and Technical Staff",
    body: "Recruitment for administrative officers, junior assistants, library staff, and technical positions governed by institute service rules and government directives.",
  },
  {
    label: "Application Process",
    title: "Official Notifications and Submission",
    body: "All recruitment is conducted through official advertisement, prescribed application format, and submission to the institute registrar as per published schedules.",
  },
];

const recruitmentTracks = [
  {
    tag: "Faculty Positions",
    title: "Faculty Recruitment Notices",
    body: "Current and archived faculty appointment notices issued by NIT Patna, including Professor of Practice advertisements, eligibility criteria, and prescribed application procedures.",
    points: [
      "Professor, Associate Professor, and Assistant Professor openings",
      "Quality Improvement Programme and visiting faculty notices",
      "Prescribed format, eligibility norms, and application deadlines",
    ],
    href: "https://www.nitp.ac.in/Notices/JobsNITP",
    cta: "View Faculty Recruitment Notices",
  },
  {
    tag: "Non-Teaching Positions",
    title: "Staff and Officer Recruitment",
    body: "Official notifications for non-teaching cadre positions including administrative officers, junior assistants, multi-tasking staff, and technical support roles across institute departments.",
    points: [
      "Administrative officer and assistant grade positions",
      "Technical, library, and multi-tasking staff openings",
      "Application process as per institute service recruitment rules",
    ],
    href: "https://nitp.ac.in/Others/non-faculty-recruitment",
    cta: "View Staff Recruitment Notices",
  },
];

export default function RecruitmentPortalPage() {
  return (
    <div className={`siteShell ${styles.pageShell}`}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav variant="dark" />

      <main id="main-content" className={`container ${styles.main}`}>
        <Reveal as="header" className={styles.hero} delay={60}>
          <p className={styles.eyebrow}>National Institute of Technology Patna</p>
          <h1>Recruitment Notifications and Appointments</h1>
          <p className={styles.heroSub}>Official Hiring Gateway &mdash; Faculty and Non-Teaching Staff</p>
          <p className={styles.lead}>
            NIT Patna invites applications from eligible candidates for faculty and non-teaching
            positions in accordance with institute statutes and government of India directives.
            All recruitment is subject to official notification and prescribed eligibility criteria.
          </p>
        </Reveal>

        <Reveal as="section" className={styles.pillarGrid} delay={80}>
          {recruitmentPillars.map((pillar) => (
            <article key={pillar.label} className={styles.pillarCard}>
              <p className={styles.pillarTag}>{pillar.label}</p>
              <h2>{pillar.title}</h2>
              <p>{pillar.body}</p>
            </article>
          ))}
        </Reveal>

        <Reveal as="section" className={styles.cardGrid} delay={110}>
          {recruitmentTracks.map((item) => (
            <article key={item.tag} className={styles.card}>
              <p className={styles.cardTag}>{item.tag}</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
              <ul className={styles.pointList}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href={item.href} target="_blank" rel="noreferrer" className={styles.cardLink}>
                {item.cta}
              </a>
            </article>
          ))}
        </Reveal>

        <Reveal as="section" className={styles.helpBar} delay={140}>
          <p>Explore academics, faculty profiles, and research first?</p>
          <Link href="/" className={styles.backLink}>
            Return to Homepage
          </Link>
        </Reveal>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
