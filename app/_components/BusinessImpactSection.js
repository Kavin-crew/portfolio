import React from "react";
import { AlertTriangle, Wrench, CheckCircle2 } from "lucide-react";
import HeadingSecondary from "@/app/_components/HeadingSecondary";
import Paragraph from "@/app/_components/Paragraph";

const caseStudies = [
  {
    title: "Preventing Costly Downtime",
    problem:
      "Routine plugin updates break site layouts and mobile menus, causing visitor frustration and lost leads.",
    solution:
      "Implemented staging environments, automated backups, and proactive compatibility checks before live deployment.",
    result:
      "Achieved a 99% uptime record across 11+ managed sites, eliminating emergency repair costs.",
  },
  {
    title: "Speed & Mobile Conversion",
    problem:
      "Slow-loading pages and rigid mobile layouts cause high bounce rates and missed customer inquiries.",
    solution:
      "Audited Core Web Vitals, compressed oversized media, cleaned up script bloat, and implemented fluid responsive units.",
    result:
      "Delivered faster load times and passed mobile usability checks, improving visitor engagement and conversion readiness.",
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
      className="relative bg-(--bg-light-section) dark:bg-(--bg-dark-section) mx-auto pb-32 pt-32 px-4 md:px-8 lg:pb-32 transition duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Problem -> Solution -> Result Case Study Cards */}
        <div id="how-i-help" className="scroll-mt-24">
          <div className="mb-10">
            <HeadingSecondary>How I help your business</HeadingSecondary>
            <Paragraph>
              Real technical problems solved—and the measurable impact delivered
              for clients and teams.
            </Paragraph>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl dark:border dark:border-white/10 dark:backdrop-blur-sm ring-1 shadow-zinc-800/5 ring-zinc-100 dark:ring-0 border border-transparent transition duration-300 shadow-lg"
              >
                <div>
                  <h3 className="text-xl font-semibold text-(--text-light-grey-heading) dark:text-(--text-dark-grey-heading) pb-4 mb-5 border-b border-zinc-200/40">
                    {study.title}
                  </h3>

                  {/* The Problem */}
                  <div className="mb-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-400 mb-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>The Problem</span>
                    </div>
                    <p className="text-sm text-(--text-light-grey) dark:text-(--text-dark-grey) leading-relaxed">
                      {study.problem}
                    </p>
                  </div>

                  {/* My Solution */}
                  <div className="mb-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1.5">
                      <Wrench className="w-3.5 h-3.5" />
                      <span>My Solution</span>
                    </div>
                    <p className="text-sm text-(--text-light-grey) dark:text-(--text-dark-grey) leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Business Result */}
                <div className="pt-4 border-t border-zinc-200/40">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Business Result</span>
                  </div>
                  <p className="text-sm text-(--text-light-grey) dark:text-(--text-dark-grey) font-medium leading-relaxed">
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
