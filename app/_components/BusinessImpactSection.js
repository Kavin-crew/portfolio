import React from "react";
import { AlertTriangle, Wrench, CheckCircle2 } from "lucide-react";
import HeadingSecondary from "@/app/_components/HeadingSecondary";
import Paragraph from "@/app/_components/Paragraph";
import Heading from "./Heading";

const caseStudies = [
  {
    title: "Preventing Costly Downtime",
    problem:
      "Routine plugin updates, break site layouts and contact forms, causing visitor frustration and lost leads.",
    solution:
      "Implemented staging environments, automated backups, and proactive compatibility checks before live deployment.",
    result:
      "Achieved a 99% uptime record across 11+ managed sites, eliminating emergency repair costs.",
  },
  {
    title: "Boosting E-Commerce Trust",
    problem:
      "Generic review displays and clunky third-party widgets erode shopper confidence during checkout.",
    solution:
      "Engineered custom, brand-matched UGC widgets, responsive review modules, and clean email templates.",
    result:
      "Seamlessly integrated social proof without slowing down page speed, earning Top Performer and Extra Mile awards.",
  },
];

export default function BusinessImpactSection() {
  return (
    <section
      id="business-impact"
      className="relative bg-(--bg-light-section) dark:bg-(--bg-dark-section)  transition duration-300"
    >
      <div className="max-w-7xl mx-auto py-20 md:py-30 px-4 md:px-8 lg:pb-32">
        {/* Problem -> Solution -> Result Case Study Cards */}
        <div id="how-i-help" className="scroll-mt-24">
          <div className="mb-10">
            <Heading as="h2">How I help your business</Heading>
            <Paragraph className="mt-6">
              Real technical problems solved—and the measurable impact delivered
              for clients and teams.
            </Paragraph>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-(--box-bg) shadow-(--box-shadow) transition duration-300"
              >
                <div>
                  <Heading
                    as="h3"
                    className="mb-4 pb-4 border-b border-zinc-100  dark:border-zinc-700/40"
                  >
                    {study.title}
                  </Heading>

                  {/* The Problem */}
                  <div className="mb-5">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-(--text-danger) mb-1.5 py-1.5 px-3 rounded-full bg-(--bg-danger) border border-danger-border w-fit">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>The Problem</span>
                    </div>
                    <p className="text-sm text-(--box-text) leading-relaxed">
                      {study.problem}
                    </p>
                  </div>

                  {/* My Solution */}
                  <div className="mb-5">
                    <div className="flex items-center  gap-2 text-xs font-semibold tracking-wider text-(--text-info) mb-1.5 py-1.5 px-3 rounded-full bg-(--bg-info) border border-info-border w-fit">
                      <Wrench className="w-3.5 h-3.5" />
                      <span>My Solution</span>
                    </div>
                    <p className="text-sm text-(--box-text) leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Business Result */}
                <div className="pt-4 border-t border-zinc-100  dark:border-zinc-700/40">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-(--text-success) mb-1.5 py-1.5 px-3 rounded-full bg-(--bg-success) border border-success-border w-fit">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Business Result</span>
                  </div>
                  <p className="text-sm text-(--box-text) leading-relaxed">
                    {study.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
