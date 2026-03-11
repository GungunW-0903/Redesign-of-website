"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";
import type {
  ConferencePaperItem,
  FacultyApiResponse,
  ProjectSupervisionItem,
} from "@/lib/faculty";
import styles from "./faculty-client.module.css";

type TabKey = "journal" | "conference" | "projects" | "education" | "experience";
type SortKey = "newest" | "oldest" | "title";

interface ViewCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string[];
  year?: string;
  sortYear?: number;
  link?: string;
}

const normalize = (value: string) => value.trim().toLowerCase();

const asYear = (value: string | number | undefined | null) => {
  if (value === undefined || value === null || value === "") {
    return "";
  }

  return String(value);
};

const toYearNumber = (value: string | number | undefined | null) => {
  const raw = asYear(value);
  if (!raw) {
    return undefined;
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const yearFromDate = (value: string | undefined | null) => {
  if (!value) {
    return "";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return String(parsed.getUTCFullYear());
};

const formatDate = (value: string | undefined | null, fallback: string) => {
  if (!value) {
    return fallback;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return fallback;
  }

  return parsed.getUTCFullYear().toString();
};

const buildConferenceLink = (paper: ConferencePaperItem) => {
  if (paper.doi && paper.doi.startsWith("http")) {
    return paper.doi;
  }

  return undefined;
};

const buildProjectCard = (project: ProjectSupervisionItem): ViewCard => {
  const startYear = formatDate(project.start_date, "N/A");
  const endYear = formatDate(project.end_date, "Present");
  const projectYear = yearFromDate(project.start_date);

  return {
    id: String(project.id),
    title: project.project_title || "Project title not available",
    subtitle: `${project.category || "Project"} supervision`,
    description: project.student_details || "Student details are not available.",
    meta: [`Duration: ${startYear} - ${endYear}`],
    year: projectYear || undefined,
    sortYear: projectYear ? toYearNumber(projectYear) : undefined,
  };
};

export function FacultyClient({ data }: { data: FacultyApiResponse }) {
  const [activeTab, setActiveTab] = useState<TabKey>("journal");
  const [searchText, setSearchText] = useState("");
  const [yearFilter, setYearFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortKey>("newest");

  const researchTags = useMemo(() => {
    return (data.profile.research_interest || "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }, [data.profile.research_interest]);

  const aboutText =
    data.about_me[0]?.content?.split("\n").find((line) => line.trim().length > 15) ||
    "Faculty profile data loaded from the public NIT Patna API endpoint.";

  const tabCounts = {
    journal: data.journal_papers.length,
    conference: data.conference_papers.length,
    projects: data.project_supervision.length,
    education: data.education.length,
    experience: data.work_experience.length,
  };

  const tabLabels: { key: TabKey; label: string }[] = [
    { key: "journal", label: "Journal Papers" },
    { key: "conference", label: "Conference Papers" },
    { key: "projects", label: "Project Supervision" },
    { key: "education", label: "Education" },
    { key: "experience", label: "Work Experience" },
  ];

  const cards = useMemo<ViewCard[]>(() => {
    if (activeTab === "journal") {
      return data.journal_papers.map((paper) => ({
        id: String(paper.id),
        title: paper.title || "Untitled journal paper",
        subtitle: paper.journal_name || "Journal details unavailable",
        description: paper.authors || "Author details unavailable",
        meta: [
          `Year: ${paper.publication_year || "N/A"}`,
          `Indexing: ${paper.indexing || "Not specified"}`,
        ],
        year: asYear(paper.publication_year) || undefined,
        sortYear: toYearNumber(paper.publication_year),
        link: paper.doi_url || undefined,
      }));
    }

    if (activeTab === "conference") {
      return data.conference_papers.map((paper) => ({
        id: String(paper.id),
        title: paper.title || "Untitled conference paper",
        subtitle: paper.conference_name || "Conference details unavailable",
        description: paper.authors || "Author details unavailable",
        meta: [
          `Year: ${paper.conference_year || "N/A"}`,
          `Location: ${paper.location || "Not specified"}`,
          `Indexing: ${paper.indexing || "Not specified"}`,
        ],
        year: asYear(paper.conference_year) || undefined,
        sortYear: toYearNumber(paper.conference_year),
        link: buildConferenceLink(paper),
      }));
    }

    if (activeTab === "projects") {
      return data.project_supervision.map(buildProjectCard);
    }

    if (activeTab === "education") {
      return data.education.map((item) => ({
        id: String(item.id),
        title: `${item.certification || "Degree"} ${
          item.specialization ? `- ${item.specialization}` : ""
        }`,
        subtitle: item.institution || "Institution not specified",
        description: "Academic qualification",
        meta: [`Passing Year: ${item.passing_year || "N/A"}`],
        year: item.passing_year || undefined,
        sortYear: toYearNumber(item.passing_year),
      }));
    }

    return data.work_experience.map((item) => ({
      id: String(item.id),
      title: item.work_experiences || "Role not specified",
      subtitle: item.institute || "Institute not specified",
      description: "Professional experience",
      meta: [
        `Duration: ${formatDate(item.start_date, "N/A")} - ${formatDate(
          item.end_date,
          "Present"
        )}`,
      ],
      year: yearFromDate(item.start_date) || undefined,
      sortYear: toYearNumber(yearFromDate(item.start_date)),
    }));
  }, [
    activeTab,
    data.conference_papers,
    data.education,
    data.journal_papers,
    data.project_supervision,
    data.work_experience,
  ]);

  const availableYears = useMemo(() => {
    const yearSet = new Set(
      cards.map((card) => card.year).filter((year): year is string => Boolean(year))
    );

    return Array.from(yearSet).sort((a, b) => Number(b) - Number(a));
  }, [cards]);

  const latestYear = useMemo(() => {
    const years = cards
      .map((card) => card.sortYear)
      .filter((year): year is number => typeof year === "number");

    if (years.length === 0) {
      return "N/A";
    }

    return String(Math.max(...years));
  }, [cards]);

  const latestPublicationYear = useMemo(() => {
    const years = [
      ...data.journal_papers.map((paper) => toYearNumber(paper.publication_year)),
      ...data.conference_papers.map((paper) => toYearNumber(paper.conference_year)),
    ].filter((year): year is number => typeof year === "number");

    if (years.length === 0) {
      return "N/A";
    }

    return String(Math.max(...years));
  }, [data.conference_papers, data.journal_papers]);

  const careerStartYear = useMemo(() => {
    const years = data.work_experience
      .map((item) => toYearNumber(yearFromDate(item.start_date)))
      .filter((year): year is number => typeof year === "number");

    if (years.length === 0) {
      return "N/A";
    }

    return String(Math.min(...years));
  }, [data.work_experience]);

  const scholarlyHighlights = useMemo(() => {
    return [
      {
        label: "Publication Timeline",
        value: latestPublicationYear,
        detail: "Latest publication year captured in integrated records.",
      },
      {
        label: "Mentored Work",
        value: String(data.project_supervision.length),
        detail: "Project supervision entries available for student guidance visibility.",
      },
      {
        label: "Career Span",
        value: careerStartYear,
        detail: "Earliest recorded professional start year from work experience data.",
      },
      {
        label: "Research Signals",
        value: String(researchTags.length || 0),
        detail: "Distinct research-interest tags surfaced for quick thematic scanning.",
      },
    ];
  }, [
    careerStartYear,
    data.project_supervision.length,
    latestPublicationYear,
    researchTags.length,
  ]);

  const filteredCards = useMemo(() => {
    const searchQuery = normalize(searchText);

    return cards.filter((card) => {
      const yearMatch = yearFilter === "all" || card.year === yearFilter;
      if (!yearMatch) {
        return false;
      }

      if (!searchQuery) {
        return true;
      }

      const haystack = normalize(
        [card.title, card.subtitle, card.description, ...card.meta].join(" ")
      );

      return haystack.includes(searchQuery);
    });
  }, [cards, searchText, yearFilter]);

  const sortedCards = useMemo(() => {
    const copy = [...filteredCards];

    copy.sort((left, right) => {
      if (sortBy === "title") {
        return left.title.localeCompare(right.title);
      }

      const leftYear = left.sortYear ?? Number.NEGATIVE_INFINITY;
      const rightYear = right.sortYear ?? Number.NEGATIVE_INFINITY;

      if (sortBy === "newest") {
        if (leftYear !== rightYear) {
          return rightYear - leftYear;
        }
      } else {
        const fallback = Number.POSITIVE_INFINITY;
        const leftOldest = left.sortYear ?? fallback;
        const rightOldest = right.sortYear ?? fallback;
        if (leftOldest !== rightOldest) {
          return leftOldest - rightOldest;
        }
      }

      return left.title.localeCompare(right.title);
    });

    return copy;
  }, [filteredCards, sortBy]);

  const hasActiveFilters = searchText.trim().length > 0 || yearFilter !== "all" || sortBy !== "newest";

  const activeLabel = tabLabels.find((tab) => tab.key === activeTab)?.label ?? "Section";

  return (
    <section className={styles.wrap}>
      <Reveal as="section" className={styles.profilePanel} aria-label="Faculty profile summary" delay={80}>
        <div className={styles.profileMedia}>
          {data.profile.image ? (
            <Image
              src={data.profile.image}
              alt={`${data.profile.name || "Faculty"} profile photo`}
              width={220}
              height={260}
              className={styles.photo}
            />
          ) : (
            <div className={styles.photoFallback} aria-hidden="true">
              Profile
            </div>
          )}
        </div>

        <div className={styles.profileBody}>
          <p className={styles.designation}>{data.profile.designation || "Faculty"}</p>
          <h2>{data.profile.name || "Faculty Profile"}</h2>
          <p className={styles.department}>{data.profile.department || "Department"}</p>
          <p className={styles.about}>{aboutText}</p>

          <dl className={styles.contactGrid}>
            <div>
              <dt>Email</dt>
              <dd>{data.profile.email || "Not available"}</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>{data.profile.ext_no || "Not available"}</dd>
            </div>
          </dl>

          {researchTags.length > 0 && (
            <ul className={styles.tags} aria-label="Research interests">
              {researchTags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          <div className={styles.linkRow}>
            {data.profile.cv && (
              <a href={data.profile.cv} target="_blank" rel="noreferrer">
                CV
              </a>
            )}
            {data.profile.linkedin && (
              <a href={data.profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            {data.profile.google_scholar && (
              <a href={data.profile.google_scholar} target="_blank" rel="noreferrer">
                Google Scholar
              </a>
            )}
            {data.profile.orcid && (
              <a href={data.profile.orcid} target="_blank" rel="noreferrer">
                ORCID
              </a>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className={styles.scholarRail} aria-label="Faculty impact highlights" delay={100}>
        {scholarlyHighlights.map((item) => (
          <article key={item.label} className={styles.scholarCard}>
            <p className={styles.scholarLabel}>{item.label}</p>
            <h3 className={styles.scholarValue}>{item.value}</h3>
            <p className={styles.scholarDetail}>{item.detail}</p>
          </article>
        ))}
      </Reveal>

      <Reveal as="section" className={styles.stats} aria-label="Faculty statistics" delay={110}>
        <article>
          <h3>{data.journal_papers.length + data.conference_papers.length}</h3>
          <p>Total Publications</p>
        </article>
        <article>
          <h3>{data.project_supervision.length}</h3>
          <p>Supervised Projects</p>
        </article>
        <article>
          <h3>{data.work_experience.length}</h3>
          <p>Experience Records</p>
        </article>
      </Reveal>

      <Reveal as="section" className={styles.sectionPulse} aria-label="Current section overview" delay={130}>
        <article>
          <h3>{activeLabel}</h3>
          <p>Active dataset</p>
        </article>
        <article>
          <h3>{cards.length}</h3>
          <p>Records in section</p>
        </article>
        <article>
          <h3>{latestYear}</h3>
          <p>Latest year detected</p>
        </article>
        <article>
          <h3>{researchTags.length || "N/A"}</h3>
          <p>Research interest tags</p>
        </article>
      </Reveal>

      <Reveal as="section" className={styles.explorer} delay={150}>
        <header className={styles.explorerHeader}>
          <h2>Research and Academic Record Explorer</h2>
          <p>Search, filter, and sort records for fast discovery across publications, projects, and career history.</p>
        </header>

        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Faculty data sections">
            {tabLabels.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={activeTab === tab.key ? styles.tabActive : styles.tabButton}
                onClick={() => {
                  setActiveTab(tab.key);
                  setYearFilter("all");
                }}
              >
                {tab.label} ({tabCounts[tab.key]})
              </button>
            ))}
          </div>

          <div className={styles.controls}>
            <label className={styles.field}>
              <span>Search</span>
              <input
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Filter by title, author, index, or institute"
              />
            </label>

            <label className={styles.field}>
              <span>Year</span>
              <select
                value={yearFilter}
                onChange={(event) => setYearFilter(event.target.value)}
                disabled={availableYears.length === 0}
              >
                <option value="all">All years</option>
                {availableYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>Sort</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortKey)}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A-Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className={styles.resultBar} aria-live="polite">
          <p>
            Showing {sortedCards.length} of {cards.length} records in <strong>{activeLabel}</strong>
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => {
                setSearchText("");
                setYearFilter("all");
                setSortBy("newest");
              }}
            >
              Reset Filters
            </button>
          )}
        </div>

        {sortedCards.length === 0 ? (
          <p className={styles.empty} role="status" aria-live="polite">
            No records match the current filter.
          </p>
        ) : (
          <ul className={styles.cardGrid}>
            {sortedCards.map((card) => (
              <li key={card.id}>
                <article className={styles.dataCard}>
                  <h3>{card.title}</h3>
                  <p className={styles.subtitle}>{card.subtitle}</p>
                  <p className={styles.description}>{card.description}</p>
                  <ul className={styles.metaList}>
                    {card.meta.map((metaItem) => (
                      <li key={metaItem}>{metaItem}</li>
                    ))}
                  </ul>
                  {card.link && (
                    <a href={card.link} target="_blank" rel="noreferrer">
                      Open DOI Link
                    </a>
                  )}
                </article>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </section>
  );
}
