
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import ExperienceCard from "../experiences/ExperienceCard";
import { experiences, type Locale } from "@/data/experiences";
import { useLocale } from "@/components/anguageProvider";

const content = {
  pt: {
    eyebrow: "Experiências",
    title: "Explore as nossas",
    highlight: "experiências",
    button: "Reservar experiência",
    swipe: "Deslize para descobrir",
  },
  en: {
    eyebrow: "Experiences",
    title: "Explore our",
    highlight: "experiences",
    button: "Book an experience",
    swipe: "Swipe to discover",
  },
};

export default function FeaturedExperiences() {
  const locale: Locale = useLocale();
  const t = content[locale];

  return (
    <section
      id="experiences"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className=" flex flex-col justify-between gap-8 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="h-px w-10 bg-[#008C57]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
                {t.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl font-bold leading-[1.08] tracking-[-0.055em] text-[#071C14] sm:text-5xl lg:text-6xl"
            >
              {t.title}

              <span className="mt-1 block font-serif text-[1.05em] font-normal italic tracking-[-0.04em] text-[#008C57]">
                {t.highlight}
              </span>
            </motion.h2>
          </div>

          {/* BOOKING LINK */}
          <Link
            href="#contact"
            className="group inline-flex items-center gap-3 self-start pb-2 text-sm font-semibold text-[#008C57] transition-colors hover:text-[#19B866] sm:self-auto"
          >
            {t.button}

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

  <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="-mx-5 flex w-[calc(100%+2.5rem)] snap-x mt-10 snap-proximity scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 pb-6 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [touch-action:pan-x_pan-y] [&_a]:[-webkit-user-drag:none] [&_img]:pointer-events-none sm:-mx-8 sm:w-[calc(100%+4rem)] sm:scroll-px-8 sm:gap-5 sm:px-8 lg:hidden"
        >
          {experiences.map((experience, index) => (
            <div
              key={experience.id}
              className="w-[88%] shrink-0 snap-start sm:w-[48%]"
            >
              <ExperienceCard
                experience={experience}
                index={index}
                locale={locale}
              />
            </div>
          ))}
        </motion.div>


        {/* DESKTOP GRID */}
        <div className="hidden grid-cols-2 gap-7 sm:grid-cols-2 lg:grid lg:grid-cols-4 lg:items-start lg:gap-6">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className={
                index % 2 === 1
                  ? "lg:pt-12"
                  : "lg:pt-0"
              }
            >
              <ExperienceCard
                experience={experience}
                index={index}
                locale={locale}
              />
            </motion.div>
          ))}
        </div>

        {/* SWIPE INDICATOR */}
        <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#008C57] lg:hidden">
          → {t.swipe} →
        </p>

      </div>
    </section>
  );
}
