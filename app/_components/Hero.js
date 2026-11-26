"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { socialLinks } from "@/app/_data/heroContent";
import { AuroraBackground } from "@/app/_components/ui/AuroraBackground";
import Button from "@/app/_components/Button";
import Paragraph from "@/app/_components/Paragraph";
import Heading from "./Heading";
import {
  Server,
  CalendarCheck,
  TrendingUp,
  Award,
  AlertTriangle,
  Wrench,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

const metrics = [
  {
    value: "99%",
    label: "Uptime Across 11+ Sites",
    icon: <Server className="w-6 h-6 text-violet-500" />,
    link: "/timeline#cybermonx",
  },
  {
    value: "5+ Years",
    label: "Web & WordPress Experience",
    icon: <CalendarCheck className="w-6 h-6 text-violet-500" />,
    link: "/timeline",
  },
  {
    value: "Top 1–3",
    label: "Performer (12+ Months)",
    icon: <TrendingUp className="w-6 h-6 text-violet-500" />,
    link: "/achievements",
  },
  {
    value: "Extra Mile",
    label: "& WordPress Ace Awards",
    icon: <Award className="w-6 h-6 text-violet-500" />,
    link: "/achievements",
  },
];

export function Hero() {
  return (
    <AuroraBackground>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        id="about"
        className="relative flex flex-col gap-4 items-center justify-center px-4 pt-30 overflow-hidden"
      >
        <div className="flex justify-center items-center flex-col max-w-7xl text-center px-0 md:px-8 lg:px-10 mb-14">
          <Image
            src="https://res.cloudinary.com/kavin-crew/image/upload/v1768151509/portfolio-images/ChatGPT_Image_Jan_12_2026_12_30_15_AM_lfat2d.png"
            alt="Image of Kavin"
            className="block aspect-square object-cover h-20 w-20 rounded-full pointer-events-auto mb-5 mx-auto"
            width={160}
            height={160}
          />
          <Heading as="h1">
            I build{" "}
            <span className="text-(--text-light-purple) dark:text-(--text-dark-purple) ">
              fast, reliable websites
            </span>{" "}
            that turn visitors into customers—and keep them running without
            headaches.
          </Heading>
          <Paragraph className="mt-6">
            Hi, I&apos;m Kavin. I specialize in WordPress, Elementor, and custom
            front-end development—helping businesses redesign, optimize, fix
            layouts, and maintain 99% uptime so you can focus on growth.
          </Paragraph>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/#business-impact">
              See How I Help Businesses Grow <ArrowDown className="w-4 h-4" />
            </Button>
            <Button href="/#contact" variant="secondary">
              Let’s Work Together
            </Button>
          </div>
        </div>

        <div
          className="
        w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-(--bg-light-purple)/2
        dark:bg-white/3 dark:border dark:border-white/10 dark:backdrop-blur-sm mb-20
         shadow-md ring-1 shadow-zinc-800/5 ring-zinc-100 dark:ring-0 border border-transparent"
        >
          {metrics.map((metric, idx) => (
            <Link
              href={metric.link}
              key={idx}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-(--bg-light-purple)/4 dark:hover:bg-white/2 transition"
            >
              <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20 shrink-0">
                {metric.icon}
              </div>
              <div>
                <span className="text-body-lg font-bold text-(--text-light-grey-heading) dark:text-(--text-dark-grey-heading)">
                  {metric.value}
                </span>
                <div className="text-small text-slate-400">{metric.label}</div>
              </div>
            </Link>
          ))}
        </div>
      </motion.article>
    </AuroraBackground>
  );
}
