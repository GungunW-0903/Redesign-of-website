import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

export const revalidate = 3600;

const portalCards = [
  {
    id: "admissions",
    tag: "Admissions",
    title: "Official Admissions Gateway",
    body: "Review programme options, eligibility tracks, notices, and admission workflows from the official NIT Patna admissions service.",
    points: [
      "B.Tech, M.Tech, and PhD admission pathways",
      "Admission notifications, schedule updates, and deadlines",
      "Official programme, eligibility, and application details",
    ],
    href: "https://www.nitp.ac.in/Academic/Admission",
    cta: "Continue To Admissions",
  },
  {
    id: "admin",
    tag: "Admin Portal",
    title: "MIS and Administrative Services",
    body: "Proceed to the official MIS portal for authenticated academic and administrative workflows with a consistent visual transition from the landing page.",
    points: [
      "Administrative and academic account access",
      "Student and institute process touchpoints",
      "Secure official portal handoff",
    ],
    href: "https://mis.nitp.ac.in/",
    cta: "Continue To Admin Portal",
  },
];

export default function AdmissionsAdminPortalPage() {
  return (
    <div className={`siteShell ${styles.pageShell}`}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav variant="dark" />

      <main id="main-content" className={`container ${styles.main}`}>
        <Reveal as="header" className={styles.hero} delay={60}>
          <p className={styles.eyebrow}>National Institute of Technology Patna</p>
          <h1>Admissions and Administrative Access</h1>
          <p className={styles.heroSub}>Portal Gateway &mdash; Official Institutional Services</p>
          <p className={styles.lead}>
            Select the portal destination you require. Both services are accessed through
            official institute infrastructure. This page ensures a consistent, professional
            transition from the institute homepage to authenticated service endpoints.
          </p>
        </Reveal>

        <Reveal as="section" className={styles.portalGrid} delay={90}>
          {portalCards.map((portal) => (
            <article key={portal.id} id={portal.id} className={styles.portalCard}>
              <p className={styles.cardTag}>{portal.tag}</p>
              <h2>{portal.title}</h2>
              <p>{portal.body}</p>

              <ul className={styles.pointList}>
                {portal.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <a href={portal.href} target="_blank" rel="noreferrer" className={styles.cardLink}>
                {portal.cta}
              </a>
            </article>
          ))}
        </Reveal>

        <Reveal as="section" className={styles.helpBar} delay={120}>
          <p>Want to review key institute highlights before proceeding?</p>
          <Link href="/" className={styles.backLink}>
            Return to Landing Page
          </Link>
        </Reveal>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
