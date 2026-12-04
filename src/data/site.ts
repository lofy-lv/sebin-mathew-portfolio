/**
 * @file src/data/site.ts
 * @description Centralized Portfolio Site Configuration & Metadata
 * Governs author profile, contact details, social URLs, capabilities, and delivery statistics.
 */

export const siteConfig = {
  name: "Sebin Mathew",
  title: "Technical Project Coordinator | Full-Stack Background",
  shortRole: "Technical Project Coordinator",
  certifications: "Cloud",
  bio: "I've taken 33+ web, SaaS and mobile projects from first idea to live launch at a software agency, including an LMS app for 2,000+ students and a 318-listing property marketplace. Before that I was a full-stack developer, so I can talk to engineers in their own language.",
  fullBio:
    "I started out in mechanical engineering: workshop jobs, then running engine tests at Ashok Leyland. That work taught me to follow a process, check every step and find the real cause when something fails. I moved into IT, learned networking and then software development, and joined Soften Technologies as a junior MERN developer in 2024.\n\nSince January 2025 I have been the technical project manager and coordinator at Esight Business Solutions, a software agency in Kochi. I report directly to the CEO, run 3–5 projects at a time with a team of 9–15 developers, QA engineers and designers, and have taken 33+ projects live. I write the PRDs, run the sprints, coordinate testing and client approvals, and set up hosting, DNS and SSL for launch myself.\n\nI am now in Dubai, available to join immediately, and looking for a technical project coordinator or junior technical PM role where a mix of delivery and hands-on technical skills is useful.",
  availability: {
    status: "Available Immediately in Dubai",
    subtitle: "Open to opportunities · Based in Dubai",
    location: "Dubai, United Arab Emirates",
  },
  contact: {
    email: "sebinmdom@gmail.com",
    phone: "+971 50 172 5004",
    phoneRaw: "+971501725004",
    phoneHref: "tel:+971501725004",
    whatsappUrl:
      "https://wa.me/971501725004?text=Hi%20Sebin%2C%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect.",
    linkedin: "https://www.linkedin.com/in/sebin-mathew-378231192",
    linkedinUrl: "https://www.linkedin.com/in/sebin-mathew-378231192",
    linkedinDisplay: "sebin-mathew-378231192",
    githubUrl: "https://github.com/lofy-lv",
    githubDisplay: "lofy-lv",
    cvPath: "/assets/Sebin-Mathew-CV.pdf",
    portraitPath: "/assets/sebin-portrait3.jpg",
    aboutportraitPath: "/assets/sebin-portrait.jpg",
    logoportraitPath: "/assets/logo-square.png",
    logoPath: "/assets/logo-square.png",
  },
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Malayalam", level: "Native" },
    { name: "Tamil", level: "Conversational" },
    { name: "Hindi", level: "Conversational" },
  ],
  capabilities: [
    "Requirements & PRDs",
    "Agile Delivery",
    "Full-Stack Development",
    "QA & UAT",
    "Cloud & DevOps",
    "Stakeholder Alignment",
  ],
  stats: {
    totalProjects: 33,
    shipped: 33,
    ongoing: 0,
    planning: 0,
      },
};

export const site = siteConfig;
