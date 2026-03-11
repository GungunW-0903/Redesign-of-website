import Link from "next/link";
import styles from "./SiteFooter.module.css";

const quickLinks = [
  { href: "https://www.nitp.ac.in/", label: "Official NIT Patna", external: true },
  { href: "/admissions-admin-portal", label: "Admissions", external: false },
  { href: "/training-placement-portal", label: "Training & Placement", external: false },
  { href: "/recruitment-portal", label: "Recruitment", external: false },
  { href: "/alumni-portal", label: "Alumni", external: false },
  { href: "/faculty", label: "Faculty Highlights" },
  { href: "/department/cse", label: "CSE Department" },
];

interface SiteFooterProps {
  variant?: "light" | "dark";
}

export function SiteFooter({ variant = "light" }: SiteFooterProps) {
  const isDark = variant === "dark";

  return (
    <footer className={`${styles.footer} ${isDark ? styles.footerDark : ""}`}>
      <div className={`container ${styles.inner} ${isDark ? styles.innerDark : ""}`}>
        <div>
          <h2>National Institute of Technology Patna</h2>
          <p>
            Ashok Rajpath, Mahendru, Patna, Bihar 800005. A modern institutional
            web experience for admissions, academics, departments, research, and
            public information.
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className={`${styles.links} ${isDark ? styles.linksDark : ""}`}
        >
          {quickLinks.map((item) => (
            item.external ? (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            )
          ))}
        </nav>
      </div>
    </footer>
  );
}
