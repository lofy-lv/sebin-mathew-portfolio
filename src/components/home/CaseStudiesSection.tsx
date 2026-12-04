/**
 * @file src/components/home/CaseStudiesSection.tsx
 * @description Case studies for the three flagship projects.
 * Every number shown can be checked on the live product.
 */

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { siteConfig } from "@/data/site-config";

interface CaseStudyDetail {
  id: string;
  tags: string[];
  tagColor: string;
  buttonColor: string;
  title: string;
  description: string;
  role: string;
  organization: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  liveUrl: string;
}

export function CaseStudiesSection() {
  const [selectedCase, setSelectedCase] = useState<CaseStudyDetail | null>(null);

  const caseStudies: CaseStudyDetail[] = [
    {
      id: "creative-stitching",
      tags: ["EdTech LMS", "Flutter App", "App Rescue"],
      tagColor: "bg-primary/20 text-primary",
      buttonColor: "text-primary hover:bg-primary hover:text-on-primary",
      title: "Creative Stitching: Rescuing and Rebuilding a Stitching LMS App",
      role: "Technical Project Manager",
      organization: "Esight Business Solutions",
      liveUrl: "https://creativestitching.in",
      description:
        "Took over a failing learning app with 2,000+ students, recovered its code, domain and accounts, and led a rebuild that fixed streaming, load and plan-expiry problems.",
      problem:
        "The client came to us with an existing app serving 2,000+ students, but its code, domain and accounts were scattered and nobody had the full picture. Videos could not stream, so students had to download every lesson and ran out of storage. The app struggled under its student load, and plans were not tracked, so students whose plans had expired could keep watching.",
      solution:
        "Our team recovered and organised every asset and gave the client a full documentation pack. I then led requirements and delivery of a new Flutter app with cached video streaming, lessons released on a schedule, plan-based and lifetime access with automatic expiry, and admin tools to create courses, add students manually and track their progress.",
      deliverables: [
        "Recovery and documentation of the old app's code, domain and accounts",
        "Requirements and PRD for the new app and admin panel",
        "Drip scheduling: admins set the release date and number of lessons per course",
        "Plan, lifetime-access and automatic expiry rules",
        "Queued uploads for long videos, plus streaming with caching",
        "Easy registration, course purchase and complaint tickets for students",
      ],
      metrics: [
        { label: "Students", value: "2,000+" },
        { label: "Play Store", value: "5K+" },
        { label: "Plan Expiry", value: "Automatic" },
      ],
    },
    {
      id: "virtune-realtors",
      tags: ["Real Estate CRM", "AI Matching", "Lead Management"],
      tagColor: "bg-tertiary/20 text-tertiary",
      buttonColor: "text-tertiary hover:bg-tertiary hover:text-on-tertiary",
      title: "Virtune Realtors: Real Estate Website and AI-Assisted CRM",
      role: "Technical Project Manager",
      organization: "Esight Business Solutions",
      liveUrl: "https://virtunerealtors.com",
      description:
        "Worked out what a two-person property agency needed, proposed a website plus CRM, and led delivery. The site now runs 70+ live listings and the team has grown to five.",
      problem:
        "The owner and his wife were managing properties, agents and customers on their own. They had no website bringing in leads, no system for following leads up, and no way to give each client a personal shortlist of properties.",
      solution:
        "After studying how they worked, I proposed putting their listings on a website to bring in leads, backed by a CMS and CRM with AI assistance. The CRM publishes listings to the website, captures web and manual leads, tracks follow-up and conversion, suggests properties that match each lead's preferences, and includes an AI chatbot for looking up client and property details.",
      deliverables: [
        "Solution proposal and requirements based on the client's workflow",
        "Lead capture, follow-up alerts and conversion tracking",
        "AI property suggestions and an in-CRM AI chatbot",
        "Automatic WhatsApp messages when a property matches a lead, switchable per lead or for everyone",
        "Draft listings and agent scheduling for photoshoots and visits",
        "Admin-defined roles with custom access, so the team could grow",
      ],
      metrics: [
        { label: "Live Listings", value: "70+" },
        { label: "Team Size", value: "2 → 5" },
        { label: "Lead Alerts", value: "WhatsApp" },
      ],
    },
    {
      id: "keralaplots",
      tags: ["Property Marketplace", "AI Search", "Subscriptions"],
      tagColor: "bg-secondary/20 text-secondary",
      buttonColor: "text-secondary hover:bg-secondary hover:text-on-secondary",
      title: "KeralaPlots: Statewide Property Marketplace",
      role: "Technical Project Manager",
      organization: "Esight Business Solutions",
      liveUrl: "https://keralaplots.com",
      description:
        "Ran delivery for a Kerala-wide marketplace for buying, renting and leasing property. It now carries 318 live listings across all 14 districts.",
      problem:
        "The client wanted one marketplace for buying, renting and leasing property anywhere in Kerala, serving agents, builders and service providers as well as buyers and sellers.",
      solution:
        "I managed product planning, technical documentation and Agile delivery for property listings with an approval step, advanced and AI-powered search, an AI chat assistant, agent and builder profiles and dashboards, property reels, a service-provider directory, and role-based subscription plans with online payments.",
      deliverables: [
        "Product planning and technical documentation",
        "Listing approval and admin management workflows",
        "Agent and builder dashboards with role-based subscription plans",
        "Payment gateway integration",
        "Sprint planning and release coordination",
      ],
      metrics: [
        { label: "Live Listings", value: "318" },
        { label: "Districts", value: "14 / 14" },
        { label: "Search", value: "AI-Powered" },
      ],
    },
  ];

  return (
    <section className="w-full py-20 px-6 md:px-10 lg:px-14" id="case-studies">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">
              CASE STUDIES
            </span>
          </div>
          <h2 className="font-display text-headline-lg font-bold text-on-surface">
            Selected Projects
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            What each client needed, what we built, and numbers you can check on the live product.
          </p>
        </div>

        {/* 3 Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {caseStudies.map((cs) => (
            <div
              key={cs.id}
              className="p-6 sm:p-7 lg:p-8 rounded-3xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/30 hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between gap-6 group"
            >
              {/* Card Top: Attribution Badge & Tags */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                    <span className="font-label-sm text-[11px] text-tertiary font-medium">
                      Technical PM @ Esight
                    </span>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full font-label-sm text-[11px] font-semibold ${cs.tagColor}`}>
                    {cs.tags[0]}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-headline-sm sm:text-headline-md font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
                  {cs.title}
                </h3>

                {/* Description */}
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed line-clamp-3">
                  {cs.description}
                </p>

                {/* Secondary Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cs.tags.slice(1).map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md bg-surface-container-high text-on-surface-variant font-label-sm text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Mid: Key Impact Metrics Bento Strip */}
              <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-surface-container/70 border border-outline-variant/20 text-center">
                {cs.metrics.map((m, i) => (
                  <div key={i} className="flex flex-col items-center justify-center">
                    <span className="font-display text-label-md sm:text-headline-sm font-bold text-on-surface">
                      {m.value}
                    </span>
                    <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5 truncate max-w-full px-1">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Card Bottom: Actions */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/20">
                <button
                  onClick={() => setSelectedCase(cs)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-high font-label-md text-xs sm:text-label-md font-semibold transition-all ${cs.buttonColor} cursor-pointer`}
                >
                  <span>Read Breakdown</span>
                  <Icons.ArrowRight size={15} />
                </button>

                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-on-surface-variant hover:text-on-surface font-label-sm text-xs transition-colors"
                >
                  <span>View Live</span>
                  <Icons.ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/projects"
          className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/30 hover:border-primary/40 text-on-surface font-label-md text-label-md font-semibold transition-all"
        >
          <span>See all 33+ live projects</span>
          <Icons.ArrowRight size={16} />
        </Link>
      </div>

      {/* Case Study Modal / Drawer */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-case-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-8 shadow-2xl flex flex-col gap-6 text-on-surface">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
              <div className="flex flex-col gap-2">
                {/* Agency Delivery Context */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary/10 border border-tertiary/20 text-tertiary font-label-sm text-xs font-semibold self-start">
                  <Icons.CheckCircle2 size={14} />
                  <span>Delivered at Esight Business Solutions as technical project manager</span>
                </div>
                <h3 id="modal-case-title" className="font-display text-headline-sm sm:text-headline-md font-bold text-on-surface">
                  {selectedCase.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCase(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
              >
                <Icons.X size={20} />
              </button>
            </div>

            {/* Impact Metrics Bento */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-surface-container border border-outline-variant/20">
              {selectedCase.metrics.map((m, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <span className="font-display text-headline-sm sm:text-headline-md font-bold text-primary">
                    {m.value}
                  </span>
                  <span className="font-label-sm text-[11px] text-on-surface-variant uppercase mt-1">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Problem & Architectural Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-surface-container-high/40 border border-outline-variant/20 flex flex-col gap-2">
                <span className="font-label-sm text-xs font-bold uppercase tracking-wider text-secondary">
                  The Problem
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {selectedCase.problem}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-high/40 border border-outline-variant/20 flex flex-col gap-2">
                <span className="font-label-sm text-xs font-bold uppercase tracking-wider text-tertiary">
                  What We Built
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {selectedCase.solution}
                </p>
              </div>
            </div>

            {/* Core PM Deliverables */}
            <div className="flex flex-col gap-2">
              <span className="font-label-md text-label-md font-bold uppercase tracking-wider text-on-surface">
                My Deliverables
              </span>
              <ul className="grid grid-cols-1 gap-2 pt-1">
                {selectedCase.deliverables.map((d, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-container/60 border border-outline-variant/15 font-body-sm text-body-sm text-on-surface-variant"
                  >
                    <Icons.CheckCircle2 size={16} className="text-tertiary shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/20">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Sebin on WhatsApp"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tertiary/15 hover:bg-tertiary/25 text-tertiary font-label-md text-label-md font-semibold transition-all border border-tertiary/30"
              >
                <Icons.WhatsApp size={16} />
                <span>Discuss on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                onClick={() => setSelectedCase(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-container to-secondary text-on-primary font-label-md text-label-md font-semibold transition-all"
              >
                <span>Ask Me About It</span>
                <Icons.ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
