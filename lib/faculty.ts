const FACULTY_API_BASE = "https://admin.nitp.ac.in/api/faculty?type=";

export interface FacultyProfile {
  name?: string;
  email?: string;
  designation?: string;
  department?: string;
  ext_no?: string;
  research_interest?: string;
  image?: string;
  cv?: string;
  linkedin?: string;
  google_scholar?: string;
  orcid?: string;
}

export interface AboutMeItem {
  id: string | number;
  content: string;
}

export interface EducationItem {
  id: string | number;
  certification?: string;
  institution?: string;
  passing_year?: string;
  specialization?: string;
}

export interface WorkExperienceItem {
  id: string | number;
  work_experiences?: string;
  institute?: string;
  start_date?: string;
  end_date?: string | null;
}

export interface JournalPaperItem {
  id: string | number;
  authors?: string;
  title?: string;
  journal_name?: string;
  publication_year?: number;
  indexing?: string | null;
  doi_url?: string;
}

export interface ConferencePaperItem {
  id: string | number;
  authors?: string;
  title?: string;
  conference_name?: string;
  location?: string;
  conference_year?: number;
  indexing?: string | null;
  doi?: string;
}

export interface ProjectSupervisionItem {
  id: string | number;
  category?: string;
  project_title?: string;
  student_details?: string;
  start_date?: string;
  end_date?: string | null;
}

export interface FacultyApiResponse {
  profile: FacultyProfile;
  about_me: AboutMeItem[];
  education: EducationItem[];
  work_experience: WorkExperienceItem[];
  journal_papers: JournalPaperItem[];
  conference_papers: ConferencePaperItem[];
  project_supervision: ProjectSupervisionItem[];
}

const toArray = <T>(value: unknown): T[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value as T[];
};

export async function fetchFacultyData(email: string): Promise<FacultyApiResponse> {
  const response = await fetch(`${FACULTY_API_BASE}${encodeURIComponent(email)}`, {
    next: { revalidate: 1800 },
  });

  if (!response.ok) {
    throw new Error(`Faculty API request failed with status ${response.status}`);
  }

  const raw = (await response.json()) as Partial<FacultyApiResponse>;

  return {
    profile: raw.profile ?? {},
    about_me: toArray<AboutMeItem>(raw.about_me),
    education: toArray<EducationItem>(raw.education),
    work_experience: toArray<WorkExperienceItem>(raw.work_experience),
    journal_papers: toArray<JournalPaperItem>(raw.journal_papers),
    conference_papers: toArray<ConferencePaperItem>(raw.conference_papers),
    project_supervision: toArray<ProjectSupervisionItem>(raw.project_supervision),
  };
}
