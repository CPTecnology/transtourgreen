
"use client";

import { useEffect, useState } from "react";
import {
  Compass,
  CalendarDays,
  Users,
  Search,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/anguageProvider";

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
  const [minDate, setMinDate] = useState("");
  const t =
    locale === "pt"
      ? {
          experience: "Experiência",
          allExperiences: "Todas as experiências",
          date: "Data",
          people: "Pessoas",
          person: "pessoa",
          peoplePlural: "pessoas",
          book: "Pedir reserva",
        }
      : {
          experience: "Experience",
          allExperiences: "All experiences",
          date: "Date",
          people: "People",
          person: "person",
          peoplePlural: "people",
          book: "Request booking",
        };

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

  
const handleBooking = () => {
  const params = new URLSearchParams();

  if (experience) params.set("experience", experience);
  if (date) params.set("date", date);

  params.set("people", people);

  router.push(`/reservar?${params.toString()}`);
};


  return (
    <section className="relative z-20 mx-auto -mt-[78px] w-full max-w-[1450px] px-4 sm:px-8 lg:px-12">

      <div className="rounded-[28px] border border-black/[0.03] bg-white p-3 shadow-[0_25px_65px_rgba(0,0,0,0.16)] sm:p-4 lg:rounded-[38px]">

        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.5fr_1fr_0.85fr_auto] md:items-center md:gap-0">

          {/* EXPERIENCE */}
          <div className="relative flex min-h-[76px] items-center gap-4 rounded-2xl px-4 transition-colors hover:bg-[#F5F7F2] sm:px-5 md:border-r md:border-black/5">

            <Compass
              size={23}
              className="shrink-0 text-[#008C57]"
            />

            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-experience"
                className="mb-1 block text-xs font-bold uppercase tracking-[0.16em] text-[#68766E]"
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
                  size={17}
                  className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#101B15]"
                />
              </div>
            </div>
          </div>

          {/* DATE */}
          <div className="flex min-h-[76px] items-center gap-4 rounded-2xl px-4 transition-colors hover:bg-[#F5F7F2] sm:px-5 md:border-r md:border-black/5">

            <CalendarDays
              size={23}
              className="shrink-0 text-[#008C57]"
            />

            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-date"
                className="mb-1 block text-xs font-bold uppercase tracking-[0.16em] text-[#68766E]"
              >
                {t.date}
              </label>

              <input
                id="booking-date"
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-semibold text-[#101B15] outline-none sm:text-base"
              />
            </div>
          </div>

          {/* PEOPLE */}
          <div className="flex min-h-[76px] items-center gap-4 rounded-2xl px-4 transition-colors hover:bg-[#F5F7F2] sm:px-5 md:border-r md:border-black/5">

            <Users
              size={23}
              className="shrink-0 text-[#008C57]"
            />

            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-people"
                className="mb-1 block text-xs font-bold uppercase tracking-[0.16em] text-[#68766E]"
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
                  size={17}
                  className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#101B15]"
                />
              </div>
            </div>
          </div>

          {/* SEARCH BUTTON */}
          <div className="p-1 md:pl-4">
            <button
              type="button"
              onClick={handleBooking}
              className="group flex min-h-[70px] w-full items-center justify-center gap-3 rounded-[23px] bg-[#008C57] px-7 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#19B866] hover:shadow-lg hover:shadow-[#008C57]/20 active:scale-[0.98] md:min-w-[205px]"
            >
              <Search
                size={20}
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
