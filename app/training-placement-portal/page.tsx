import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

export const revalidate = 3600;

const tnpPillars = [
  {
    label: "On-Campus Recruitment",
    title: "Direct Hiring by Industry Leaders",
    body: "Reputed organisations conduct structured placement drives on campus — spanning group discussions, technical assessments, and HR rounds — for full-time roles and pre-placement offers across disciplines.",
  },
  {
    label: "Pre-Placement Training",
    title: "Industry-Grade Skill Development",
    body: "Comprehensive preparation through aptitude boot camps, domain-specific workshops, mock interview simulations, and communication coaching — all delivered before the placement season begins.",
  },
  {
    label: "Corporate Interface",
    title: "Partnerships, MoUs, and Mentorship",
    body: "Active engagement with partner companies through signed MoUs, expert guest lectures, live industry problem statements, and mentorship programmes that connect classroom learning to real-world practice.",
  },
];

const portalCards = [
  {
    tag: "For Students",
    title: "Training and Placement Portal",
    body: "Access your complete placement dashboard — recruiter schedules, offer documentation, internship listings, pre-placement training resources, and real-time updates from the T&P Cell.",
    href: "https://tnp.nitp.ac.in/",
    cta: "Enter the T&P Portal",
  },
  {
    tag: "For Recruiters",
    title: "Hire From NIT Patna",
    body: "Explore recruiter onboarding guides, campus visit protocols, coordinator contacts, and the full profile of the NIT Patna talent pool — engineers, technologists, and management graduates ready for industry.",
    href: "https://www.nitp.ac.in/",
    cta: "Recruiter Information",
  },
];

export default function TrainingPlacementPortalPage() {
  return (
    <div className={`siteShell ${styles.pageShell}`}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav variant="dark" />

      <main id="main-content" className={`container ${styles.main}`}>
        <Reveal as="header" className={styles.hero} delay={60}>
          <p className={styles.eyebrow}>Career Development — NIT Patna</p>
          <h1>Placement Ecosystem. Industry-Ready Talent. Real Outcomes.</h1>
          <p className={styles.lead}>
            The Training and Placement Cell at NIT Patna operates as a full-stack career enabler
            — from structured pre-placement preparation to final offer documentation. This gateway
            connects students, recruiters, and the institute&apos;s professional development
            infrastructure in one authoritative entry point.
          </p>
        </Reveal>

        <Reveal as="section" className={styles.pillarGrid} delay={80}>
          {tnpPillars.map((pillar) => (
            <article key={pillar.label} className={styles.pillarCard}>
              <p className={styles.pillarTag}>{pillar.label}</p>
              <h2>{pillar.title}</h2>
              <p>{pillar.body}</p>
            </article>
          ))}
        </Reveal>

        <Reveal as="section" className={styles.cardGrid} delay={110}>
          {portalCards.map((item) => (
            <article key={item.tag} className={styles.card}>
              <p className={styles.cardTag}>{item.tag}</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
              <a href={item.href} target="_blank" rel="noreferrer" className={styles.cardLink}>
                {item.cta}
              </a>
            </article>
          ))}
        </Reveal>

        <Reveal as="section" className={styles.helpBar} delay={140}>
          <p>Explore academics, research, and faculty profiles first?</p>
          <Link href="/" className={styles.backLink}>
            Return to Homepage
          </Link>
        </Reveal>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
