import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

export const revalidate = 3600;

const quickLinks = [
  {
    label: "Admissions",
    href: "https://www.nitp.ac.in/Academic/Admission",
  },
  {
    label: "Academic Portal",
    href: "https://mis.nitp.ac.in/",
  },
  {
    label: "Training and Placement",
    href: "https://tnp.nitp.ac.in/",
  },
  {
    label: "Recruitment",
    href: "https://www.nitp.ac.in/Notices/JobsNITP",
  },
  {
    label: "Alumni",
    href: "https://alumini-nitp.vercel.app/",
  },
];

const keyStats = [
  {
    value: "1886",
    label: "Legacy Since",
    description: "Established as Bihar School of Engineering and now a leading technical institute.",
  },
  {
    value: "11",
    label: "Departments",
    description: "Academic units supporting engineering, science, and interdisciplinary research.",
  },
  {
    value: "230+",
    label: "Faculty",
    description: "A strong teaching and research community across UG, PG, and PhD levels.",
  },
  {
    value: "10 UG | 21 PG | PhD",
    label: "Programmes",
    description: "Structured pathways from undergraduate studies to advanced doctoral research.",
  },
];

const heroSignals = [
  {
    value: "230+",
    label: "Faculty Mentors",
  },
  {
    value: "10 UG + 21 PG",
    label: "Academic Tracks",
  },
  {
    value: "11",
    label: "Departments",
  },
];

const tickerItems = [
  "Admissions 2026 Open",
  "CSE + Faculty Explorer Live",
  "Industry-Focused Curriculum",
  "Research and Innovation Ecosystem",
  "International Conferences and Workshops",
  "Strong Placement and Alumni Network",
];

const visitorJourneys = [
  {
    tag: "Prospective Students",
    title: "Plan Your Academic Entry Path",
    body: "Find programmes, admission routes, and institute essentials without navigating multiple layers.",
    href: "https://www.nitp.ac.in/Academic/Admission",
    cta: "View Admissions",
    external: true,
  },
  {
    tag: "Current Students",
    title: "Move Faster Through Daily Academic Needs",
    body: "Jump directly to notices, department pages, portals, and key campus information in one flow.",
    href: "/#announcements",
    cta: "Open Announcements",
    external: false,
  },
  {
    tag: "Researchers and Recruiters",
    title: "Evaluate Research Strength and Talent",
    body: "Explore faculty records, project focus areas, and department capabilities to enable collaboration.",
    href: "/faculty",
    cta: "Explore Faculty",
    external: false,
  },
];

const importantNotices = [
  {
    title: "Admission through Quality Improvement Programme Scheme in A.Y. 2026-27",
    date: "06 Mar 2026",
    href: "https://www.nitp.ac.in/Academic/Admission?type=qip",
  },
  {
    title: "Advertisement for recruitment of Professor and Associate Professor of Practice at NIT Patna",
    date: "03 Mar 2026",
    href: "https://www.nitp.ac.in/Notices/JobsNITP",
  },
  {
    title: "Regular Non Teaching Cadre Officer and Staff Recruitment 2026",
    date: "02 Mar 2026",
    href: "https://nitp.ac.in/Others/non-faculty-recruitment",
  },
];

const eventHighlights = [
  {
    title: "Workshop on SoI's Precision Positioning Services by CORS Network",
    date: "20 Mar 2026",
    location: "NIT Patna",
    href: "https://nitp-database-s3.s3.ap-south-1.amazonaws.com/1772107838142-dc0aa782f01fc0f2.pdf",
  },
  {
    title: "ICEFEET-2026: Emerging Frontiers in Electrical and Electronic Technologies",
    date: "09-10 Jul 2026",
    location: "Department of Electrical Engineering",
    href: "https://sites.google.com/nitp.ac.in/icefeet-2026/home",
  },
  {
    title: "ICTKS2026: International Conference on Traditional Knowledge Systems",
    date: "05-06 Jun 2026",
    location: "NIT Patna",
    href: "https://forms.gle/h213Ds4FNzmRfgFM6",
  },
];

const academicHighlights = [
  {
    title: "Undergraduate Education",
    body: "A rigorous foundation in engineering principles, laboratories, projects, and professional practice.",
  },
  {
    title: "Postgraduate Programmes",
    body: "Domain-focused advanced curricula aligned with research, innovation, and industry relevance.",
  },
  {
    title: "Doctoral Research",
    body: "PhD pathways that foster high-quality research publications, sponsored work, and societal impact.",
  },
  {
    title: "International and Outreach",
    body: "Global collaborations, conferences, and institutional outreach integrated with academic growth.",
  },
];

const researchHighlights = [
  {
    title: "Sponsored Projects and Consultancy",
    body: "Research and consultancy initiatives spanning smart infrastructure, climate studies, AI, and communication systems.",
  },
  {
    title: "Publication Visibility",
    body: "Strong representation in reputed journals across computing, electronics, materials, civil engineering, and allied fields.",
  },
  {
    title: "Innovation and Applied Impact",
    body: "A research ecosystem that connects faculty expertise with public problems, policy priorities, and emerging technologies.",
  },
];

const gatewayCards = [
  {
    tag: "Faculty",
    title: "Faculty Profiles and Research Records",
    body: "Explore structured faculty data, publications, supervision records, and scholarly links.",
    href: "/faculty",
    cta: "Open Faculty Section",
    external: false,
  },
  {
    tag: "Department",
    title: "Department-Centric Academic Experience",
    body: "Access a redesigned CSE department page with clear navigation for programmes, labs, and curriculum.",
    href: "/department/cse",
    cta: "Visit CSE Department",
    external: false,
  },
  {
    tag: "Official",
    title: "NIT Patna Public Website",
    body: "Continue to the official institute site for complete notices, services, and institutional resources.",
    href: "https://www.nitp.ac.in/",
    cta: "Open Official Site",
    external: true,
  },
];

export default function Home() {
  return (
    <div className={`siteShell ${styles.pageShell}`}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <MainNav variant="dark" />

      <main id="main-content" className={styles.main}>
        <Reveal as="section" className={`container ${styles.utilityBar}`} aria-label="Quick links" delay={40}>
          {quickLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={styles.utilityLink}
            >
              {item.label}
            </a>
          ))}
        </Reveal>

        <Reveal as="section" className={`container ${styles.hero}`} delay={80}>
          <div className={styles.heroGlow} aria-hidden="true">
            <span className={styles.glowOne} />
            <span className={styles.glowTwo} />
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>National Institute of Technology Patna</p>
              <p className={styles.heroKicker}>Admissions 2026 • Research Excellence • Campus Innovation</p>
              <h1>
                A Professional Digital Presence
                <span>for a Prestigious Technical Institute</span>
              </h1>
              <p className={styles.lead}>
                A clear, high-credibility public homepage that brings admissions, notices,
                academics, research, and institute pathways into one professional experience.
              </p>

              <div className={styles.heroActions}>
                <a
                  href="https://www.nitp.ac.in/Academic/Admission"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.primaryAction}
                >
                  Admissions and Programmes
                </a>
                <Link href="/faculty" className={styles.secondaryAction}>
                  Faculty and Research
                </Link>
              </div>

              <ul className={styles.heroMetaRow} aria-label="Institute trust cues">
                <li>Institute of National Importance</li>
                <li>Since 1886</li>
                <li>Public-Facing Digital Redesign</li>
              </ul>
            </div>

            <aside className={styles.noticePanel} aria-label="Important notices preview">
              <div className={styles.heroPanelTop}>
                <p className={styles.heroPanelKicker}>Institute Pulse</p>
                <span className={styles.liveBadge}>Live</span>
              </div>

              <div className={styles.heroSignalGrid} aria-label="Institute highlights">
                {heroSignals.map((signal) => (
                  <article key={signal.label} className={styles.heroSignalCard}>
                    <p className={styles.heroSignalValue}>{signal.value}</p>
                    <p className={styles.heroSignalLabel}>{signal.label}</p>
                  </article>
                ))}
              </div>

              <p className={styles.panelLabel}>Priority Notice Feed</p>
              <ul className={styles.noticeList}>
                {importantNotices.map((item) => (
                  <li key={item.title}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.title}
                    </a>
                    <span>{item.date}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <div className={styles.heroTicker} aria-hidden="true">
            <div className={styles.tickerTrack}>
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span key={`${item}-${index}`} className={styles.tickerItem}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className={`container ${styles.statsSection}`} aria-label="Institute highlights" delay={120}>
          <div className={styles.statsGrid}>
            {keyStats.map((item) => (
              <article key={item.label} className={styles.statCard}>
                <h2>{item.value}</h2>
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="pathways" className={`container ${styles.section} ${styles.pathSection}`} delay={140}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>First-Visit Experience</p>
            <h2>Every visitor should know the right next click within seconds.</h2>
          </header>

          <div className={styles.pathGrid}>
            {visitorJourneys.map((journey) => (
              <article key={journey.title} className={styles.pathCard}>
                <p className={styles.pathTag}>{journey.tag}</p>
                <h3>{journey.title}</h3>
                <p>{journey.body}</p>
                {journey.external ? (
                  <a href={journey.href} target="_blank" rel="noreferrer" className={styles.pathLink}>
                    {journey.cta}
                  </a>
                ) : (
                  <Link href={journey.href} className={styles.pathLink}>
                    {journey.cta}
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="announcements" className={`container ${styles.section}`} delay={160}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Announcements and Events</p>
            <h2>Critical updates should remain visible, clear, and easy to access.</h2>
          </header>

          <div className={styles.infoGrid}>
            <article className={styles.infoCard}>
              <p className={styles.cardLabel}>Latest Notices</p>
              <ul className={styles.stackList}>
                {importantNotices.map((item) => (
                  <li key={item.title}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.title}
                    </a>
                    <span>{item.date}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className={styles.infoCard}>
              <p className={styles.cardLabel}>Upcoming Events</p>
              <ul className={styles.stackList}>
                {eventHighlights.map((item) => (
                  <li key={item.title}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.title}
                    </a>
                    <span>{item.date} | {item.location}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>

        <Reveal as="section" id="academics" className={`container ${styles.section}`} delay={180}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Academics</p>
            <h2>Clear pathways from undergraduate study to advanced research.</h2>
          </header>

          <div className={styles.featureGrid}>
            {academicHighlights.map((item) => (
              <article key={item.title} className={styles.featureCard}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="research" className={`container ${styles.section}`} delay={200}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Research and Innovation</p>
            <h2>Research visibility as a core institutional signal.</h2>
          </header>

          <div className={styles.featureGridThree}>
            {researchHighlights.map((item) => (
              <article key={item.title} className={styles.featureCard}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className={`container ${styles.section}`} delay={220}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Gateway Pages</p>
            <h2>Primary institute journeys, one click away.</h2>
          </header>

          <div className={styles.featureGridThree}>
            {gatewayCards.map((card) => (
              <article key={card.title} className={styles.featureCard}>
                <p className={styles.cardTag}>{card.tag}</p>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                {card.external ? (
                  <a href={card.href} target="_blank" rel="noreferrer" className={styles.cardLink}>
                    {card.cta}
                  </a>
                ) : (
                  <Link href={card.href} className={styles.cardLink}>
                    {card.cta}
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Reveal>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
