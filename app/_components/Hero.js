"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { socialLinks } from "@/app/_data/heroContent";
import { AuroraBackground } from "@/app/_components/ui/AuroraBackground";
import Button from "@/app/_components/Button";
import Paragraph from "@/app/_components/Paragraph";
import Heading from "@/app/_components/Heading";
import { Server, CalendarCheck, TrendingUp, Award } from "lucide-react";

// const iconProperties = "w-5 h-5 text-(--icon-primary)";
const iconProperties = "w-3.5 h-3.5 text-(--icon-primary)";

const metrics = [
  {
    value: "99%",
    label: "Uptime Across 11+ Sites",
    icon: <Server className={iconProperties} />,
    link: "/timeline#cybermonx",
  },
  {
    value: "5+ Years",
    label: "Web & WordPress Experience",
    icon: <CalendarCheck className={iconProperties} />,
    link: "/timeline",
  },
  {
    value: "Top 1–3",
    label: "Performer (12+ Months)",
    icon: <TrendingUp className={iconProperties} />,
    link: "/achievements",
  },
  {
    value: "Extra Mile",
    label: "& WordPress Ace Awards",
    icon: <Award className={iconProperties} />,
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
        className="relative flex flex-col gap-4 items-center justify-center px-4 lg:px-7 py-20 lg:py-30 overflow-hidden max-w-7xl"
      >
        <div className="flex justify-center items-center flex-col text-center px-0 md:px-8 lg:px-10 mb-14">
          <Image
            src="https://res.cloudinary.com/kavin-crew/image/upload/v1795916525/portfolio-images/Portrait-image-of-Kavin-Abregana-in-purple-background_asqkts.webp"
            alt="Portrait image of Kavin Abregana in purple background"
            className="block aspect-square object-cover h-20 w-20 rounded-full pointer-events-auto mb-5 mx-auto"
            width={160}
            height={160}
          />
          <Heading as="h1">
            Your website should{" "}
            <span className="text-(--color-accent)">bring you customers</span> —
            not technical headaches.
          </Heading>
          <Paragraph className="mt-6">
            Hi, I&apos;m Kavin. Backed by 5+ years of experience and 12+ Top
            Performer awards, I help businesses build fast WordPress and
            Elementor websites, resolve stubborn layout bugs, and maintain 99%
            uptime—delivering measurable speed and growth from day one.
          </Paragraph>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="mailto:abreganakavin@gmail.com?subject=Project%discussion">
              Let&apos;s discuss your project
            </Button>
            <Button
              href="mailto:abreganakavin@gmail.com?subject=WordPress%20test%20project"
              variant="secondary"
            >
              Send me a trial project
            </Button>
          </div>
        </div>

        <div className="w-full flex justify-center gap-8 flex-wrap">
          {metrics.map((metric, idx) => (
            <Link
              href={metric.link}
              key={idx}
              className="flex items-center gap-2 transition"
            >
              <div className="shrink-0">{metric.icon}</div>
              <div className="flex flex-col leading-snug">
                <span className="text-extra-sm">
                  {metric.value} {metric.label}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* <div className="w-full flex justify-center gap-8 flex-wrap md:max-w-3xl">
          {metrics.map((metric, idx) => (
            <Link
              href={metric.link}
              key={idx}
              className="flex items-center gap-3 transition w-full md:w-5/12"
            >
              <div className="p-1.5 rounded-lg bg-(--icon-bg) border border-(--icon-border) shrink-0">
                {metric.icon}
              </div>
              <div className="flex flex-col leading-snug">
                <span className="text-extra-sm">{metric.value}</span>
                <span className="text-extra-sm">{metric.label}</span>
              </div>
            </Link>
          ))}
        </div> */}

        {/* <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-3 rounded-2xl bg-(--box-bg) shadow-(--box-shadow)">
          {metrics.map((metric, idx) => (
            <Link
              href={metric.link}
              key={idx}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#C4AEFF]/40 dark:hover:bg-(--icon-bg)/70 transition"
            >
              <div className="p-2 rounded-lg bg-(--icon-bg) border border-(--icon-border) shrink-0">
                {metric.icon}
              </div>
              <div>
                <span className="text-small font-semibold text-(--color-heading)">
                  {metric.value}
                </span>
                <div className="text-extra-sm">{metric.label}</div>
              </div>
            </Link>
          ))}
        </div> */}
      </motion.article>
    </AuroraBackground>
  );
}
