"use client";

import React from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Settings,
  CloudUpload,
  Rocket,
  ShoppingCart,
  Star,
  Quote,
  Trophy,
  CheckCircle2,
  Monitor,
  Smartphone,
  PanelsTopLeft,
  Code2,
  ArrowRight,
} from "lucide-react";
import Heading from "@/app/_components/Heading";
import Paragraph from "@/app/_components/Paragraph";
import Button from "@/app/_components/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const caseStudies = [
  {
    number: "01",
    category: "WEBSITE MANAGEMENT",
    title: "Preventing Costly Downtime",
    problem:
      "Routine plugin updates break site layouts and contact forms, causing visitor frustration and lost leads.",
    solution:
      "Implemented staging environments, automated backups, and proactive compatibility checks before live deployment.",
    result:
      "Achieved a 99% uptime record across 11+ managed sites, eliminating emergency repair costs.",
    link: "/timeline#cybermonx",
    design: "BusinessCard",
  },
  {
    number: "02",
    category: "E-COMMERCE",
    title: "Boosting E-Commerce Trust",
    problem:
      "Generic review displays and clunky third-party widgets erode shopper confidence during checkout.",
    solution: `Custom UGC widgets · Responsive reviews · Branded email templates`,
    result:
      "Seamlessly integrated social proof without slowing down page speed, earning Top Performer and Extra Mile awards.",
    link: "/timeline#yotpo",
    design: "BusinessCard",
  },
  {
    number: "03",
    category: "WEBSITE CREATION",
    title: "Building Websites That Represent Your Brand",
    problem:
      "An outdated website or no online presence can make it harder for customers to understand and trust your business.",
    solution:
      "Built responsive WordPress websites using Elementor, custom styling, and thoughtful page structures tailored to business needs.",
    result:
      "A professional online presence that communicates your brand, showcases your services, and gives visitors a clear path to connect.",
    link: "/timeline#freelance",
    design: "websiteCreationVisual",
  },
  {
    number: "04",
    category: "DESIGN-TO-WORDPRESS",
    title: "Turning Designs Into Functional Websites",
    problem:
      "Already have a design? I turn approved layouts and design references into fully functional WordPress websites.",
    solution:
      "Translated visual designs into responsive Elementor pages using custom CSS, JavaScript, and WordPress customization.",
    result:
      "A responsive, maintainable WordPress website that brings your approved design to life across desktop, tablet, and mobile.",
    link: "/timeline#proweaver",
    design: "designToWordPressVisual",
  },
];

function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-purple-200/70 bg-purple-100/70 px-5 py-2 text-[11px] font-medium tracking-[0.2em] text-purple-900 dark:border-purple-400/20 dark:bg-purple-400/10 dark:text-purple-300">
      {children}
    </span>
  );
}

function WorkflowVisual() {
  const steps = [
    { label: "Stage", Icon: Settings },
    { label: "Back Up", Icon: CloudUpload },
    { label: "Deploy", Icon: Rocket },
  ];

  return (
    <div className="my-8 flex items-center justify-between gap-2 px-2 sm:px-8">
      {steps.map(({ label, Icon }, index) => (
        <React.Fragment key={label}>
          <div className="flex flex-col items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-md border border-purple-100 bg-purple-50 text-purple-800 transition-all duration-300 group-hover:scale-105 group-hover:bg-(--icon-bg) group-hover:text-(--icon-primary) dark:border-purple-400/20 dark:bg-zinc-800 dark:text-purple-300">
              <Icon size={20} strokeWidth={1.8} />
            </div>
            <span className="text-extra-sm tracking-widest">{label}</span>
          </div>

          {index !== steps.length - 1 && (
            <div className="mb-6 h-px flex-1 bg-purple-300 dark:bg-purple-400/30" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function UptimeMetric() {
  return (
    <div className="relative mt-auto overflow-hidden rounded-2xl border border-zinc-100  dark:border-zinc-700/40 bg-linear-to-br from-purple-100 via-purple-50 to-white p-5  dark:from-purple-400/15 dark:via-purple-400/5 dark:to-zinc-900 sm:p-6">
      <ArrowUpRight className="absolute right-5 top-5 size-5 text-purple-500/50" />

      <div className="relative flex items-center gap-4 sm:gap-6">
        <div className="flex items-baseline">
          <span className="text-6xl font-bold tracking-tight text-purple-900 dark:text-purple-300 sm:text-7xl">
            99
          </span>
          <span className="text-3xl text-purple-800 dark:text-purple-300">
            %
          </span>
        </div>

        <div className="h-16 w-px bg-purple-300 dark:bg-purple-400/30" />

        <div>
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">
            Uptime across
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            11+ managed sites
          </p>
        </div>
      </div>

      <ArrowUp
        className="absolute -bottom-5 right-8 size-16 rotate-45 text-purple-400/20"
        strokeWidth={1.2}
      />
    </div>
  );
}

function ReviewVisual() {
  return (
    <div className="relative my-8 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm dark:border-purple-400/15 dark:bg-zinc-800/70 sm:p-6">
      <div className="flex items-center gap-3">
        <Quote className="size-9 fill-purple-500 text-purple-500" />

        <div className="flex gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="size-5 fill-current" strokeWidth={1} />
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-2 pl-10 pr-2">
        <div className="h-2.5 w-[90%] rounded-full bg-zinc-200 dark:bg-zinc-600" />
        <div className="h-2.5 w-[75%] rounded-full bg-zinc-100 dark:bg-zinc-700" />
      </div>

      <div className="absolute -right-1 -top-4 flex size-16 rotate-6 items-center justify-center rounded-xl border text-(--icon-primary) transition-all duration-300 group-hover:scale-105 group-hover:bg-(--icon-bg) group-hover:text-(--icon-primary) border-purple-100 bg-purple-50 dark:border-purple-400/20 dark:bg-zinc-800 dark:text-purple-300 sm:-right-3 sm:size-20">
        <ShoppingCart size={32} strokeWidth={1.6} />
      </div>
    </div>
  );
}

function WebsiteCreationVisual() {
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-purple-100 bg-purple-50/60 p-4 dark:border-purple-400/15 dark:bg-purple-400/5 sm:p-5">
      <div className="flex items-center gap-2 border-b border-purple-200/60 pb-3 dark:border-purple-400/15">
        <span className="size-2 rounded-full bg-red-400" />
        <span className="size-2 rounded-full bg-amber-400" />
        <span className="size-2 rounded-full bg-emerald-400" />
        <div className="ml-3 h-2 w-28 rounded-full bg-purple-200 dark:bg-purple-400/20" />
      </div>

      <div className="flex items-end gap-3 pt-5">
        <div className="flex-1 overflow-hidden rounded-lg border border-purple-100 bg-white p-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-3 flex items-center justify-between">
            <div className="h-2 w-16 rounded-full bg-purple-300" />
            <div className="h-2 w-8 rounded-full bg-zinc-200 dark:bg-zinc-600" />
          </div>

          <div className="rounded-md bg-purple-100 p-4 dark:bg-purple-400/10">
            <div className="h-3 w-3/4 rounded-full bg-purple-500/70" />
            <div className="mt-2 h-2 w-full rounded-full bg-purple-300/60" />
            <div className="mt-1 h-2 w-2/3 rounded-full bg-purple-300/60" />
            <div className="mt-4 h-5 w-16 rounded-md bg-purple-600" />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-8 rounded bg-zinc-100 dark:bg-zinc-700" />
            <div className="h-8 rounded bg-zinc-100 dark:bg-zinc-700" />
            <div className="h-8 rounded bg-zinc-100 dark:bg-zinc-700" />
          </div>
        </div>

        <div className="w-14 shrink-0 rounded-xl border-2 border-purple-200 bg-white p-1.5 shadow-md dark:border-purple-400/30 dark:bg-zinc-800">
          <div className="mb-2 h-1 w-5 rounded-full bg-zinc-300" />
          <div className="rounded-md bg-purple-100 p-2 dark:bg-purple-400/10">
            <div className="h-2 w-full rounded-full bg-purple-500/70" />
            <div className="mt-2 h-2 w-3/4 rounded-full bg-purple-300" />
            <div className="mt-3 h-5 rounded bg-purple-500" />
          </div>
          <div className="mt-2 h-5 rounded bg-zinc-100 dark:bg-zinc-700" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-purple-800 dark:text-purple-300">
        <Monitor size={15} />
        <span>DESKTOP</span>
        <span className="mx-2 text-purple-300">/</span>
        <Smartphone size={14} />
        <span>MOBILE READY</span>
      </div>
    </div>
  );
}

function DesignToWordPressVisual() {
  const steps = [
    { label: "Design", Icon: PanelsTopLeft },
    { label: "Build", Icon: Code2 },
    { label: "Responsive", Icon: Smartphone },
  ];

  return (
    <div className="my-8 rounded-2xl border border-purple-100 bg-white p-5 dark:border-purple-400/15 dark:bg-purple-400/5 sm:p-6">
      <div className="my-8 flex items-center justify-between gap-2 px-2 sm:px-8">
        {steps.map(({ label, Icon }, index) => (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-md border border-purple-100 bg-purple-50 text-purple-800 transition-all duration-300 group-hover:scale-105 group-hover:bg-(--icon-bg) group-hover:text-(--icon-primary) dark:border-purple-400/20 dark:bg-zinc-800 dark:text-purple-300">
                <Icon size={20} strokeWidth={1.8} />
              </div>
              <span className="text-extra-sm tracking-widest">{label}</span>
            </div>

            {index !== steps.length - 1 && (
              <div className="mb-6 h-px flex-1 bg-purple-300 dark:bg-purple-400/30" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-purple-100 bg-white/80 p-3 text-center dark:border-purple-400/15 dark:bg-zinc-800/70">
        <p className="text-xs font-medium text-purple-900 dark:text-purple-300">
          Your design, brought to life.
        </p>
      </div>
    </div>
  );
}

function AdditionalServiceCard({
  number,
  category,
  title,
  description,
  solution,
  visual,
  result,
  link,
}) {
  return (
    <Link href={link}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-[0_8px_30px_rgba(30,20,50,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(80,40,150,0.10)] dark:border-zinc-700/60 dark:bg-zinc-900/80 sm:p-8">
        <div className="mb-5">
          <SectionLabel>
            {number} / {category}
          </SectionLabel>
        </div>

        <div className="flex items-start justify-between gap-3">
          <Heading as="h3" className="max-w-120">
            {title}
          </Heading>

          <ArrowUpRight className="mt-1 size-6 shrink-0 text-purple-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-purple-400" />
        </div>

        <Paragraph className="mt-4 mb-0! text-small leading-7 max-w-120">
          {description}
        </Paragraph>

        {visual}

        <div className="mb-6 flex items-start gap-3">
          <CheckCircle2
            className="mt-1.5 shrink-0 text-purple-600 dark:text-purple-400"
            size={17}
          />

          <Paragraph className="mb-0! text-small leading-7">
            {solution}
          </Paragraph>
        </div>
      </article>
    </Link>
  );
}

function BusinessCard({ study, index, link }) {
  const isWebsite = index === 0;

  return (
    <Link href={link}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-[0_8px_30px_rgba(30,20,50,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(80,40,150,0.10)] dark:border-zinc-700/60 dark:bg-zinc-900/80 sm:p-8">
        {/* Category */}
        <div className="mb-5">
          <SectionLabel>
            {study.number} / {study.category}
          </SectionLabel>
        </div>

        {/* Heading */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-fs-h3 font-semibold tracking-tight leading-tight text-(--color-heading) max-w-120">
            {study.title}
          </h3>

          <ArrowUpRight className="mt-1 size-6 shrink-0 text-purple-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-purple-400" />
        </div>

        {/* Problem */}
        <Paragraph className="mt-4 mb-0! max-w-120 text-small leading-7">
          {study.problem}
        </Paragraph>

        {/* Visual */}
        {isWebsite ? <WorkflowVisual /> : <ReviewVisual />}

        {/* Solution */}
        <div className="mb-6 flex items-start gap-3">
          <div className="mt-1.5 flex shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700 dark:bg-purple-400/15 dark:text-purple-300">
            <CheckCircle2 size={17} />
          </div>

          <Paragraph className="text-small leading-7 mb-0!">
            {study.solution}
          </Paragraph>
        </div>

        {/* Result */}
        {isWebsite ? (
          <UptimeMetric />
        ) : (
          <div className="mt-auto border-t border-zinc-100  dark:border-zinc-700/40">
            <div className="mt-4 flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-purple-100 bg-purple-50 text-purple-800 dark:border-purple-400/15 dark:bg-purple-400/10 dark:text-purple-300">
                <Trophy size={27} strokeWidth={1.7} />
              </div>

              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  Top Performer + Extra Mile
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Recognition and awards
                </p>
              </div>
            </div>
          </div>
        )}
      </article>
    </Link>
  );
}

export default function BusinessImpactSection() {
  useGSAP(() => {
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#how-i-help",
        start: "top center",
      },
    });

    scrollTimeline.from(
      ".cards div",
      {
        opacity: 0,
        duration: 1,
        ease: "power1.inOut",
        stagger: 0.02,
      },
      "-=0.05",
    );
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        delay: 0.3,
        duration: 0.8,
        ease: "easeInOut",
      }}
      id="business-impact"
      className="relative isolate overflow-hidden bg-page py-20 transition-colors duration-300 md:py-30 scroll-mt-10"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        <div id="how-i-help" className="scroll-mt-24">
          {/* Section heading */}
          <div className="mx-auto mb-12 md:mb-16">
            <Heading as="h2">How I help your business</Heading>
            <Paragraph className="mt-6">
              Real technical problems solved—and the measurable impact delivered
              for clients and teams.
            </Paragraph>
          </div>

          {/* Case studies */}
          <div className="cards grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
            {caseStudies.map((study, index) => (
              <div key={study.number}>
                {study.design === "BusinessCard" ? (
                  <BusinessCard study={study} index={index} link={study.link} />
                ) : (
                  <AdditionalServiceCard
                    visual={
                      study.design === "websiteCreationVisual" ? (
                        <WebsiteCreationVisual />
                      ) : (
                        <DesignToWordPressVisual />
                      )
                    }
                    number={study.number}
                    category={study.category}
                    title={study.title}
                    description={study.problem}
                    solution={study.solution}
                    result={study.result}
                    link={study.link}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
