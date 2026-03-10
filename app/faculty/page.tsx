import type { Metadata } from "next";
import { fetchFacultyData } from "@/lib/faculty";
import { FacultyPageClient } from "./faculty-page-client";

export const metadata: Metadata = {
  title: "Faculty Data Integration",
  description:
    "Live faculty profile integration from the public NIT Patna API with structured, professional data presentation.",
};

const FACULTY_EMAIL = "balaji.cs@nitp.ac.in";

export const revalidate = 1800;

export default async function FacultyPage() {
  let apiError = "";
  let facultyData = null;

  try {
    facultyData = await fetchFacultyData(FACULTY_EMAIL);
  } catch (error) {
    apiError =
      error instanceof Error
        ? error.message
        : "Faculty details are temporarily unavailable.";
  }

  return (
    <FacultyPageClient facultyData={facultyData} apiError={apiError} />
  );
}
