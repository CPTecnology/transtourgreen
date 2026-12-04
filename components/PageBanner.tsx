
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage, type Language } from "@/components/anguageProvider";

interface PageBannerProps {
  title: string | Record<Language, string>;
  breadcrumb: string | Record<Language, string>;
  image?: string;
  backgroundColor?: string;
}

export default function PageBanner({
  title,
  breadcrumb,
  image,
  backgroundColor,
}: PageBannerProps) {
  const { language } = useLanguage();
  const localizedTitle =
    typeof title === "string" ? title : title[language];
  const localizedBreadcrumb =
    typeof breadcrumb === "string" ? breadcrumb : breadcrumb[language];
  const hasImage = Boolean(image);
  const useDarkText = !hasImage && Boolean(backgroundColor);

  return (
    <section
      className="relative flex min-h-[420px] items-center overflow-hidden bg-[#030C08] pt-28 pb-24 sm:min-h-[480px] lg:min-h-[540px]"
      style={{ backgroundColor }}
    >
      {/* Background */}
      {image && (
        <Image
          src={image}
          alt={localizedBreadcrumb}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

      {/* Overlay */}
      {hasImage && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-[#030C08]/85 via-[#030C08]/55 to-[#030C08]/35" />
          <div className="absolute inset-0 bg-[#030C08]/20" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div
            className={`mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${
              useDarkText ? "text-[#526259]" : "text-white/70"
            }`}
          >
            <span>{language === "PT" ? "Início" : "Home"}</span>
            <span className="text-[#19B866]">/</span>
            <span
              className={
                useDarkText ? "text-[#071C14]" : "text-white"
              }
            >
              {localizedBreadcrumb}
            </span>
          </div>

          <h1
            className={`max-w-[950px] text-4xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-7xl ${
              useDarkText ? "text-[#071C14]" : "text-white"
            }`}
          >
            {localizedTitle}
          </h1>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 55"
          preserveAspectRatio="none"
          className="h-8 w-full sm:h-12"
        >
          <path
            d="M0 35 L170 8 L320 30 L550 0 L750 30 L930 10 L1120 28 L1300 12 L1440 30 L1440 55 L0 55 Z"
            fill={backgroundColor ?? "#F5F7F2"}
          />
        </svg>
      </div>
    </section>
  );
}
