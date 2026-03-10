import type { Metadata } from "next";
import { CsePageClient } from "./cse-page-client";

export const metadata: Metadata = {
  title: "CSE Department",
  description:
    "Static UI redesign for the NIT Patna CSE Department with modular structure and clear academic navigation.",
};

export default function CseDepartmentPage() {
  return <CsePageClient />;
}
