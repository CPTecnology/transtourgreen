
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Languages,
  PackageCheck,
} from "lucide-react";

import type { Experience } from "@/data/experiences";
import { experiences } from "@/data/experiences";
import { useLocale } from "@/components/anguageProvider";

interface Props {
  experience: Experience;
}

const PHONE = "2389940171";

const translations = {
  pt: {
    home: "Início",
    experiences: "Experiências",
    booking: "Reservar experiência",
    price: "Preço",
    request: "Preço sob consulta",
    experience: "Experiência",
    name: "Nome completo",
    date: "Data",
    people: "Pessoas",
    notes: "Notas (opcional)",
    placeholder: "O seu nome",
    notesPlaceholder: "Alguma informação adicional?",
    send: "Pedir reserva",
    local: "Guia local",
    confirmation: "Confirmação rápida no WhatsApp",
    description: "Sobre esta experiência",
    itinerary: "Itinerário",
    duration: "Duração",
    departure: "Partida",
    language: "Idiomas",
    included: "Incluído",
    highlights: "O que vai descobrir",
    gallery: "Galeria",
    other: "Outras experiências",
    all: "Ver todas",
    back: "Voltar às experiências",
    required: "Preencha o nome e a data.",
    currency: "Preços indicativos em euros",
  },
  en: {
    home: "Home",
    experiences: "Experiences",
    booking: "Book this experience",
    price: "Price",
    request: "Price on request",
    experience: "Experience",
    name: "Full name",
    date: "Date",
    people: "People",
    notes: "Notes (optional)",
    placeholder: "Your name",
    notesPlaceholder: "Any additional information?",
    send: "Request booking",
    local: "Local guide",
    confirmation: "Quick confirmation on WhatsApp",
    description: "About this experience",
    itinerary: "Itinerary",
    duration: "Duration",
    departure: "Departure",
    language: "Languages",
    included: "Included",
    highlights: "What you will discover",
    gallery: "Gallery",
    other: "Other experiences",
    all: "View all",
    back: "Back to experiences",
    required: "Please enter your name and date.",
    currency: "Indicative prices in euros",
  },
};

export default function ExperienceDetail({ experience }: Props) {
  const locale = useLocale();
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [name, setName] = useState("");
  const [people, setPeople] = useState("2");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const today = new Date();
      setMinDate([
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
      ].join("-"));
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const t = translations[locale];
  const content = locale === "en"
    ? experience.en
    : {
        category: experience.category,
        title: experience.title,
        description: experience.description,
        duration: experience.duration,
        imageAlt: experience.imageAlt,
        overview: experience.overview,
        itinerary: experience.itinerary,
        departure: experience.departure,
        languages: experience.languages,
        included: experience.included,
        highlights: experience.highlights,
        prices: experience.prices,
      };

  const whatsappBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !date) {
      setError(true);
      return;
    }

    setError(false);

    const message = [
      locale === "pt"
        ? "Olá José! Gostaria de reservar uma experiência."
        : "Hello José! I would like to book an experience.",
      "",
      `${t.experience}: ${content.title}`,
      `${t.name}: ${name}`,
      `${t.date}: ${date}`,
      `${t.people}: ${people}`,
      `${t.notes}: ${notes || "-"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const otherExperiences = experiences.filter(
    (item) => item.id !== experience.id
  );

  return (
    <main className="overflow-hidden bg-[#F5F7F2]">

      {/* HERO */}
      <section className="relative flex min-h-[390px] items-end overflow-hidden bg-[#071C14] pb-20 pt-32 sm:min-h-[450px] lg:min-h-[510px]">

        <Image
          src={experience.image}
          alt={content.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#020A06]/65 via-[#020A06]/50 to-[#020A06]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020A06]/5 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1300px] px-6 sm:px-10 lg:px-12">

          

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="mb-4 text-xs font-bold tracking-widest text-[#19B866]">
              {experience.number} · {content.category} · {content.duration}
            </p>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              {content.description}
            </p>

            <Link
              href="/experiences"
              className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition hover:text-[#19B866]"
            >
              <ArrowLeft size={15} />
              {t.back}
            </Link>
          </motion.div>
        </div>

        {/* DECORATIVE BOTTOM */}
        <div
          className="absolute bottom-[-1px] left-0 h-7 w-full bg-[#F5F7F2]"
          style={{
            clipPath:
              "polygon(0 55%, 10% 15%, 22% 65%, 36% 10%, 49% 65%, 65% 20%, 80% 60%, 91% 15%, 100% 50%, 100% 100%, 0 100%)",
          }}
        />
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-[1300px] px-6 py-16 sm:px-10 lg:px-12 lg:py-20">

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.45fr_0.85fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="min-w-0">

            {/* DESCRIPTION */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
                {t.description}
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#071C14] sm:text-3xl">
                {content.title}
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#526259] sm:text-base">
                {content.overview}
              </p>
            </motion.div>

            {/* ITINERARY */}
            <div className="mt-12">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex items-center justify-center rounded-xl  text-[#008C57]">
                  <MapPin size={35} />
                </div>

                <h3 className="text-xl font-bold text-[#071C14]">
                  {t.itinerary}
                </h3>
              </div>

              <div className="relative ml-3 space-y-5 border-l border-[#008C57]/25 pl-7">
                {content.itinerary.map((stop, index) => (
                  <motion.div
                    key={stop}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    className="relative flex items-center gap-3"
                  >
                    <span className="absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F5F7F2] text-[10px] font-bold text-black">
                    </span>

                    <MapPin size={20} className="shrink-0 text-[#008C57]" />

                    <span className="text-sm font-semibold text-[#071C14]">
                      {stop}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* HIGHLIGHTS */}
            <div className="mt-12">
              <h3 className="mb-5 text-xl font-bold text-[#071C14]">
                {t.highlights}
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {content.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#008C57]/10 bg-white p-4"
                  >
                    <Check
                      size={20}
                      className="mt-0.5 shrink-0 text-[#008C57]"
                    />
                    <span className="text-sm text-[#526259]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* INFORMATION CARDS */}
            <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">

              {[
                {
                  icon: Clock3,
                  label: t.duration,
                  value: content.duration,
                },
                {
                  icon: MapPin,
                  label: t.departure,
                  value: content.departure,
                },
                {
                  icon: Languages,
                  label: t.language,
                  value: content.languages,
                },
                {
                  icon: PackageCheck,
                  label: t.included,
                  value: content.included,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#E8EEE7] p-5"
                >
                  <item.icon size={30} className="text-[#008C57]" />

                  <p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-[#718078]">
                    {item.label}
                  </p>

                  <p className="mt-1 text-sm font-semibold leading-6 text-[#071C14]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* BOOKING CARD */}
          <aside className="lg:sticky lg:top-28">
            <div className="rounded-[26px] bg-[#030C08] p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.16)] sm:p-8">

              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/55">
                {t.price}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#19B866]">
                {locale === "en" ? experience.en.price : experience.price}
              </h3>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2 text-xs text-white/75">
                  <Check size={20} className="text-[#19B866]" />
                  {t.local}
                </div>

                <div className="flex items-center gap-2 text-xs text-white/75">
                  <Check size={14} className="text-[#19B866]" />
                  {t.confirmation}
                </div>

                <div className="flex items-center gap-2 text-xs text-white/75">
                  <Check size={14} className="text-[#19B866]" />
                  {content.languages}
                </div>
              </div>

              <form onSubmit={whatsappBooking} className="mt-7 space-y-4">

                <div>
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/55">
                    {t.name}
                  </label>

                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.placeholder}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white px-4 text-sm text-[#071C14] outline-none transition focus:ring-2 focus:ring-[#19B866]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/55">
                      {t.date}
                    </label>

                    <input
                      type="date"
                      required
                      min={minDate || undefined}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-white px-2 text-xs text-[#071C14] outline-none focus:ring-2 focus:ring-[#19B866]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/55">
                      {t.people}
                    </label>

                    <select
                      value={people}
                      onChange={(e) => setPeople(e.target.value)}
                      className="h-11 w-full rounded-xl border border-white/10 bg-white px-3 text-sm text-[#071C14] outline-none focus:ring-2 focus:ring-[#19B866]"
                    >
                      {Array.from({ length: 14 }, (_, i) => i + 1).map(
                        (number) => (
                          <option key={number} value={number}>
                            {number}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/55">
                    {t.notes}
                  </label>

                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white px-4 py-3 text-sm text-[#071C14] outline-none focus:ring-2 focus:ring-[#19B866]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-red-300">
                    {t.required}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#19B866] px-5 text-sm font-bold text-[#03140C] transition hover:bg-[#35D481]"
                >
                  <MessageCircle size={17} />
                  {t.send}
                </button>
              </form>

              <p className="mt-4 text-center text-[10px] leading-5 text-white/40">
                {locale === "pt"
                  ? "O pedido será enviado diretamente para o WhatsApp do guia."
                  : "Your request will be sent directly to the guide's WhatsApp."}
              </p>

              {/* PRICE DETAILS */}
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-bold text-white/80">
                  {t.price}
                </p>

                <div className="space-y-2">
                  {content.prices.map((price) => (
                    <p
                      key={price}
                      className="text-xs leading-5 text-white/60"
                    >
                      {price}
                    </p>
                  ))}
                </div>

                <p className="mt-4 text-[10px] text-white/40">
                  {t.currency}
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* GALLERY */}
        <section className="mt-24">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
                {t.gallery}
              </span>

              <h2 className="mt-3 text-3xl font-bold text-[#071C14]">
                {locale === "pt" ? "Momentos da viagem" : "Travel moments"}
              </h2>
            </div>
          </div>

          <div className="grid h-auto grid-cols-2 gap-3 md:h-[430px] md:grid-cols-4 md:grid-rows-2">
            {experience.gallery.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className={`group relative min-h-[180px] overflow-hidden rounded-2xl ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <Image
                  src={image}
                  alt={`${content.imageAlt} - ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 transition group-hover:bg-black/20" />
              </div>
            ))}
          </div>
        </section>

        {/* OTHER EXPERIENCES */}
        <section className="mt-24">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
                {t.experiences}
              </span>

              <h2 className="mt-3 text-3xl font-bold text-[#071C14]">
                {t.other}
              </h2>
            </div>

            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#008C57] hover:text-[#19B866]"
            >
              {t.all}
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherExperiences.map((item, index) => {
              const itemTitle =
                locale === "en" ? item.en.title : item.title;

              const itemDescription =
                locale === "en" ? item.en.description : item.description;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative h-[340px] overflow-hidden rounded-[25px] bg-[#071C14]"
                >
                  <Image
                    src={item.image}
                    alt={locale === "en" ? item.en.imageAlt : item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#030C08] via-[#030C08]/15 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="mb-2 text-[10px] font-semibold text-[#35D481]">
                      {locale === "en" ? item.en.duration : item.duration}
                    </p>

                    <h3 className="text-xl font-bold text-white">
                      {itemTitle}
                    </h3>

                    <p className="mt-2 text-xs text-white/65">
                      {itemDescription}
                    </p>

                    <Link
                      href={`/experiences/${item.slug}`}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#19B866] px-5 py-3 text-xs font-bold text-[#03140C] transition hover:bg-[#35D481]"
                    >
                      {locale === "pt" ? "Ver experiência" : "View experience"}
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </section>
    </main>
  );
}
