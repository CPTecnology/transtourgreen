"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/components/anguageProvider";

const destinations = {
  pt: {
    eyebrow: "Destinos",
    title: "Duas ilhas,",
    highlight: "mil paisagens",
    places: [
      {
        id: "monte-verde",
        name: "Monte Verde",
        island: "São Vicente",
        description: "O ponto mais alto da ilha.",
        image: "/images/monte.jpg",
        featured: true,
      },
      {
        id: "baia-das-gatas",
        name: "Baía das Gatas",
        island: "São Vicente",
        description: "Lagoa natural de águas calmas.",
        image: "/images/baia.jpg",
      },

      {
        id: "fontainhas",
        name: "Fontainhas",
        island: "Santo Antão",
        description: "Aldeia suspensa entre montanhas e mar.",
        image: "/images/fontainhas.jpeg",
      },
      {
        id: "vale-do-paul",
        name: "Vale do Paul",
        island: "Santo Antão",
        description: "O vale mais verde do arquipélago.",
        image: "/images/vale.jpg",
      },
      {
        id: "cova",
        name: "Cova",
        island: "Santo Antão",
        description: "Uma cratera vulcânica encantadora.",
        image: "/images/cova.jpeg",
      },
      {
        id: "casa de palha",
        name: "Casa de Palha",
        island: "Santo Antão",
        description: "Casa tradicional com telhado de palha.",
        image: "/images/6.jpeg",
      },
    ],
  },
  en: {
    eyebrow: "Destinations",
    title: "Two islands,",
    highlight: "a thousand landscapes",
    places: [
      {
        id: "monte-verde",
        name: "Monte Verde",
        island: "São Vicente",
        description: "The highest point on the island.",
        image: "/images/monte.jpg",
        featured: true,
      },
      {
        id: "baia-das-gatas",
        name: "Baía das Gatas",
        island: "São Vicente",
        description: "A natural lagoon with calm waters.",
        image: "/images/baia.jpg",
      },
      {
        id: "mindelo",
        name: "Mindelo",
        island: "São Vicente",
        description: "The cultural capital of Cape Verde.",
        image: "/images/banner.jpg",
      },
      {
        id: "fontainhas",
        name: "Fontainhas",
        island: "Santo Antão",
        description: "A village nestled between mountains and sea.",
        image: "/images/fontainhas.jpeg",
      },
      {
        id: "vale-do-paul",
        name: "Paul Valley",
        island: "Santo Antão",
        description: "The greenest valley in the archipelago.",
        image: "/images/vale.jpg",
      },
      {
        id: "cova",
        name: "Cova",
        island: "Santo Antão",
        description: "A beautiful volcanic crater.",
        image: "/images/cova.jpeg",
      },
      {
        id: "casa de palha",
        name: "Thatched-roof House",
        island: "Santo Antão",
        description: "A traditional thatched-roof house.",
        image: "/images/6.jpeg",
      },
    ],
  },
};

export default function Destinations() {
  const locale = useLocale();
  const content = destinations[locale];

  return (
    <section
      id="destinations"
      className="overflow-hidden bg-[#F5F7F2] py-10 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-12">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className=" text-center sm:mb-12"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#008C57]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
              {content.eyebrow}
            </span>

            <span className="h-px w-7 bg-[#008C57]" />
          </div>

          <h2 className="text-3xl font-bold tracking-[-0.055em] text-[#071C14] sm:text-4xl lg:text-[42px]">
            {content.title}{" "}
            <span className="font-serif font-normal italic text-[#008C57]">
              {content.highlight}
            </span>
          </h2>
        </motion.div>

        {/* MOBILE DESTINATIONS CAROUSEL */}
        <div className="-mx-5 lg:hidden">
          <div className="flex snap-x snap-mandatory gap-4  overflow-x-auto px-3 m-5  scrollbar-hide">
            {/* MOBILE DESTINATIONS CAROUSEL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-4 lg:hidden"
        >
          <div className="-mx-6 flex snap-x snap-proximity scroll-px-6 gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-6 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [touch-action:pan-x_pan-y] sm:-mx-10 sm:scroll-px-10 sm:px-10">
            {content.places.map((place, index) => (
              <article
                key={place.id}
                className="group relative h-[350px] w-[84%] min-w-[84%] shrink-0 snap-start overflow-hidden rounded-[24px] bg-[#071C14] shadow-lg sm:h-[480px] sm:w-[65%] sm:min-w-[65%]"
              >
                {/* IMAGE */}
                <Image
                  src={place.image}
                  alt={`${place.name} - ${place.island}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 84vw, 65vw"
                  className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020A06]/95 via-[#020A06]/25 to-black/10" />

                {/* TOP BADGES */}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/25 bg-black/25 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                    {place.island}
                  </span>

                  {place.featured && (
                    <span className="rounded-full bg-[#35D481] px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-[#071C14]">
                      {locale === "pt" ? "Destaque" : "Featured"}
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="mb-3 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#35D481]">
                    {locale === "pt" ? "Descubra" : "Discover"}
                  </span>

                  <h3 className="text-3xl font-bold leading-tight tracking-tight text-white">
                    {place.name}
                  </h3>

                  <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-white/75">
                    {place.description}
                  </p>

                  <div className="mt-5 h-px w-full bg-white/20" />

                  <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(content.places.length).padStart(2, "0")}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* SWIPE INDICATOR */}
          <div className="flex items-center justify-center gap-3 px-6 pt-2">
            <span className="h-px w-8 bg-[#008C57]/40" />
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#008C57]">
              {locale === "pt" ? "Deslize para explorar" : "Swipe to explore"}
            </p>
          </div>
        </motion.div>
          </div>
            <span className="h-px w-8 bg-[#008C57]/40" />

          
        </div>

        {/* DESKTOP DESTINATIONS GRID */}
        <div className="hidden grid-cols-2 gap-4 sm:grid-cols-2 lg:grid lg:grid-cols-3 lg:auto-rows-[150px] lg:gap-4">
          {content.places.map((place, index) => (
            <motion.article
              key={place.id}
              initial={{ opacity: 0, y: 35, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className={`group relative isolate overflow-hidden rounded-[24px] bg-[#071C14] shadow-[0_12px_35px_rgba(0,0,0,0.12)] ${
                place.featured
                  ? "min-h-[620px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-0"
                  : "min-h-[350px] lg:min-h-0"
              }`}
            >
              <Image
                src={place.image}
                alt={`${place.name} - ${place.island}`}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#020A06]/95 via-[#020A06]/35 to-transparent" />

              <div className="absolute left-5 top-5 flex items-center gap-2">
                <span className="rounded-full border border-white/25 bg-black/20 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  {place.island}
                </span>

                {place.featured && (
                  <span className="rounded-full bg-[#35D481] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#071C14]">
                    {locale === "pt" ? "Destaque" : "Featured"}
                  </span>
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">
                  {place.name}
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/75 sm:text-sm">
                  {place.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
