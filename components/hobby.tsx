"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import SectionHeading from "./section-heading";
import { hobbyData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Hobby() {
  const { ref } = useSectionInView("Hobby", 0.5);

  return (
    <section
      id="hobby"
      ref={ref}
      className="mb-28 w-full max-w-[42rem] scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>Hobby projects</SectionHeading>

      <div className="space-y-4">
        {hobbyData.map((item) => (
          <motion.article
            key={item.slug}
            className="rounded-2xl border border-black/10 bg-white/80 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-white/10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
              {item.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white dark:text-white/70"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                            {item.pageUrl && (
                <Link
                  href={item.pageUrl}
                  className="group flex items-center gap-2 rounded-full bg-gray-900 px-6 py-2.5 text-white transition hover:scale-105 dark:bg-white dark:text-gray-900"
                >
                  Explore
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              )}
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="borderBlack flex items-center gap-2 rounded-full bg-white px-6 py-2.5 transition hover:scale-105 dark:bg-white/10"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}