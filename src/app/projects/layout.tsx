import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "33+ live web, SaaS and mobile projects Sebin Mathew delivered at Esight Business Solutions, from LMS and CRM platforms to business websites.",
  openGraph: {
    title: "All Projects | Sebin Mathew",
    description:
      "33+ live web, SaaS and mobile projects Sebin Mathew delivered at Esight Business Solutions, from LMS and CRM platforms to business websites.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
