
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { useLocale } from "@/components/anguageProvider";

const translations = {
  pt: {
    title: "A sua próxima aventura",
    highlight: "começa aqui",
    description:
      "Deixe-nos ajudar a descobrir São Vicente ao seu ritmo.",
    contact: "Reservar agora",
    experiences: "Ver experiências",
    imageAlt: "Vista panorâmica da cidade de Mindelo, São Vicente",
  },
  en: {
    title: "Your next adventure",
    highlight: "starts here",
    description:
      "Let us help you discover São Vicente at your own pace.",
    contact: "Reserve now",
    experiences: "Explore experiences",
    imageAlt: "Panoramic view of Mindelo, São Vicente",
  },
};

export default function FinalCTA() {
  const locale = useLocale();
  const content = translations[locale];

  const whatsappMessage =
    locale === "pt"
      ? "Olá José! Gostaria de obter informações sobre os vossos passeios e experiências em Cabo Verde."
      : "Hello José! I would like to know more about your tours and experiences in Cape Verde.";

  const whatsappLink = `https://wa.me/2389940171?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="adventure-cta"
      className="relative isolate flex min-h-[280px] items-center justify-center overflow-hidden bg-[#030C08] py-20 sm:min-h-[340px] lg:min-h-[390px]"
    >
      {/* BACKGROUND IMAGE */}
      <Image
        src="/images/img3.jpg"
        alt={content.imageAlt}
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#020A06]/65" />

      {/* GRADIENT */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020A06]/50 via-transparent to-[#020A06]/50" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mx-auto w-full max-w-3xl px-6 text-center"
      >
        {/* TITLE */}
        <h2 className="text-3xl font-bold tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
          {content.title}
        </h2>

        {/* HIGHLIGHT */}
        <p className="mt-[-2px] font-serif text-4xl italic text-[#19B866] sm:text-5xl">
          {content.highlight}
        </p>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-white/85 sm:text-base">
          {content.description}
        </p>

        {/* BUTTONS */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">

          <Link
            href="/reservar"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#19B866] px-7 text-xs font-bold text-[#03140C] transition-all duration-300 hover:-translate-y-1 hover:bg-[#35D481] hover:shadow-lg hover:shadow-[#19B866]/30"
          >
            {content.contact}

            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="#experiences"
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/40 bg-black/20 px-7 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#19B866] hover:bg-[#19B866] hover:text-[#03140C]"
          >
            <Compass size={14} />

            {content.experiences}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
