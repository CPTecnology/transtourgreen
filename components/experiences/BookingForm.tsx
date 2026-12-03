
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  UserRound,
  Phone,
  FileText,
  Clock3,
} from "lucide-react";

import {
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
    duration: "A confirmar",
  },
  {
    name: "Snorkeling com tartarugas",
    enName: "Snorkeling with turtles",
    description: "Uma experiência de contacto com a natureza.",
    enDescription: "An experience connecting with nature.",
    duration: "A confirmar",
  },
  {
    name: "Tour de Santo Antão",
    enName: "Santo Antão Tour",
    description: "Explore montanhas, vales e paisagens.",
    enDescription: "Explore mountains, valleys and landscapes.",
    duration: "A confirmar",
  },
  {
    name: "Transfer do Aeroporto Cesária Évora",
    enName: "Cesária Évora Airport Transfer",
    description: "Transporte entre o aeroporto e o destino.",
    enDescription: "Transport between the airport and your destination.",
    duration: "A confirmar",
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
  const t =
    locale === "pt"
      ? {
          badge: "Reserva a tua experiência",
          title: "Vamos preparar a tua viagem.",
          introduction:
            "Preenche os teus dados e envia o pedido diretamente para a nossa equipa pelo WhatsApp. Confirmaremos a disponibilidade contigo.",
          steps: ["Experiência", "Os teus dados", "Confirmação"],
          chooseTitle: "Escolhe a tua experiência",
          chooseDescription: "Indica o serviço que pretendes reservar.",
          date: "Data pretendida",
          people: "Número de pessoas",
          person: "pessoa",
          peoplePlural: "pessoas",
          toConfirm: "A confirmar",
          continue: "Continuar",
          fullName: "Nome completo",
          namePlaceholder: "Ex.: João Silva",
          phone: "Número de telefone / WhatsApp",
          phonePlaceholder: "Ex.: +238 999 0000",
          pickup: "Hotel ou local de recolha",
          pickupPlaceholder: "Ex.: Hotel em Mindelo",
          notes: "Observações adicionais",
          optional: "(Opcional)",
          notesPlaceholder: "Tens algum pedido especial? Indica aqui...",
          review: "Rever reserva",
          confirm: "Confirma os teus dados",
          verify: "Verifica as informações antes de enviar o pedido.",
          experience: "Experiência",
          participants: "Participantes",
          customer: "Cliente",
          observations: "Observações",
          notConfirmed:
            "Este pedido ainda não é uma reserva confirmada. A nossa equipa verificará a disponibilidade e responderá pelo WhatsApp.",
          edit: "Editar dados",
          send: "Enviar pelo WhatsApp",
          sidebarEyebrow: "A tua experiência",
          sidebarTitle: "Descobre Cabo Verde connosco.",
          sidebarDescription:
            "Preparamos experiências autênticas para que possas conhecer o melhor das nossas ilhas.",
          summary: "Resumo do pedido",
          select: "Por selecionar",
          duration: "Duração",
          whatsappTitle: "Confirmação pelo WhatsApp",
          whatsappDescription: "Contacto direto com a nossa equipa.",
          privacy:
            "Ao enviar o pedido, autorizas a utilização dos teus dados para responder à solicitação de reserva.",
          errors: {
            experience: "Seleciona a experiência que pretendes reservar.",
            date: "Seleciona a data pretendida.",
            pastDate: "A data selecionada não pode estar no passado.",
            name: "Introduz o teu nome completo.",
            phone: "Introduz um número de telefone válido.",
            pickup: "Indica o hotel ou local de recolha.",
          },
        }
      : {
          badge: "Book your experience",
          title: "Let's plan your trip.",
          introduction:
            "Enter your details and send your request directly to our team via WhatsApp. We will confirm availability with you.",
          steps: ["Experience", "Your details", "Confirmation"],
          chooseTitle: "Choose your experience",
          chooseDescription: "Select the service you would like to book.",
          date: "Preferred date",
          people: "Number of people",
          person: "person",
          peoplePlural: "people",
          toConfirm: "To be confirmed",
          continue: "Continue",
          fullName: "Full name",
          namePlaceholder: "e.g. John Smith",
          phone: "Phone number / WhatsApp",
          phonePlaceholder: "e.g. +238 999 0000",
          pickup: "Hotel or pickup location",
          pickupPlaceholder: "e.g. Hotel in Mindelo",
          notes: "Additional notes",
          optional: "(Optional)",
          notesPlaceholder: "Have a special request? Let us know...",
          review: "Review booking",
          confirm: "Confirm your details",
          verify: "Check your details before sending your request.",
          experience: "Experience",
          participants: "Participants",
          customer: "Customer",
          observations: "Notes",
          notConfirmed:
            "This request is not a confirmed booking yet. Our team will check availability and reply via WhatsApp.",
          edit: "Edit details",
          send: "Send via WhatsApp",
          sidebarEyebrow: "Your experience",
          sidebarTitle: "Discover Cape Verde with us.",
          sidebarDescription:
            "We create authentic experiences so you can discover the best of our islands.",
          summary: "Booking summary",
          select: "Not selected",
          duration: "Duration",
          whatsappTitle: "WhatsApp confirmation",
          whatsappDescription: "Contact our team directly.",
          privacy:
            "By submitting your request, you consent to the use of your data to respond to your booking enquiry.",
          errors: {
            experience: "Select the experience you would like to book.",
            date: "Select your preferred date.",
            pastDate: "The selected date cannot be in the past.",
            name: "Enter your full name.",
            phone: "Enter a valid phone number.",
            pickup: "Enter your hotel or pickup location.",
          },
        };
  const [experience, setExperience] = useState(initialExperience);
  const [date, setDate] = useState(initialDate);
  const [people, setPeople] = useState(initialPeople);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState<BookingError | null>(null);
  const [minDate, setMinDate] = useState("");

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

  const selectedExperience = useMemo(
    () => experiences.find((item) => item.name === experience),
    [experience]
  );

  const handleNext = () => {
    setError(null);

    if (!experience) {
      setError("experience");
      return;
    }

    if (!date) {
      setError("date");
      return;
    }

    if (date < minDate) {
      setError("pastDate");
      return;
    }

    setStep(2);
  };

  const handleReview = () => {
    setError(null);

    if (!name.trim()) {
      setError("name");
      return;
    }

    if (!phone.trim() || phone.trim().length < 7) {
      setError("phone");
      return;
    }

    if (!pickup.trim()) {
      setError("pickup");
      return;
    }

    setStep(3);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const whatsappUrl = getWhatsAppBookingUrl({
      name: name.trim(),
      phone: phone.trim(),
      experience: selectedExperience
        ? locale === "pt"
          ? selectedExperience.name
          : selectedExperience.enName
        : experience,
      date,
      people,
      pickup: pickup.trim(),
      notes: notes.trim(),
      language: locale === "pt" ? "PT" : "EN",
    });

    window.location.href = whatsappUrl;
  };

  const inputClass =
    "w-full rounded-xl border border-[#E5EAE5] bg-[#F9FAF8] px-4 py-4 text-sm text-[#071C14] outline-none transition focus:border-[#00965E] focus:bg-white";

  const labelClass =
    "mb-2 block text-sm font-bold text-[#20362B]";

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">

        {/* INTRODUCTION */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E4F3E9] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#008C57]">
            <Compass size={15} />
            {t.badge}
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#071C14] sm:text-5xl">
            {t.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
            {t.introduction}
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="grid overflow-hidden rounded-[30px] border border-black/[0.04] bg-white shadow-[0_25px_80px_rgba(0,0,0,0.06)] lg:grid-cols-[1fr_340px]">

          {/* FORM */}
          <div className="p-6 sm:p-10 lg:p-12">

            {/* PROGRESS */}
            <div className="mb-10 flex items-center gap-3">
              {[1, 2, 3].map((number) => (
                <div key={number} className="flex flex-1 items-center gap-2">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                      step >= number
                        ? "bg-[#008C57] text-white"
                        : "bg-[#F0F2EF] text-gray-400"
                    }`}
                  >
                    {step > number ? (
                      <CheckCircle2 size={19} />
                    ) : (
                      number
                    )}
                  </div>

                  <span
                    className={`hidden text-xs font-semibold sm:block ${
                      step >= number
                        ? "text-[#008C57]"
                        : "text-gray-400"
                    }`}
                  >
                    {t.steps[number - 1]}
                  </span>

                  {number !== 3 && (
                    <div className="h-px flex-1 bg-[#E8ECE7]" />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>

              {/* STEP 1 */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">

                  <h3 className="text-2xl font-bold text-[#071C14]">
                    {t.chooseTitle}
                  </h3>

                  <p className="mb-8 mt-2 text-sm text-gray-500">
                    {t.chooseDescription}
                  </p>

                  <div className="space-y-3">
                    {experiences.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setExperience(item.name)}
                        className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                          experience === item.name
                            ? "border-[#00965E] bg-[#F0F8F3] ring-1 ring-[#00965E]"
                            : "border-[#E9EDE8] hover:border-[#A8CDB7]"
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                            experience === item.name
                              ? "bg-[#008C57] text-white"
                              : "bg-[#EDF4EF] text-[#008C57]"
                          }`}
                        >
                          <Compass size={21} />
                        </div>

                        <div className="flex-1">
                          <p className="text-sm font-bold text-[#071C14]">
                            {locale === "pt" ? item.name : item.enName}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {locale === "pt"
                              ? item.description
                              : item.enDescription}
                          </p>
                        </div>

                        {experience === item.name && (
                          <CheckCircle2
                            size={20}
                            className="shrink-0 text-[#00965E]"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">

                    <div>
                      <label htmlFor="booking-date" className={labelClass}>
                        <CalendarDays className="mr-2 inline" size={17} />
                        {t.date}
                      </label>

                      <input
                        id="booking-date"
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-people" className={labelClass}>
                        <Users className="mr-2 inline" size={17} />
                        {t.people}
                      </label>

                      <div className="relative">
                        <select
                          id="booking-people"
                          value={people}
                          onChange={(event) => setPeople(event.target.value)}
                          className={`${inputClass} appearance-none`}
                        >
                          {Array.from({ length: 30 }, (_, index) => index + 1).map(
                            (number) => (
                              <option key={number} value={number}>
                                {number}{" "}
                                {number === 1 ? t.person : t.peoplePlural}
                              </option>
                            )
                          )}
                        </select>

                        <ChevronDown
                          size={17}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p className="mt-4 text-sm font-medium text-red-600">
                      {error && t.errors[error]}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#008C57] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#00794B]"
                  >
                    {t.continue}
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">

                  <h3 className="text-2xl font-bold text-[#071C14]">
                    {t.steps[1]}
                  </h3>

                  <p className="mb-8 mt-2 text-sm text-gray-500">
                    {locale === "pt"
                      ? "Precisamos destas informações para preparar a tua reserva."
                      : "We need this information to prepare your booking."}
                  </p>

                  <div className="space-y-5">

                    <div>
                      <label htmlFor="booking-name" className={labelClass}>
                        <UserRound className="mr-2 inline" size={17} />
                        {t.fullName}
                      </label>

                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        placeholder={t.namePlaceholder}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className={labelClass}>
                        <Phone className="mr-2 inline" size={17} />
                        {t.phone}
                      </label>

                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder={t.phonePlaceholder}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-pickup" className={labelClass}>
                        <MapPin className="mr-2 inline" size={17} />
                        {t.pickup}
                      </label>

                      <input
                        id="booking-pickup"
                        type="text"
                        placeholder={t.pickupPlaceholder}
                        value={pickup}
                        onChange={(event) => setPickup(event.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-notes" className={labelClass}>
                        <FileText className="mr-2 inline" size={17} />
                        {t.notes}
                        <span className="ml-2 font-normal text-gray-400">
                          {t.optional}
                        </span>
                      </label>

                      <textarea
                        id="booking-notes"
                        rows={4}
                        placeholder={t.notesPlaceholder}
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="mt-4 text-sm font-medium text-red-600">
                      {error && t.errors[error]}
                    </p>
                  )}

                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5EAE5] px-6 py-4 text-sm font-bold text-[#071C14] transition hover:bg-[#F5F7F2]"
                    >
                      <ArrowLeft size={18} />
                      Voltar
                    </button>

                    <button
                      type="button"
                      onClick={handleReview}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#008C57] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#00794B]"
                    >
                      {t.review}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">

                  <h3 className="text-2xl font-bold text-[#071C14]">
                    {t.confirm}
                  </h3>

                  <p className="mb-8 mt-2 text-sm text-gray-500">
                    {t.verify}
                  </p>

                  <div className="space-y-4 rounded-2xl border border-[#E5EAE5] bg-[#F9FAF8] p-5">

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        {t.experience}
                      </p>
                      <p className="mt-1 font-bold text-[#071C14]">
                        {selectedExperience
                          ? locale === "pt"
                            ? selectedExperience.name
                            : selectedExperience.enName
                          : experience}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                          {locale === "pt" ? "Data" : "Date"}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#071C14]">
                          {formatBookingDate(
                            date,
                            locale === "pt" ? "pt-PT" : "en-GB"
                          )}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                          {t.participants}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#071C14]">
                          {people}{" "}
                          {Number(people) === 1 ? t.person : t.peoplePlural}
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-[#E5EAE5]" />

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        {t.customer}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#071C14]">
                        {name}
                      </p>
                      <p className="text-sm text-gray-500">{phone}</p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        {t.pickup}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#071C14]">
                        {pickup}
                      </p>
                    </div>

                    {notes && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                          {t.observations}
                        </p>
                        <p className="mt-1 text-sm text-gray-600">
                          {notes}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#EAF5ED] p-4">
                    <ShieldCheck
                      size={21}
                      className="shrink-0 text-[#008C57]"
                    />
                    <p className="text-xs leading-relaxed text-[#315D43]">
                      {t.notConfirmed}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5EAE5] px-6 py-4 text-sm font-bold text-[#071C14] transition hover:bg-[#F5F7F2]"
                    >
                      <ArrowLeft size={18} />
                      {t.edit}
                    </button>

                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#008C57] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#008C57]/15 transition hover:-translate-y-0.5 hover:bg-[#00794B]"
                    >
                      <MessageCircle size={19} />
                      {t.send}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* SIDEBAR */}
          <aside className="flex flex-col justify-between bg-[#071C14] p-7 text-white sm:p-10 lg:p-8">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#57D99A]">
                {t.sidebarEyebrow}
              </span>

              <h3 className="mt-4 text-2xl font-bold leading-tight">
                {t.sidebarTitle}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {t.sidebarDescription}
              </p>

              <div className="my-8 h-px bg-white/10" />

              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/50">
                {t.summary}
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Compass size={19} className="mt-0.5 text-[#57D99A]" />
                  <div>
                    <p className="text-xs text-white/50">{t.experience}</p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedExperience
                        ? locale === "pt"
                          ? selectedExperience.name
                          : selectedExperience.enName
                        : experience || t.select}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={19} className="mt-0.5 text-[#57D99A]" />
                  <div>
                    <p className="text-xs text-white/50">
                      {locale === "pt" ? "Data" : "Date"}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {date
                        ? formatBookingDate(
                            date,
                            locale === "pt" ? "pt-PT" : "en-GB"
                          )
                        : t.select}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users size={19} className="mt-0.5 text-[#57D99A]" />
                  <div>
                    <p className="text-xs text-white/50">{t.participants}</p>
                    <p className="mt-1 text-sm font-semibold">
                      {people}{" "}
                      {Number(people) === 1 ? t.person : t.peoplePlural}
                    </p>
                  </div>
                </div>

                {selectedExperience && (
                  <div className="flex items-start gap-3">
                    <Clock3 size={19} className="mt-0.5 text-[#57D99A]" />
                    <div>
                      <p className="text-xs text-white/50">{t.duration}</p>
                      <p className="mt-1 text-sm font-semibold">
                        {t.toConfirm}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#008C57]">
                  <MessageCircle size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold">{t.whatsappTitle}</p>
                  <p className="mt-1 text-xs text-white/50">
                    {t.whatsappDescription}
                  </p>
                </div>
              </div>
            </div>

          </aside>
        </div>

        <p className="mt-7 text-center text-xs leading-relaxed text-gray-400">
          {t.privacy}
        </p>
      </div>
    </section>
  );
}
