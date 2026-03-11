import Link from "next/link";
import Image from "next/image";
import { MainNav } from "@/components/MainNav";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./page.module.css";

export const revalidate = 3600;

const quickLinks = [
  {
    label: "Admissions",
    href: "/admissions-admin-portal#admissions",
    external: false,
  },
  {
    label: "Admin Portal",
    href: "/admissions-admin-portal#admin",
    external: false,
  },
  {
    label: "Training and Placement",
    href: "/training-placement-portal",
    external: false,
  },
  {
    label: "Recruitment",
    href: "/recruitment-portal",
    external: false,
  },
  {
    label: "Alumni",
    href: "/alumni-portal",
    external: false,
  },
];

const keyStats = [
  {
    value: "1886",
    label: "Legacy Since",
    description: "Established as Bihar School of Engineering and developed into a leading national technical institution.",
  },
  {
    value: "11",
    label: "Departments",
    description: "Academic departments driving engineering, science, and interdisciplinary teaching and research.",
  },
  {
    value: "230+",
    label: "Faculty",
    description: "Faculty members advancing high-quality teaching, sponsored research, and doctoral supervision.",
  },
  {
    value: "10 UG | 21 PG | PhD",
    label: "Programmes",
    description: "Rigorous academic pathways from undergraduate education to advanced postgraduate and doctoral research.",
  },
];

const heroSignals = [
  {
    value: "230+",
    label: "Faculty and Researchers",
  },
  {
    value: "10 UG + 21 PG",
    label: "UG and PG Programmes",
  },
  {
    value: "11",
    label: "Academic Departments",
  },
];

const aboutHighlights = [
  {
    tag: "Legacy",
    title: "A long-standing technical institution",
    body: "Established in 1886 as Bihar School of Engineering, NIT Patna has grown into an Institute of National Importance with a strong academic foundation.",
  },
  {
    tag: "Vision",
    title: "Education aligned with national priorities",
    body: "The institute advances engineering education and research that supports industry, society, and long-term national development goals.",
  },
  {
    tag: "Mission",
    title: "Research, innovation, and academic rigor",
    body: "NIT Patna fosters high-quality undergraduate, postgraduate, and doctoral programmes through research-led teaching and institutional discipline.",
  },
];

const directorSignals = ["Academic Leadership", "Research Excellence", "Institutional Development"];

const directorProfile = {
  name: "Prof. Pradip K. Jain",
  role: "Director, National Institute of Technology Patna",
  intro:
    "Prof. P.K. Jain provides strategic academic leadership with a sustained focus on institutional quality, faculty development, and research outcomes.",
  message:
    "His vision emphasizes disciplined technical education, impactful research, and meaningful service to society.",
  email: "director@nitp.ac.in",
  profileHref: "https://www.nitp.ac.in/Institute/Director",
};

const tickerItems = [
  "Admissions 2026 now open",
  "Faculty and Department intelligence",
  "Outcome-oriented academic curricula",
  "Research with national relevance",
  "International conferences and workshops",
  "Placement excellence and alumni engagement",
];

const visitorJourneys = [
  {
    tag: "Prospective Students",
    title: "Evaluate Programmes and Admission Pathways",
    body: "Review eligibility, programme options, and official admission routes through a single verified institutional flow.",
    href: "/admissions-admin-portal#admissions",
    cta: "Open Admissions Route",
    external: false,
  },
  {
    tag: "Current Students",
    title: "Access Priority Academic and Campus Services",
    body: "Navigate notices, department resources, and institute portals quickly through a structured service-first interface.",
    href: "/#announcements",
    cta: "View Priority Updates",
    external: false,
  },
  {
    tag: "Researchers and Recruiters",
    title: "Assess Research Strength and Talent Pipeline",
    body: "Explore faculty expertise, publication records, and department capabilities to enable collaboration and hiring.",
    href: "/faculty",
    cta: "Review Faculty Intelligence",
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
    body: "Foundational engineering education anchored in rigor, laboratory depth, design practice, and professional ethics.",
  },
  {
    title: "Postgraduate Programmes",
    body: "Advanced domain-focused curricula aligned with contemporary research priorities and evolving industry demands.",
  },
  {
    title: "Doctoral Research",
    body: "Doctoral pathways designed for high-impact publications, sponsored projects, and long-term societal outcomes.",
  },
  {
    title: "International and Outreach",
    body: "Global collaborations, conference participation, and academic outreach integrated with institutional growth.",
  },
];

const researchHighlights = [
  {
    title: "Sponsored Projects and Consultancy",
    body: "Sponsored research and consultancy across smart infrastructure, climate resilience, AI, and communication systems.",
  },
  {
    title: "Publication Visibility",
    body: "Consistent publication presence in reputed journals across computing, electronics, materials, civil engineering, and allied domains.",
  },
  {
    title: "Innovation and Applied Impact",
    body: "An innovation ecosystem that links faculty expertise with real public challenges, policy priorities, and emerging technologies.",
  },
];

const gatewayCards = [
  {
    tag: "Faculty",
    title: "Faculty Profiles and Research Records",
    body: "Access structured faculty intelligence, publication history, mentoring records, and scholarly profiles.",
    href: "/faculty",
    cta: "Open Faculty Section",
    external: false,
  },
  {
    tag: "Department",
    title: "Department-Centric Academic Experience",
    body: "Explore the redesigned CSE department page with clear pathways for programmes, laboratories, and curriculum depth.",
    href: "/department/cse",
    cta: "Visit CSE Department",
    external: false,
  },
  {
    tag: "Portal",
    title: "Admissions and Admin Portal",
    body: "Use a unified gateway aligned with the landing page before continuing to official admissions and MIS services.",
    href: "/admissions-admin-portal",
    cta: "Open Portal Hub",
    external: false,
  },
  {
    tag: "Recruitment",
    title: "Recruitment Access Hub",
    body: "Reach faculty and non-faculty recruitment notices through a consistent institutional dark-theme experience.",
    href: "/recruitment-portal",
    cta: "Open Recruitment Hub",
    external: false,
  },
  {
    tag: "Placement",
    title: "Training and Placement Hub",
    body: "Continue to official training and placement services through a professionally aligned institutional gateway.",
    href: "/training-placement-portal",
    cta: "Open Placement Hub",
    external: false,
  },
  {
    tag: "Alumni",
    title: "Alumni Engagement Hub",
    body: "Connect with alumni initiatives and institute resources through a gateway consistent with the homepage identity.",
    href: "/alumni-portal",
    cta: "Open Alumni Hub",
    external: false,
  },
  {
    tag: "Official",
    title: "NIT Patna Public Website",
    body: "Proceed to the official institute website for complete notices, services, and authenticated institutional information.",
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
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={styles.utilityLink}
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={styles.utilityLink}>
                {item.label}
              </Link>
            )
          ))}
        </Reveal>

        <Reveal as="section" className={`container ${styles.hero}`} delay={80}>
          <div className={styles.heroGlow} aria-hidden="true">
            <span className={styles.glowOne} />
            <span className={styles.glowTwo} />
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>NIT Patna &nbsp;·&nbsp; Est. 1886 &nbsp;·&nbsp; Institute of National Importance</p>
              <h1>
                National Institute
                <span>of Technology Patna</span>
              </h1>
              <p className={styles.heroKicker}>Admissions 2026&nbsp;&nbsp;|&nbsp;&nbsp;Academic Rigor&nbsp;&nbsp;|&nbsp;&nbsp;Research Leadership</p>
              <p className={styles.lead}>
                A unified and high-credibility institutional gateway for admissions, academics,
                research, innovation, and public services, designed with clarity and accountability.
              </p>

              <div className={styles.heroActions}>
                <Link href="/admissions-admin-portal#admissions" className={styles.primaryAction}>
                  Admissions and Academic Programmes
                </Link>
                <Link href="/faculty" className={styles.secondaryAction}>
                  Faculty Profiles and Research
                </Link>
              </div>

              <ul className={styles.heroMetaRow} aria-label="Institute trust cues">
                <li>Institute of National Importance</li>
                <li>Established 1886</li>
                <li>Government of India</li>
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

        <Reveal as="section" id="about" className={`container ${styles.aboutShowcase}`} delay={100}>
          <article className={styles.aboutPanel}>
            <div className={styles.sectionHeaderRow}>
              <p className={styles.sectionLabel}>About Us</p>
              <span className={styles.sectionLine} aria-hidden="true" />
            </div>

            <h2>Institutional excellence rooted in legacy, research, and public purpose.</h2>
            <p className={styles.aboutLead}>
              Established in 1886 as Bihar School of Engineering, NIT Patna is the 18th
              National Institute of Technology recognized by the Government of India. Today,
              it combines institutional heritage with contemporary teaching, research, and
              innovation across engineering, science, and allied domains.
            </p>

            <div className={styles.aboutHighlights}>
              {aboutHighlights.map((item) => (
                <article key={item.title} className={styles.aboutHighlight}>
                  <p className={styles.aboutTag}>{item.tag}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>

            <a
              href="https://www.nitp.ac.in/Institute"
              target="_blank"
              rel="noreferrer"
              className={styles.aboutAction}
            >
              Explore Institute Overview
            </a>
          </article>
        </Reveal>

        <Reveal as="section" className={`container ${styles.directorShowcase}`} delay={112}>
          <article className={styles.directorSpotlight} aria-label="Director profile">
            <div className={styles.directorMedia}>
              <div className={styles.directorFigure}>
                <Image
                  src="/director-pradip-k-jain.jpg"
                  alt="Prof. Pradip K. Jain, Director of NIT Patna"
                  width={520}
                  height={620}
                  className={styles.directorImage}
                />
              </div>
            </div>

            <div className={styles.directorNarrative}>
              <p className={styles.directorTag}>Director&apos;s Message</p>
              <h2>{directorProfile.name}</h2>
              <p className={styles.directorRole}>{directorProfile.role}</p>
              <p className={styles.directorIntro}>{directorProfile.intro}</p>
              <p className={styles.directorMessage}>{directorProfile.message}</p>

              <div className={styles.directorBadgeRow} aria-label="Director highlights">
                {directorSignals.map((signal) => (
                  <span key={signal}>{signal}</span>
                ))}
              </div>

              <div className={styles.directorActions}>
                <a
                  href={directorProfile.profileHref}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.directorPrimary}
                >
                  View Director Profile
                </a>
                <a href={`mailto:${directorProfile.email}`} className={styles.directorSecondary}>
                  {directorProfile.email}
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal as="section" className={`container ${styles.campusShowcase}`} delay={105}>
          <article className={styles.campusCard}>
            <div className={styles.campusMedia}>
              <Image
                src="/nitp-campus-main-entrance.webp"
                alt="Main entrance view of the NIT Patna campus"
                width={1280}
                height={720}
                className={styles.campusImage}
              />
            </div>

            <div className={styles.campusCopy}>
              <p className={styles.sectionLabel}>Campus Perspective</p>
              <h2>Campus identity that reflects heritage, discipline, and aspiration.</h2>
              <p>
                The campus environment represents the institute&apos;s legacy and present-day academic
                energy. This visual context helps students, parents, recruiters, and collaborators
                evaluate NIT Patna with confidence.
              </p>
              <a
                href="https://www.nitp.ac.in/Gallery"
                target="_blank"
                rel="noreferrer"
                className={styles.campusLink}
              >
                View Campus Gallery
              </a>
            </div>
          </article>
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
            <p className={styles.sectionLabel}>Audience Pathways</p>
            <h2>Purpose-built journeys for students, researchers, and industry partners.</h2>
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
            <h2>Official notices and events with clarity, priority, and easy access.</h2>
          </header>

          <div className={styles.infoGrid}>
            <article className={styles.infoCard}>
              <p className={styles.cardLabel}>Official Notices</p>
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
              <p className={styles.cardLabel}>Institutional Events</p>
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
            <h2>Structured academic pathways from foundational study to doctoral depth.</h2>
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
            <h2>Research excellence as a central institutional commitment.</h2>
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
            <h2>Strategic institutional pathways, one click away.</h2>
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
