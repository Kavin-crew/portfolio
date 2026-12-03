"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { timelineData } from "@/app/_data/timelineContent";
import HeadingSecondary from "@/app/_components/HeadingSecondary";
import Paragraph from "@/app/_components/Paragraph";

export const Timeline = () => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 95%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section
      className="w-full bg-white dark:bg-neutral-950 md:px-10 overflow-hidden"
      id="timeline"
      ref={containerRef}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
      >
        <div className="max-w-360 mx-auto pb-12 pt-32 px-4 md:px-8">
          <h1 className="mb-8 text-2xl font-bold text-zinc-800 md:text-3xl dark:text-zinc-100">
            A Timeline of Growth
          </h1>
          <Paragraph className="mt-6 mb-0 max-w-4xl">
            Every role, project, and challenge has been an opportunity to learn,
            build, and improve. Explore my journey as a Web Developer, from
            creating responsive web experiences to solving technical challenges
            and delivering meaningful solutions for businesses.
          </Paragraph>
        </div>

        <div ref={ref} className="relative max-w-360 mx-auto pb-20 lg:pb-32">
          {timelineData.map((item, index) => (
            <div
              key={index}
              className="flex justify-start pt-10 md:pt-40 md:gap-10"
            >
              <div className="sticky flex flex-col md:flex-row z-10 items-center top-40 self-start max-w-xs lg:max-w-xs md:w-full">
                <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
                </div>
                {/* desktop */}
                <span className="hidden md:block text-lg md:pl-20 font-bold text-zinc-700 dark:text-zinc-200 ">
                  {item.title}
                </span>
              </div>

              <div className="relative pl-20 pr-4 md:pl-4 w-full">
                {/* mobile */}
                <span className="md:hidden block text-lg mb-4 text-left font-bold text-zinc-700 dark:text-zinc-200 ">
                  {item.title}
                </span>
                {item.content}{" "}
              </div>
            </div>
          ))}
          <div
            style={{
              height: height + "px",
            }}
            className="absolute md:left-8 left-8 top-0 overflow-hidden w-0.5 bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-0% via-neutral-200 dark:via-neutral-700 to-transparent to-99%  mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
          >
            <motion.div
              style={{
                height: heightTransform,
                opacity: opacityTransform,
              }}
              className="absolute inset-x-0 top-0  w-0.5 bg-linear-to-t from-purple-500 via-blue-500 to-transparent from-0% via-10% rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
