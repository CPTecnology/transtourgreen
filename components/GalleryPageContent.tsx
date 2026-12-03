"use client";

import { Camera } from "lucide-react";
import FinalCTA from "@/components/home/FinalCTA";
import GalleryGrid from "@/components/GalleryGrid";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/components/anguageProvider";

interface GalleryPageContentProps {
  images: string[];
}

export default function GalleryPageContent({
  images,
}: GalleryPageContentProps) {
  const { language } = useLanguage();
  const content =
    language === "PT"
      ? {
          eyebrow: "A nossa galeria",
          heading: "Cabo Verde em imagens.",
          description:
            "Cada fotografia conta uma história. Descubra paisagens, destinos e momentos únicos das nossas experiências.",
          photos: "Fotografias",
          emptyTitle: "Galeria em preparação",
          emptyDescription:
            "Em breve teremos fotografias das nossas experiências.",
        }
      : {
          eyebrow: "Our gallery",
          heading: "Cape Verde in pictures.",
          description:
            "Every photograph tells a story. Discover landscapes, destinations and unique moments from our experiences.",
          photos: "Photos",
          emptyTitle: "Gallery coming soon",
          emptyDescription:
            "Photos of our experiences will be available soon.",
        };

  return (
    <main className="min-h-screen bg-[#F5F7F2]">
      <PageBanner
        breadcrumb={{ PT: "Galeria", EN: "Gallery" }}
        title={{
          PT: "Momentos que ficam para sempre",
          EN: "Moments to remember",
        }}
        image="/images/fund2.jpg"
      />

      <section className="px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-4 flex items-center gap-2 text-[#00965E]">
                <Camera size={18} />
                <span className="text-xs font-bold uppercase tracking-[0.25em]">
                  {content.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#071C14] sm:text-5xl">
                {content.heading}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
                {content.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Camera size={28} className="text-[#00965E]" />
              <div>
                <p className="text-2xl font-bold text-[#071C14]">
                  {images.length}
                </p>
                <p className="text-xs text-gray-500">{content.photos}</p>
              </div>
            </div>
          </div>

          {images.length > 0 ? (
            <GalleryGrid images={images} />
          ) : (
            <div className="rounded-3xl bg-white px-6 py-24 text-center">
              <Camera
                size={40}
                className="mx-auto mb-5 text-[#00965E]"
              />
              <h3 className="text-xl font-bold text-[#071C14]">
                {content.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {content.emptyDescription}
              </p>
            </div>
          )}
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
