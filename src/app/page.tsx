/**
 * @file src/app/page.tsx
 * @description Portfolio landing page for Sebin Mathew
 * Order: Hero, headline numbers, three selected projects, about and experience,
 * skills, how I work, contact. The full project list lives on /projects.
 */

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ImpactStrip } from "@/components/home/ImpactStrip";
import { SkillsMatrix } from "@/components/home/SkillsMatrix";
import { AboutSection } from "@/components/home/AboutSection";
import { PlaybookSection } from "@/components/home/PlaybookSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { ContactForm } from "@/components/contact/ContactForm";
import { DirectCoordinates } from "@/components/contact/DirectCoordinates";

export default function HomePage() {
  return (
    <main className="w-full bg-surface min-h-[calc(100vh-80px)]">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Impact Strip */}
      <ImpactStrip />

      {/* 3. Selected Projects (case studies) */}
      <CaseStudiesSection />

      {/* 4. About Me & Experience */}
      <AboutSection />

      {/* 5. Skills */}
      <SkillsMatrix />

      {/* 6. How I Work */}
      <PlaybookSection />

      {/* 7. Contact Section */}
      <section className="w-full py-20 px-6 md:px-10 lg:px-14 bg-surface-container-lowest/60" id="contact">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">
              GET IN TOUCH
            </span>
            <h2 className="font-display text-headline-lg font-bold text-on-surface">
              Let&apos;s Connect
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
              Hiring a technical project coordinator in Dubai? I can interview this week and join immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="h-full">
              <ContactForm />
            </div>
            <div className="h-full">
              <DirectCoordinates />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
