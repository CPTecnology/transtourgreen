
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import { useLocale } from "@/components/anguageProvider";

export default function AboutPreview() {
  const locale = useLocale();
  const content =
    locale === "pt"
      ? {
          guide: "O seu guia em São Vicente",
          eyebrow: "Sobre nós",
          title: "São Vicente",
          highlight: "ao seu ritmo.",
          description:
            "A Trans Tour Green Monte nasceu da paixão do José Mindelo pela sua ilha. Passeios guiados, transfers e experiências pensadas para mostrar o melhor de São Vicente e Santo Antão — com conforto, confiança e a verdadeira hospitalidade cabo-verdiana.",
          mission: "A nossa missão",
          missionText:
            "Proporcionar experiências turísticas autênticas e memoráveis, através de passeios personalizados, transporte seguro e atendimento próximo, valorizando a cultura, a natureza e a hospitalidade de Cabo Verde.",
          vision: "A nossa visão",
          visionText:
            "Ser uma referência no turismo local em Cabo Verde, reconhecida pela qualidade dos serviços, profissionalismo e capacidade de proporcionar experiências únicas aos visitantes.",
          more: "Ler mais",
          less: "Mostrar menos",
          imageAlt: "José Mindelo junto ao veículo da Trans Tour Green Monte",
        }
      : {
          guide: "Your guide in São Vicente",
          eyebrow: "About us",
          title: "São Vicente",
          highlight: "at your own pace.",
          description:
            "Trans Tour Green Monte was born from José Mindelo's passion for his island. Our guided tours, transfers and experiences are designed to showcase the best of São Vicente and Santo Antão—with comfort, trust and genuine Cape Verdean hospitality.",
          mission: "Our mission",
          missionText:
            "To provide authentic, memorable travel experiences through personalized tours, safe transportation and friendly service, celebrating the culture, nature and hospitality of Cape Verde.",
          vision: "Our vision",
          visionText:
            "To become a leading local tourism provider in Cape Verde, recognized for quality, professionalism and the ability to create unique experiences for visitors.",
          more: "Read more",
          less: "Show less",
          imageAlt: "José Mindelo beside a Trans Tour Green Monte vehicle",
        };

  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="sobre-nos"
      className="relative overflow-hidden bg-[#F5F7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-14">

        {/* IMAGE AREA */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto w-full max-w-[520px] pb-5 sm:pb-6"
        >
          {/* IMAGE CONTAINER */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] bg-[#E8EDE6] sm:rounded-[32px]">

            <Image
              src="/images/222.jpg"
              alt={content.imageAlt}
              fill
              priority={false}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 520px"
              className="object-contain object-center"
            />

            {/* SUBTLE OVERLAY */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
          </div>

          {/* GUIDE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: 0.2,
            }}
            className="absolute -bottom-1 right-2 z-10 rounded-[22px] bg-[#030C08] px-6 py-4 shadow-[0_12px_35px_rgba(0,0,0,0.18)] sm:right-[-15px] sm:px-7 sm:py-5"
          >
            <p className="font-serif text-xl italic text-[#19B866] sm:text-2xl">
              José Mindelo
            </p>

            <p className="mt-1 text-[11px] font-medium text-white/65 sm:text-xs">
              {content.guide}
            </p>
          </motion.div>
        </motion.div>

        {/* CONTENT AREA */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full max-w-[680px] lg:ml-auto"
        >

          {/* SECTION LABEL */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-9 bg-[#008C57]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
              {content.eyebrow}
            </span>
          </div>

          {/* TITLE */}
          <h2 className="text-4xl font-bold leading-[1.12] tracking-[-0.055em] text-[#071C14] sm:text-5xl xl:text-[58px]">
            {content.title}{" "}
            <span className="font-serif font-normal italic text-[#008C57]">
              {content.highlight}
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-7 text-[15px] leading-8 text-[#526259] sm:text-base lg:text-[17px]">
            {content.description}
          </p>

          

          {/* MISSION & VISION */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id="about-details"
                key="about-details"
                initial={{
                  opacity: 0,
                  height: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                  y: 10,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  ease: "easeInOut",
                }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 gap-4 pt-8 sm:grid-cols-2">

                  {/* MISSION */}
                  <div className="rounded-[22px] border border-[#008C57]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#071C14]/5">
                    

                    <h3 className="text-lg font-bold text-[#071C14]">
                      {content.mission}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#65736A]">
                      {content.missionText}
                    </p>
                  </div>

                  {/* VISION */}
                  <div className="rounded-[22px] border border-[#008C57]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#071C14]/5">
                   

                    <h3 className="text-lg font-bold text-[#071C14]">
                      {content.vision}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#65736A]">
                      {content.visionText}
                    </p>
                  </div>

                </div>
              </motion.div>
            )}

            {/* EXPAND BUTTON */}
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
            aria-controls="about-details"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#030C08] px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#008C57] hover:shadow-lg hover:shadow-[#008C57]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008C57] focus-visible:ring-offset-4"
          >
            {expanded ? content.less : content.more}

            {expanded ? (
              <ArrowUp size={17} />
            ) : (
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            )}
          </button>
          </AnimatePresence>

        </motion.div>
      </div>
    </section>
  );
}
