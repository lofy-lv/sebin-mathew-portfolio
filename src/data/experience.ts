/**
 * @file src/data/experience.ts
 * @description Professional Experience & Academic Background Catalog
 * Contains verified career milestones, technical PM responsibilities, and engineering education.
 */

import { ExperienceItem } from "@/types";

export const experienceData: ExperienceItem[] = [
  {
    role: "Technical Project Manager / Project Coordinator",
    company: "Esight Business Solutions",
    period: "Jan 2025 - Present",
    current: true,
    color: "secondary",
    description:
      "Technical project manager and coordinator at a Kochi software agency, reporting directly to the CEO. I take client projects from requirements to launch: web, SaaS and mobile.",
    highlights: [
      "Delivered 33+ live client projects in under two years: SaaS, marketplace, LMS and CRM platforms plus 28 business websites.",
      "Ran 3–5 projects in parallel with a team of 9–15 developers, QA engineers and designers. Small websites typically went live in about two weeks; software products took 1–3 months from discovery to launch.",
      "Turned client requirements into PRDs, user stories and acceptance criteria, and presented solution proposals to clients before build.",
      "Ran sprint planning, backlog prioritisation and task assignment in Jira and ClickUp, and kept the CEO and clients updated with progress logs.",
      "Coordinated QA, UAT and client sign-off, then handled launch setup myself: hosting, DNS, SSL, Cloudflare, domains and business email.",
      "Used AI tools such as Claude Code and Cursor to speed up specifications, prototypes and documentation.",
    ],
  },
  {
    role: "Junior MERN Stack Developer",
    company: "Soften Technologies",
    period: "Jul 2024 - Dec 2024",
    current: false,
    color: "tertiary",
    description:
      "Junior developer on a MERN team, building React interfaces and Node.js/Express APIs.",
    highlights: [
      "Built responsive React interfaces and reusable UI components from team wireframes.",
      "Developed and tested RESTful API endpoints with Node.js and Express.js, connecting frontend modules to MongoDB databases.",
      "Documented API routes, tested endpoints in Postman and fixed the bugs they found.",
      "Worked in daily stand-ups and sprint reviews, using Git and GitHub for version control and code reviews.",
    ],
  },
];

export const educationData = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Manipal University Jaipur",
    status: "Expected 2028",
  },
  {
    degree: "Full Stack Development Certification (MERN Stack)",
    institution: "Soften Technologies",
    status: "Certified (2024)",
  },
  {
    degree: "CCNA · IOSH",
    institution: "Networking and workplace safety",
    status: "2023 · 2022",
  },
  {
    degree: "Diploma in Mechanical Engineering",
    institution: "USP Polytechnic College / DOTE",
    status: "Completed (2016 – 2018)",
  },
];
