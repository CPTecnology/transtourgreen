"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  UserRound,
  Phone,
  FileText,
  CarFront,
  Mountain,
  Waves,
} from "lucide-react";

import {
  getLocalDateInputValue,
  getWhatsAppBookingUrl,
  formatBookingDate,
} from "@/lib/whatsapp";
import { useLocale } from "@/components/anguageProvider";

const experiences = [
  {
    name: "Volta à ilha de São Vicente",
    enName: "São Vicente Island Tour",
    description: "Descubra os principais pontos da ilha.",
    enDescription: "Discover the island's main highlights.",
    icon: Compass,
  },
  {
    name: "Snorkeling com tartarugas",
    enName: "Snorkeling with turtles",
    description: "Uma experiência de contacto com a natureza.",
    enDescription: "An experience connecting with nature.",
    icon: Waves,
  },
  {
    name: "Tour de Santo Antão",
    enName: "Santo Antão Tour",
    description: "Explore montanhas, vales e paisagens.",
    enDescription: "Explore mountains, valleys and landscapes.",
    icon: Mountain,
  },
  {
    name: "Transfer do Aeroporto Cesária Évora",
    enName: "Cesária Évora Airport Transfer",
    description: "Transporte entre o aeroporto e o destino.",
    enDescription: "Transport between the airport and your destination.",
    icon: CarFront,
  },
];

interface Props {
  initialExperience?: string;
  initialDate?: string;
  initialPeople?: string;
}

type BookingError =
  | "experience"
  | "date"
  | "pastDate"
  | "name"
  | "phone"
  | "pickup";

export default function BookingForm({
  initialExperience = "",
  initialDate = "",
  initialPeople = "2",
}: Props) {
  const locale = useLocale();
  const isPT = locale === "pt";
  const t = isPT
    ? {
        steps: ["Experiência", "Os seus dados", "Revisão"],
        title: "Que experiência deseja viver?",
        subtitle: "Escolha o passeio que melhor combina consigo.",
        date: "Data pretendida",
        people: "Participantes",
        person: "pessoa",
        next: "Continuar",
        back: "Voltar",
        name: "Nome ",
        namePlaceholder: "Ex.: João Silva",
        phone: "WhatsApp / Telefone",
        phonePlaceholder: "+238 999 0000",
        pickup: " Local de recolha",
        pickupPlaceholder: "Ex.: Hotel Porto Grande",
        notes: "Observações ",
        optional: "Opcional",
        notesPlaceholder: "Tem algum pedido especial?",
        review: "Rever pedido",
        reviewTitle: "Confirme os seus dados",
        reviewSubtitle: "Verifique se todas as informações estão corretas.",
        experience: "Experiência",
        participants: "Participantes",
        customer: "Cliente",
        observations: "Observações",
        send: "Enviar pedido",
        sending: "Enviar pelo WhatsApp",
        disclaimer:
          "O envio deste formulário representa um pedido de reserva, não uma confirmação. A disponibilidade será confirmada pela nossa equipa.",
        summary: "Resumo da reserva",
        summaryTitle: "A sua próxima aventura.",
        summaryDescription:
          "Está mais perto de descobrir as paisagens e a hospitalidade de Cabo Verde.",
        select: "Por selecionar",
        duration: "Duração",
        pending: "A confirmar",
        contact: "Confirmação direta pelo WhatsApp",
        privacy:
          "Os seus dados serão utilizados exclusivamente para responder ao pedido de reserva.",
        required: "Campo obrigatório",
        errors: {
          experience: "Selecione uma experiência.",
          date: "Selecione uma data.",
          pastDate: "Escolha uma data válida.",
          name: "Introduza o seu nome completo.",
          phone: "Introduza um número de telefone válido.",
          pickup: "Indique o local de recolha.",
        },
      }
    : {
        steps: ["Experience", "Your details", "Review"],
        title: "Which experience would you like?",
        subtitle: "Choose the tour that best suits you.",
        date: "Preferred date",
        participants: "Participants",
        person: "person",
        people: "people",
        next: "Continue",
        back: "Back",
        name: "Full name",
        namePlaceholder: "e.g. John Smith",
        phone: "WhatsApp / Phone",
        phonePlaceholder: "+238 999 0000",
        pickup: "Hotel or pickup location",
        pickupPlaceholder: "e.g. Hotel in Mindelo",
        notes: "Special requests",
        optional: "Optional",
        notesPlaceholder: "Do you have any special requests?",
        review: "Review request",
        reviewTitle: "Confirm your details",
        reviewSubtitle: "Check that all information is correct.",
        experience: "Experience",
        customer: "Customer",
        observations: "Notes",
        send: "Send request",
        sending: "Send via WhatsApp",
        disclaimer:
          "This form is a booking request, not a confirmed reservation. Availability will be confirmed by our team.",
        summary: "Booking summary",
        summaryTitle: "Your next adventure.",
        summaryDescription:
          "You're one step closer to discovering the landscapes and hospitality of Cape Verde.",
        select: "Not selected",
        duration: "Duration",
        pending: "To be confirmed",
        contact: "Direct confirmation via WhatsApp",
        privacy:
          "Your information will only be used to respond to your booking request.",
        required: "Required field",
        errors: {
          experience: "Please select an experience.",
          date: "Please select a date.",
          pastDate: "Please choose a valid date.",
          name: "Please enter your full name.",
          phone: "Please enter a valid phone number.",
          pickup: "Please enter your pickup location.",
        },
      };

const [experience, setExperience] = useState<string[]>(
  initialExperience ? [initialExperience] : []
);  const [date, setDate] = useState(initialDate);
  const [people, setPeople] = useState(initialPeople);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [notes, setNotes] = useState("");

  const [step, setStep] = useState(1);
  const [error, setError] = useState<BookingError | null>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = getLocalDateInputValue(new Date());
    }
  }, []);

const selectedExperiences = useMemo(
  () => experiences.filter((item) => experience.includes(item.name)),
  [experience],
);

const displayExperience = selectedExperiences.length
  ? selectedExperiences
      .map((item) => (isPT ? item.name : item.enName))
      .join(", ")
  : experience.join(", ");

  const formattedDate = date
    ? formatBookingDate(date, isPT ? "pt-PT" : "en-GB")
    : t.select;

  const inputClass =
    "w-full rounded-xl border border-[#E5EAE5] bg-[#F8FAF8] px-4 py-3.5 text-sm text-[#071C14] outline-none transition-all placeholder:text-[#A2ADA5] focus:border-[#008C57] focus:bg-white focus:ring-4 focus:ring-[#008C57]/[0.07]";

  const labelClass = "mb-2 block text-[12px] font-bold text-[#20362B]";

  const handleNext = () => {
    setError(null);

if (experience.length === 0) {
  return setError("experience");
}    if (!date) return setError("date");
    if (date < getLocalDateInputValue(new Date())) {
      return setError("pastDate");
    }

    setStep(2);
  };

  const handleReview = () => {
    setError(null);

    if (!name.trim()) return setError("name");

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7) return setError("phone");

    if (!pickup.trim()) return setError("pickup");

    setStep(3);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step !== 3) return;

    const whatsappUrl = getWhatsAppBookingUrl({
      name: name.trim(),
      phone: phone.trim(),
      experience: displayExperience,
      date,
      people,
      pickup: pickup.trim(),
      notes: notes.trim(),
      language: isPT ? "PT" : "EN",
    });

    window.location.assign(whatsappUrl);
  };

  const errorMessage = error ? t.errors[error] : "";

  return (
    <section className="w-full">
      <div className="mx-auto max-w-6xl">
        {/* MAIN LAYOUT */}
        <div className="grid overflow-hidden rounded-[24px] border border-[#E9EEE8] bg-white lg:grid-cols-[1fr_310px] lg:rounded-[28px]">
          {/* FORM AREA */}
          <div className="min-w-0 p-5 sm:p-8 lg:p-10">
            {/* PROGRESS */}
            <div className="mb-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#008C57]">
                  {isPT ? "Processo de reserva" : "Booking process"}
                </span>

                <span className="text-xs font-bold tabular-nums text-[#718078]">
                  0{step} / 03
                </span>
              </div>

              <div className="flex gap-2">
                {[1, 2, 3].map((number) => (
                  <div
                    key={number}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                      step >= number ? "bg-[#19B866]" : "bg-[#E9EEE8]"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-3 flex justify-between">
                {t.steps.map((label, index) => (
                  <span
                    key={label}
                    className={`text-[10px] font-semibold sm:text-xs ${
                      step === index + 1 ? "text-[#008C57]" : "text-[#A0AAA2]"
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.22 }}
              >
                <form onSubmit={handleSubmit} noValidate>
                  {/* STEP 1 */}
                  {step === 1 && (
                    <>
                      <div className="mb-7">
                        <h3 className="text-2xl font-bold tracking-tight text-[#071C14] sm:text-3xl">
                          {t.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#829087]">
                          {t.subtitle}
                        </p>
                      </div>

                      {/* EXPERIENCE SELECTION */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        {experiences.map((item) => {
                          const active = experience.includes(item.name);
const Icon = item.icon;
                          return (
                            <button
                              key={item.name}
                              type="button"
                              onClick={() => {
  setExperience((current) =>
    current.includes(item.name)
      ? current.filter((name) => name !== item.name)
      : [...current, item.name]
  );

  setError(null);
}}
                              aria-pressed={active}
                              className={`group relative flex min-h-[110px] items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 ${
                                active
                                  ? "border-[#008C57] bg-[#F0F8F3] ring-1 ring-[#008C57]/20"
                                  : "border-[#E9EEE8] bg-white hover:border-[#A8CDB7] hover:bg-[#FAFCFA]"
                              }`}
                            >
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ">
                                <Icon
                                  size={33}
                                  strokeWidth={1.8}
                                  className="text-[#008C57]"
                                />
                              </span>

                              <span className="min-w-0 flex-1">
                                <span className="block text-[13px] font-bold leading-snug text-[#071C14]">
                                  {isPT ? item.name : item.enName}
                                </span>

                                <span className="mt-1.5 block text-[11px] leading-relaxed text-[#3c3c3c]">
                                  {isPT ? item.description : item.enDescription}
                                </span>
                              </span>

                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                                  active
                                    ? "border-[#008C57] bg-[#008C57] text-white"
                                    : "border-[#DCE4DC] text-transparent"
                                }`}
                              >
                                <Check size={12} />
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* DATE AND PEOPLE */}
                      <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="booking-date" className={labelClass}>
                            <CalendarDays
                              size={15}
                              className="mr-2 inline text-[#008C57]"
                            />
                            {t.date}
                          </label>

                          <input
                            ref={dateInputRef}
                            id="booking-date"
                            type="date"
                            value={date}
                            onChange={(event) => {
                              setDate(event.target.value);
                              setError(null);
                            }}
                            className={inputClass}
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="booking-people"
                            className={labelClass}
                          >
                            <Users
                              size={15}
                              className="mr-2 inline text-[#008C57]"
                            />
                            {isPT ? "Número de pessoas" : t.participants}
                          </label>

                          <div className="relative">
                            <select
                              id="booking-people"
                              value={people}
                              onChange={(event) =>
                                setPeople(event.target.value)
                              }
                              className={`${inputClass} appearance-none`}
                            >
                              {Array.from(
                                { length: 30 },
                                (_, index) => index + 1,
                              ).map((number) => (
                                <option key={number} value={number}>
                                  {number} {number === 1 ? t.person : t.people}
                                </option>
                              ))}
                            </select>

                            <ChevronDown
                              size={17}
                              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#829087]"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* STEP 2 */}
                  {step === 2 && (
                    <>
                      <div className="mb-7">
                        <h3 className="text-2xl font-bold tracking-tight text-[#071C14] sm:text-3xl">
                          {t.steps[1]}
                        </h3>

                        <p className="mt-2 text-sm text-[#829087]">
                          {isPT
                            ? "Como podemos entrar em contacto consigo?"
                            : "How can we get in touch with you?"}
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <label htmlFor="booking-name" className={labelClass}>
                            <UserRound
                              size={15}
                              className="mr-2 inline text-[#008C57]"
                            />
                            {t.name}
                          </label>

                          <input
                            id="booking-name"
                            type="text"
                            autoComplete="name"
                            placeholder={t.namePlaceholder}
                            value={name}
                            onChange={(event) => {
                              setName(event.target.value);
                              setError(null);
                            }}
                            className={inputClass}
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="booking-phone" className={labelClass}>
                            <Phone
                              size={15}
                              className="mr-2 inline text-[#008C57]"
                            />
                            {t.phone}
                          </label>

                          <input
                            id="booking-phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder={t.phonePlaceholder}
                            value={phone}
                            onChange={(event) => {
                              setPhone(event.target.value);
                              setError(null);
                            }}
                            className={inputClass}
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="booking-pickup"
                            className={labelClass}
                          >
                            <MapPin
                              size={15}
                              className="mr-2 inline text-[#008C57]"
                            />
                            {t.pickup}
                          </label>

                          <input
                            id="booking-pickup"
                            type="text"
                            autoComplete="street-address"
                            placeholder={t.pickupPlaceholder}
                            value={pickup}
                            onChange={(event) => {
                              setPickup(event.target.value);
                              setError(null);
                            }}
                            className={inputClass}
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="booking-notes" className={labelClass}>
                            <FileText
                              size={15}
                              className="mr-2 inline text-[#008C57]"
                            />
                            {t.notes}

                            <span className="ml-2 font-normal text-[#A0AAA2]">
                              ({t.optional})
                            </span>
                          </label>

                          <textarea
                            id="booking-notes"
                            rows={3}
                            placeholder={t.notesPlaceholder}
                            value={notes}
                            onChange={(event) => setNotes(event.target.value)}
                            className={`${inputClass} resize-none`}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* STEP 3 */}
                  {step === 3 && (
                    <>
                      <div className="mb-7">
                        <h3 className="text-2xl font-bold tracking-tight text-[#071C14] sm:text-3xl">
                          {t.reviewTitle}
                        </h3>

                        <p className="mt-2 text-sm text-[#829087]">
                          {t.reviewSubtitle}
                        </p>
                      </div>

                      <div className="space-y-5 rounded-2xl border border-[#E8EEE8] bg-[#F9FBF9] p-5 sm:p-6">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A978D]">
                            {t.experience}
                          </p>

                          <p className="mt-2 text-sm font-bold text-[#071C14]">
                            {displayExperience}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A978D]">
                              {t.date}
                            </p>
                            <p className="mt-2 text-sm font-semibold text-[#071C14]">
                              {formattedDate}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A978D]">
                              {t.participants}
                            </p>
                            <p className="mt-2 text-sm font-semibold text-[#071C14]">
                              {people}{" "}
                              {Number(people) === 1 ? t.person : t.people}
                            </p>
                          </div>
                        </div>

                        <div className="h-px bg-[#E5EAE5]" />

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A978D]">
                            {t.customer}
                          </p>
                          <p className="mt-2 text-sm font-bold text-[#071C14]">
                            {name}
                          </p>
                          <p className="mt-1 text-sm text-[#718078]">{phone}</p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A978D]">
                            {t.pickup}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#071C14]">
                            {pickup}
                          </p>
                        </div>

                        {notes.trim() && (
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A978D]">
                              {t.observations}
                            </p>
                            <p className="mt-2 whitespace-pre-wrap text-sm text-[#526158]">
                              {notes}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex gap-3 rounded-xl border border-[#DCEEE1] bg-[#F0F8F3] p-4">
                        <ShieldCheck
                          size={20}
                          className="shrink-0 text-[#008C57]"
                        />
                        <p className="text-xs leading-relaxed text-[#41634C]">
                          {t.disclaimer}
                        </p>
                      </div>
                    </>
                  )}

                  {/* ERRORS */}
                  {error && (
                    <p
                      role="alert"
                      className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-medium text-red-600"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {/* ACTIONS */}
                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setStep(step - 1);
                        }}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5EAE5] px-5 py-4 text-sm font-bold text-[#526158] transition hover:bg-[#F5F7F2]"
                      >
                        <ArrowLeft size={17} />
                        {t.back}
                      </button>
                    )}

                    {step === 1 && (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="group flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#008C57] px-6 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#00794B] hover:shadow-lg hover:shadow-[#008C57]/15"
                      >
                        {t.next}
                        <ArrowRight
                          size={18}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    )}

                    {step === 2 && (
                      <button
                        type="button"
                        onClick={handleReview}
                        className="group flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#008C57] px-6 py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#00794B]"
                      >
                        {t.review}
                        <ArrowRight size={18} />
                      </button>
                    )}

                    {step === 3 && (
                      <button
                        type="submit"
                        className="group flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#19B866] px-6 py-4 text-sm font-bold text-[#03140C] transition-all hover:-translate-y-0.5 hover:bg-[#35D481] hover:shadow-lg hover:shadow-[#19B866]/20"
                      >
                        <MessageCircle size={19} />
                        {t.send}
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    )}
                  </div>
                </form>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* SUMMARY SIDEBAR - DESKTOP */}
          <aside className="hidden flex-col justify-between bg-[#063D2D] p-8 text-white lg:flex">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#57D99A]">
                <Compass size={23} />
              </div>

              <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-[#57D99A]">
                {t.summary}
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-tight">
                {t.summaryTitle}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {t.summaryDescription}
              </p>

              <div className="my-8 h-px bg-white/15" />

              <div className="space-y-7">
                <div className="flex items-start gap-3">
                  <Compass
                    size={19}
                    className="mt-0.5 shrink-0 text-[#57D99A]"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {t.experience}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed">
                      {displayExperience || t.select}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={19}
                    className="mt-0.5 shrink-0 text-[#57D99A]"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {t.date}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {formattedDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users size={19} className="mt-0.5 shrink-0 text-[#57D99A]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {t.participants}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {people} {Number(people) === 1 ? t.person : t.people}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#19B866] text-[#063D2D]">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">{t.sending}</p>
                  <p className="mt-1 text-[11px] text-white/55">{t.contact}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* PRIVACY */}
        <div className=" mb-6 flex items-center justify-center gap-2 text-center">
          <ShieldCheck size={20} className="shrink-0 text-[#008C57]" />
          <p className="text-[12px] leading-relaxed text-[#89958D]">
            {t.privacy}
          </p>
        </div>
      </div>
    </section>
  );
}
