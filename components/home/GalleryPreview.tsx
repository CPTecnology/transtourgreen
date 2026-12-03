
"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/anguageProvider";

const photos = [
  {
    id: 1,
    image: "/images/4.jpeg",
    alt: {
      pt: "Paisagem panorâmica de São Vicente ao pôr do sol",
      en: "Panoramic landscape of São Vicente at sunset",
    },
  },
  {
    id: 2,
    image: "/images/monte.jpg",
    alt: {
      pt: "Tartaruga marinha nas águas de Cabo Verde",
      en: "Sea turtle swimming in Cape Verde waters",
    },
  },
  {
    id: 3,
    image: "/images/baia.jpg",
    alt: {
      pt: "Águas cristalinas da Baía das Gatas",
      en: "Crystal-clear waters of Baía das Gatas",
    },
  },
  {
    id: 4,
    image: "/images/10.jpeg",
    alt: {
      pt: "Aldeia de Fontainhas em Santo Antão",
      en: "Fontainhas village in Santo Antão",
    },
  },
];

const translations = {
  pt: {
    eyebrow: "Galeria",
    title: "Momentos que",
    highlight: "ficam na memória.",
    subtitle:
      "Cada paisagem conta uma história. Descubra a beleza de Cabo Verde através das nossas experiências.",
    view: "Ver fotografia",
    close: "Fechar galeria",
    previous: "Fotografia anterior",
    next: "Próxima fotografia",
  },
  en: {
    eyebrow: "Gallery",
    title: "Moments that",
    highlight: "stay with you.",
    subtitle:
      "Every landscape tells a story. Discover the beauty of Cape Verde through our experiences.",
    view: "View photo",
    close: "Close gallery",
    previous: "Previous photo",
    next: "Next photo",
  },
};

export default function Gallery() {
  const locale = useLocale();
  const content = translations[locale];
  const [selected, setSelected] = useState<number | null>(null);

  const openPhoto = (index: number) => setSelected(index);

  const closePhoto = () => setSelected(null);

  const previousPhoto = () => {
    if (selected === null) return;
    setSelected((selected - 1 + photos.length) % photos.length);
  };

  const nextPhoto = () => {
    if (selected === null) return;
    setSelected((selected + 1) % photos.length);
  };

  return (
    <>
      <section
        id="gallery"
        className="overflow-hidden bg-[#F5F7F2] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-12">

          {/* SECTION HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-9"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#008C57]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
                {content.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-[-0.055em] text-[#071C14] sm:text-4xl">
              {content.title}{" "}
              <span className="font-serif font-normal italic text-[#008C57]">
                {content.highlight}
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#526259] sm:text-base">
              {content.subtitle}
            </p>
          </motion.div>

          {/* PHOTO GRID */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {/* MAIN PHOTO */}
            <Photo
              photo={photos[0]}
              index={0}
              locale={locale}
              onClick={() => openPhoto(0)}
              className="h-[260px] sm:h-[350px] lg:h-[430px]"
            />

            {/* RIGHT PHOTOS */}
            <div className="grid grid-cols-2 grid-rows-2 gap-3">
              <Photo
                photo={photos[1]}
                index={1}
                locale={locale}
                onClick={() => openPhoto(1)}
                className="h-[170px] sm:h-[165px] lg:h-[209px]"
              />

              <Photo
                photo={photos[2]}
                index={2}
                locale={locale}
                onClick={() => openPhoto(2)}
                className="h-[170px] sm:h-[165px] lg:h-[209px]"
              />

              <Photo
                photo={photos[3]}
                index={3}
                locale={locale}
                onClick={() => openPhoto(3)}
                className="col-span-2 h-[180px] sm:h-[172px] lg:h-[209px]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020A06]/95 p-4 backdrop-blur-md"
            onClick={closePhoto}
          >
            <button
              type="button"
              onClick={closePhoto}
              aria-label={content.close}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#19B866] hover:text-black"
            >
              <X size={21} />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previousPhoto();
              }}
              aria-label={content.previous}
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#19B866] sm:left-8"
            >
              <ChevronLeft size={25} />
            </button>

            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative h-[65vh] w-full max-w-5xl sm:h-[80vh]"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={photos[selected].image}
                alt={photos[selected].alt[locale]}
                fill
                sizes="100vw"
                className="rounded-2xl object-contain"
                priority
              />

              <p className="absolute -bottom-9 left-0 right-0 text-center text-sm text-white/80">
                
                <span className="ml-3 text-white">
                  {selected + 1} / {photos.length}
                </span>
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                nextPhoto();
              }}
              aria-label={content.next}
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#19B866] sm:right-8"
            >
              <ChevronRight size={25} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* REUSABLE PHOTO */
interface PhotoProps {
  photo: (typeof photos)[number];
  index: number;
  locale: "pt" | "en";
  onClick: () => void;
  className?: string;
}

function Photo({
  photo,
  index,
  locale,
  onClick,
  className = "",
}: PhotoProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`${locale === "pt" ? "Ver fotografia" : "View photo"}: ${photo.alt[locale]}`}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative block w-full overflow-hidden rounded-[18px] bg-[#DDE5DC] text-left ${className}`}
    >
      <Image
        src={photo.image}
        alt={photo.alt[locale]}
        fill
        sizes="(max-width: 640px) 100vw, 50vw"
        onLoad={() => setLoaded(true)}
        className={`object-cover transition duration-700 ease-out group-hover:scale-105 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/15" />

      <span className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/90 text-[#071C14] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <Expand size={16} />
      </span>
    </motion.button>
  );
}
