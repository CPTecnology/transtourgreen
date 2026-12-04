
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Compass,
  CalendarDays,
  Users,
  Search,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/anguageProvider";
import { getLocalDateInputValue } from "@/lib/whatsapp";

const experiences = [
  {
    value: "Volta à ilha de São Vicente",
    pt: "Volta à ilha de São Vicente",
    en: "São Vicente Island Tour",
  },
  {
    value: "Snorkeling com tartarugas",
    pt: "Snorkeling com tartarugas",
    en: "Snorkeling with turtles",
  },
  {
    value: "Tour de Santo Antão",
    pt: "Tour de Santo Antão",
    en: "Santo Antão Tour",
  },
  {
    value: "Transfer do Aeroporto Cesária Évora",
    pt: "Transfer do Aeroporto Cesária Évora",
    en: "Cesária Évora Airport Transfer",
  },
];

export default function BookingSearch() {
  const router = useRouter();
  const locale = useLocale();

  const [experience, setExperience] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("2");
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = getLocalDateInputValue(new Date());
    }
  }, []);

  const t =
    locale === "pt"
      ? {
          experience: "Experiência",
          allExperiences: "Todas as experiências",
          date: "Data",
          people: "Participantes",
          person: "pessoa",
          peoplePlural: "pessoas",
          book: "Pedir reserva",
        }
      : {
          experience: "Experience",
          allExperiences: "All experiences",
          date: "Date",
          people: "Participants",
          person: "person",
          peoplePlural: "people",
          book: "Request booking",
        };

  const handleBooking = () => {
    const params = new URLSearchParams();

    if (experience) params.set("experience", experience);
    if (date) params.set("date", date);

    params.set("people", people);

    router.push(`/reservar?${params.toString()}`);
  };

  return (
    <section className="relative z-20 mx-auto -mt-10 w-full max-w-[1450px] px-4 sm:-mt-14 sm:px-8 lg:-mt-[78px] lg:px-12">
      <div className="rounded-[24px] border border-black/[0.04] bg-white p-3 shadow-[0_18px_50px_rgba(0,0,0,0.12)] sm:rounded-[30px] sm:p-4 lg:rounded-[36px] lg:p-4">

        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.5fr_1fr_0.85fr_auto] md:items-center md:gap-0">

          {/* EXPERIENCE */}
          <div className="flex min-h-[68px] items-center gap-3 rounded-xl px-3 transition-colors hover:bg-[#F5F7F2] sm:min-h-[76px] sm:gap-4 sm:px-5 md:border-r md:border-black/5">
            <Compass
              size={26}
              strokeWidth={1.8}
              className="shrink-0 text-[#008C57] sm:size-8"
            />

            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-experience"
                className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#68766E] sm:text-xs"
              >
                {t.experience}
              </label>

              <div className="relative">
                <select
                  id="booking-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent pr-7 text-sm font-semibold text-[#101B15] outline-none sm:text-base"
                >
                  <option value="">{t.allExperiences}</option>

                  {experiences.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item[locale]}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#68766E]"
                />
              </div>
            </div>
          </div>

          {/* DATE */}
          <div className="flex min-h-[68px] items-center gap-3 rounded-xl px-3 transition-colors hover:bg-[#F5F7F2] sm:min-h-[76px] sm:gap-4 sm:px-5 md:border-r md:border-black/5">
            <CalendarDays
              size={26}
              strokeWidth={1.8}
              className="shrink-0 text-[#008C57] sm:size-8"
            />

            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-date"
                className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#68766E] sm:text-xs"
              >
                {t.date}
              </label>

              <input
                ref={dateInputRef}
                id="booking-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-w-0 cursor-pointer bg-transparent text-sm font-semibold text-[#101B15] outline-none sm:text-base"
              />
            </div>
          </div>

          {/* PEOPLE */}
          <div className="flex min-h-[68px] items-center gap-3 rounded-xl px-3 transition-colors hover:bg-[#F5F7F2] sm:min-h-[76px] sm:gap-4 sm:px-5 md:border-r md:border-black/5">
            <Users
              size={26}
              strokeWidth={1.8}
              className="shrink-0 text-[#008C57] sm:size-8"
            />

            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-people"
                className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#68766E] sm:text-xs"
              >
                {t.people}
              </label>

              <div className="relative">
                <select
                  id="booking-people"
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent pr-7 text-sm font-semibold text-[#101B15] outline-none sm:text-base"
                >
                  {Array.from({ length: 15 }, (_, index) => index + 1).map(
                    (number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? t.person : t.peoplePlural}
                      </option>
                    )
                  )}
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#68766E]"
                />
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <div className="pt-1 md:pl-4 md:pt-0">
            <button
              type="button"
              onClick={handleBooking}
              className="group flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[#008C57] px-6 text-sm font-bold text-white transition-all duration-300 hover:bg-[#19B866] hover:shadow-lg hover:shadow-[#008C57]/20 active:scale-[0.98] sm:min-h-[64px] sm:rounded-[20px] md:min-w-[190px] lg:min-w-[205px]"
            >
              <Search
                size={21}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              {t.book}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
