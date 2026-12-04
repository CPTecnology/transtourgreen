"use client";

import { motion } from "framer-motion";
import { Sparkles, MapPin, ShieldCheck, HeartHandshake } from "lucide-react";
import { useLocale } from "@/components/anguageProvider";

const advantages = {
  pt: [
    {
      icon: Sparkles,
      title: "Experiências personalizadas",
      description: "Cada passeio adapta-se ao seu ritmo e aos seus interesses.",
    },
    {
      icon: MapPin,
      title: "Conhecimento local",
      description:
        "Um guia nascido na ilha, com histórias que não estão nos livros.",
    },
    {
      icon: ShieldCheck,
      title: "Conforto e segurança",
      description: "Transporte cuidado e pontual, de dia e de noite.",
    },
    {
      icon: HeartHandshake,
      title: "Hospitalidade cabo-verdiana",
      description: "A morabeza de São Vicente em cada quilómetro.",
    },
  ],
  en: [
    {
      icon: Sparkles,
      title: "Personalized experiences",
      description: "Every tour is tailored to your pace and interests.",
    },
    {
      icon: MapPin,
      title: "Local knowledge",
      description:
        "A guide born on the island, with stories you won't find in books.",
    },
    {
      icon: ShieldCheck,
      title: "Comfort and safety",
      description: "Reliable, punctual transport, day and night.",
    },
    {
      icon: HeartHandshake,
      title: "Cape Verdean hospitality",
      description: "Experience São Vicente's morabeza at every turn.",
    },
  ],
};

export default function WhyChooseUs() {
  const locale = useLocale();
  const content =
    locale === "pt"
      ? {
          eyebrow: "Porquê nós",
          title: "Mais do que um tour,",
          highlight: "Uma ligação",
        }
      : {
          eyebrow: "Why choose us",
          title: "More than a tour,",
          highlight: "A connection",
        };

  return (
    <section className="relative isolate overflow-hidden bg-[#07543D] py-11 text-white sm:py-28 lg:py-20">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#19B866]/10 blur-[120px]" />

        <div className="absolute -left-32 bottom-0 h-[350px] w-[350px] rounded-full bg-[#19B866]/10 blur-[120px]" />

        {/* MOUNTAIN SILHOUETTE */}
        <svg
          className="absolute bottom-0 left-0 h-36 w-full text-[#033D2C] sm:h-48"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0 145 L185 65 L280 95 L400 42 L520 112 L660 48 L790 100 L920 55 L1050 110 L1190 70 L1320 95 L1440 45 L1440 180 L0 180 Z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-12">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 max-w-[1000px] lg:mb-10"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-1 w-10  bg-[#19B866]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B8E6C5]">
              {content.eyebrow}
            </span>
          </div>

          <h2 className="max-w-[850px] text-4xl font-bold leading-[1.12] tracking-[-0.055em] text-[#F5F7F2] sm:text-5xl lg:text-6xl">
            {content.title}

            <span className="ml-2 font-serif font-normal italic text-[#19B866]">
              {content.highlight}
            </span>
          </h2>
        </motion.div>

        {/* ADVANTAGES GRID */}
        <div className="mx-auto max-w-[1000px]">
          {/* MOBILE: HORIZONTAL CAROUSEL */}
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-5 scrollbar-hide sm:mx-0 sm:px-0 lg:hidden">
            {advantages[locale].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative min-h-[205px] w-[82%] min-w-[82%] snap-start overflow-hidden rounded-[25px] border border-white/[0.10] bg-white/[0.055] p-6 backdrop-blur-sm sm:w-[48%] sm:min-w-[48%]"
                >
                  <div className="mb-6 flex h-9 w-9 items-center justify-center text-[#19B866]">
                    <Icon size={35} strokeWidth={1.9} />
                  </div>

                  <h3 className="mb-2 text-lg font-bold leading-snug tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="text-[13px] leading-[1.6] text-white/65">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-6 h-[2px] w-16 bg-[#19B866]" />
                </motion.article>
              );
            })}
          </div>

          {/* DESKTOP: GRID */}
          <div className="hidden grid-cols-2 gap-4 lg:grid lg:grid-cols-4">
            {advantages[locale].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: index * 0.12 }}
                  whileHover={{ y: -7 }}
                  className="group relative min-h-[205px] overflow-hidden rounded-[25px] border border-white/[0.10] bg-white/[0.055] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#19B866]/40 hover:bg-white/[0.09]"
                >
                  <div className="mb-6 flex h-9 w-9 items-center justify-center text-[#19B866] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon size={35} strokeWidth={1.9} />
                  </div>

                  <h3 className="mb-2 text-lg font-bold leading-snug tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="text-[13px] leading-[1.6] text-white/65">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-6 h-[2px] w-0 bg-[#19B866] transition-all duration-500 group-hover:w-16" />
                </motion.article>
              );
            })}
          </div>

          {/* MOBILE INDICATOR */}
          <p className="mt-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-white/85 lg:hidden">
            {locale === "pt" ? "Deslize para descobrir" : "Swipe to discover"} →
          </p>
        </div>
      </div>
    </section>
  );
}
