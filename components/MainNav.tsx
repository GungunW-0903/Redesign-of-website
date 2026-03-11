import Image from "next/image";
import Link from "next/link";
import styles from "./MainNav.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/#academics", label: "Academics" },
  { href: "/admissions-admin-portal", label: "Admissions Portal" },
  { href: "/#research", label: "Research" },
  { href: "/faculty", label: "Faculty" },
  { href: "/department/cse", label: "CSE Department" },
];

interface MainNavProps {
  variant?: "light" | "dark";
}

export function MainNav({ variant = "light" }: MainNavProps) {
  const isDark = variant === "dark";

  return (
    <header className={`${styles.header} ${isDark ? styles.headerDark : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={`${styles.brand} ${isDark ? styles.brandDark : ""}`}>
          <span className={`${styles.brandMark} ${isDark ? styles.brandMarkDark : ""}`}>
            <Image
              src="/nitp-logo.png"
              alt="NIT Patna logo"
              width={44}
              height={44}
              className={styles.brandLogo}
              priority
            />
          </span>
          <span className={styles.brandText}>
            <strong>NIT Patna</strong>
            <small>Established 1886 • Institute of National Importance</small>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${isDark ? styles.navLinkDark : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
