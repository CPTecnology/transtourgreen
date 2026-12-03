"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Experience, Locale } from "@/data/experiences";

interface ExperienceCardProps {
  experience: Experience;
  index?: number;
  locale?: Locale;
}

export default function ExperienceCard({
  experience,
  index = 0,
  locale = "pt",
}: ExperienceCardProps) {
  const content =
    locale === "en"
      ? { ...experience.en, price: experience.en.price }
      : experience;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="group relative h-[410px] min-w-0 overflow-hidden rounded-[28px] bg-[#071C14] shadow-[0_15px_30px_rgba(0,0,0,0.13)] sm:h-[420px]"
    >
      {/* IMAGE */}
      <Image
        src={experience.image}
        alt={content.imageAlt}
        fill
        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* IMAGE OVERLAYS */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#030C08]/95" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030C08]/65 via-transparent to-transparent opacity-80" />

      {/* CATEGORY */}
      <div className="absolute left-4 top-4 z-10">
        <span className="rounded-full border border-white/10 bg-[#061A13]/75 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
          {content.category}
        </span>
      </div>

      {/* NUMBER */}
      <span className="absolute right-5 top-5 z-10 text-sm font-semibold text-white/80">
        {experience.number}
      </span>

      {/* CARD CONTENT */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
        {/* DURATION */}
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#35D481]">
          <Clock3 size={14} />
          {content.duration}
        </div>

        {/* TITLE */}
        <h3 className="text-xl font-bold leading-tight tracking-tight text-white sm:text-[22px]">
          {content.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-2 min-h-[42px] text-sm leading-5 text-white/70">
          {content.description}
        </p>

        {/* DIVIDER */}
        <div className="my-4 h-px bg-white/15" />

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between gap-3">
          <p className="max-w-[105px] text-xs font-semibold leading-5 text-[#B8E6C5]">
            {content.price}
          </p>

          <Link
            href={`/experiences/${experience.slug}`}
            aria-label={`${locale === "en" ? "View experience" : "Ver experiência"}: ${content.title}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#19B866] px-4 text-xs font-bold text-[#03140C] transition hover:bg-[#35D481]"
          >
            {locale === "en" ? "View experience" : "Ver experiência"}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
