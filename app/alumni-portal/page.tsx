import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

export const revalidate = 3600;

const alumniCards = [
  {
    title: "Alumni Community Portal",
    body: "Access the official alumni portal to reconnect with peers, update your profile, and stay engaged with chapter and institute activities.",
    href: "https://alumini-nitp.vercel.app/",
    cta: "Visit Alumni Portal",
  },
  {
    title: "Institute News and Notices",
    body: "Stay informed about institute announcements, achievements, events, and public notices relevant to alumni and partners.",
    href: "https://www.nitp.ac.in/",
    cta: "Visit NIT Patna Website",
  },
];

export default function AlumniPortalPage() {
  return (
    <div className={`siteShell ${styles.pageShell}`}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav variant="dark" />

      <main id="main-content" className={`container ${styles.main}`}>
        <Reveal as="header" className={styles.hero} delay={60}>
          <p className={styles.eyebrow}>Office of Alumni Relations</p>
          <h1>Strengthening lifelong engagement with the NIT Patna alumni community.</h1>
          <p className={styles.lead}>
            Use this space to access alumni services, follow institute developments, and
            participate in networking, mentorship, and community-driven initiatives.
          </p>
        </Reveal>

        <Reveal as="section" className={styles.cardGrid} delay={90}>
          {alumniCards.map((item) => (
            <article key={item.title} className={styles.card}>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
              <a href={item.href} target="_blank" rel="noreferrer" className={styles.cardLink}>
                {item.cta}
              </a>
            </article>
          ))}
        </Reveal>

        <Reveal as="section" className={styles.helpBar} delay={120}>
          <p>Looking for departments, academics, or campus information?</p>
          <Link href="/" className={styles.backLink}>
            Return to Home Page
          </Link>
        </Reveal>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
