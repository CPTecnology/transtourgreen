"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useLocale } from "@/components/anguageProvider";

const WHATSAPP = "2389940171";

export default function Hero() {
  const locale = useLocale();
  const content =
    locale === "pt"
      ? {
          title: "Descubra São Vicente,",
          tagline: "Viva Cabo Verde.",
          description:
            "Paisagens de cortar a respiração, cultura local e experiências inesquecíveis com a Trans Tour Green Monte. Descubra cada recanto das nossas ilhas ao seu próprio ritmo.",
          experiences: "Explorar experiências",
          booking: "Reservar tour",
          location: "São Vicente e Santo Antão, Cabo Verde",
          whatsappMessage:
            "Olá! Gostaria de reservar uma experiência com a Trans Tour Green Monte.",
        }
      : {
          title: "Discover São Vicente,",
          tagline: "Experience Cape Verde.",
          description:
            "Breathtaking landscapes, local culture and unforgettable experiences with Trans Tour Green Monte. Discover every corner of our islands at your own pace.",
          experiences: "Explore experiences",
          booking: "Book a tour",
          location: "São Vicente and Santo Antão, Cape Verde",
          whatsappMessage:
            "Hello! I would like to book an experience with Trans Tour Green Monte.",
        };
  const whatsappLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    content.whatsappMessage
  )}`;

  return (
    <section className="relative flex min-h-[760px] h-[100svh] w-full items-center overflow-hidden bg-[#030C08]">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/banner.jpg')",
        }}
      />

      {/* IMAGE OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030C08]/65 via-[#030C08]/55 to-[#030C08]/15" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#030C08]/10 via-transparent to-[#030C08]/10" />

      {/* DECORATIVE LIGHT */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#19B866]/10 blur-[120px]" />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-28 pt-36 sm:px-10 lg:px-12">
        <div className="max-w-5xl">
          

          {/* MAIN TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="max-w-5xl text-6xl font-bold leading-[0.91] tracking-[-0.065em] text-[#F8F8F1]"
          >
            {content.title}
          </motion.h1>

          {/* GREEN SCRIPT TITLE */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-2 font-serif text-[clamp(3rem,8vw,7.2rem)] italic leading-[1.05] tracking-[-0.045em] text-[#19B866]"
          >
            {content.tagline}
          </motion.p>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 max-w-2xl text-base leading-8 text-white/75 sm:text-lg"
          >
            {content.description}
          </motion.p>

          {/* ACTION BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/experiences"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#19B866] px-8 text-sm font-bold text-[#03140C] transition-all duration-300 hover:-translate-y-1 hover:bg-[#35D481] hover:shadow-xl hover:shadow-[#19B866]/20"
            >
              {content.experiences}
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 bg-black/20 px-8 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#19B866] hover:bg-[#19B866]/15"
            >
              {content.booking}
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* LOCATION */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-12 flex items-center gap-2 text-xs font-medium tracking-wide text-white/55"
          >
            <MapPin size={15} className="text-[#19B866]" />
            {content.location}
          </motion.div>
        </div>
      </div>

      {/* BOTTOM FADE */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030C08]/80 to-transparent" />

     
    </section>
  );
}
