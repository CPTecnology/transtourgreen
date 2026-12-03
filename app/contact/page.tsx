
"use client";

import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  UserRound,
  ArrowUpRight,
  Send,
} from "lucide-react";

import FinalCTA from "@/components/home/FinalCTA";
import { useLanguage } from "@/components/anguageProvider";
import PageBanner from "@/components/PageBanner";

const content = {
  PT: {
    breadcrumb: "Contactos",
    title: "Estamos aqui para ajudar a preparar a sua viagem.",
    intro: "Entre em contacto connosco. Será um prazer ajudá-lo.",
    location: "Localização",
    address: "Mindelo, São Vicente, Cabo Verde",
    phone: "Telefone",
    guide: "Guia turístico",
    name: "Nome",
    subject: "Assunto",
    message: "Mensagem",
    namePlaceholder: "O seu nome",
    subjectPlaceholder: "Como podemos ajudar?",
    messagePlaceholder: "Escreva a sua mensagem...",
    submit: "Enviar pelo WhatsApp",
    required: "Preencha o seu nome e a mensagem.",
    mapTitle: "Localização da Trans Tour Green Monte em Mindelo",
    sendHeading: "Envie-nos uma mensagem.",
    whatsappNote: "Será encaminhado para o WhatsApp da nossa equipa.",
    greeting: (name: string) => `Olá, sou ${name}.`,
    subjectLabel: "Assunto",
    messageLabel: "Mensagem",
  },
  EN: {
    breadcrumb: "Contact",
    title: "We are here to help you plan your trip.",
    intro: "Get in touch with us. We will be happy to help.",
    location: "Location",
    address: "Mindelo, São Vicente, Cape Verde",
    phone: "Phone",
    guide: "Tour guide",
    name: "Name",
    subject: "Subject",
    message: "Message",
    namePlaceholder: "Your name",
    subjectPlaceholder: "How can we help?",
    messagePlaceholder: "Write your message...",
    submit: "Send via WhatsApp",
    required: "Please enter your name and message.",
    mapTitle: "Trans Tour Green Monte location in Mindelo",
    sendHeading: "Send us a message.",
    whatsappNote: "You will be redirected to our team's WhatsApp.",
    greeting: (name: string) => `Hello, my name is ${name}.`,
    subjectLabel: "Subject",
    messageLabel: "Message",
  },
};

export default function ContactPageContent() {
  const { language } = useLanguage();
  const t = content[language];

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !message.trim()) {
      setError(true);
      return;
    }

    setError(false);

    const whatsappMessage = [
      t.greeting(name.trim()),
      subject ? `${t.subjectLabel}: ${subject.trim()}` : "",
      `${t.messageLabel}: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/2389940171?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-[#F5F7F2]">
      <PageBanner
        breadcrumb={t.breadcrumb}
        title={t.title}
        image="/images/fund1.jpg"
      />

      <section className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* CONTACT INFORMATION */}
          <div>
            <p className="mb-8 max-w-md text-base leading-8 text-[#526259]">
              {t.intro}
            </p>

            <div className="space-y-7">

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#008C57]/10 text-[#008C57]">
                  <MapPin size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#071C14]">
                    {t.location}
                  </h3>
                  <p className="mt-1 text-sm text-[#526259]">
                    {t.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#008C57]/10 text-[#008C57]">
                  <Phone size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#071C14]">
                    {t.phone}
                  </h3>
                  <a
                    href="tel:+2389940171"
                    className="mt-1 block text-sm text-[#526259] transition hover:text-[#008C57]"
                  >
                    +238 994 0171
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#008C57]/10 text-[#008C57]">
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#071C14]">
                    Instagram
                  </h3>
                  <a
                    href="https://instagram.com/driver_jose_mindelo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-1 text-sm text-[#526259] hover:text-[#008C57]"
                  >
                    @driver_jose_mindelo
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#008C57]/10 text-[#008C57]">
                  <UserRound size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#071C14]">
                    {t.guide}
                  </h3>
                  <p className="mt-1 text-sm text-[#526259]">
                    José Mindelo
                  </p>
                </div>
              </div>
            </div>

            {/* MAP */}
            <div className="mt-9 h-[260px] overflow-hidden rounded-[22px] border border-[#008C57]/10 shadow-sm">
              <iframe
                title={t.mapTitle}
                src="https://maps.google.com/maps?q=Mindelo%2C%20Sao%20Vicente%2C%20Cabo%20Verde&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="h-fit rounded-[26px] border border-[#071C14]/5 bg-white p-6 shadow-[0_15px_45px_rgba(0,0,0,0.07)] sm:p-9">

            <div className="mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#008C57]">
                {t.breadcrumb}
              </span>

              <h2 className="mt-3 text-2xl font-bold text-[#071C14] sm:text-3xl">
                {t.sendHeading}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label htmlFor="contact-name" className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#526259]">
                  {t.name}
                </label>

                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="h-12 w-full rounded-xl border border-[#D8E2D9] bg-white px-4 text-sm text-[#071C14] outline-none transition focus:border-[#008C57] focus:ring-2 focus:ring-[#008C57]/10"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#526259]">
                  {t.subject}
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.subjectPlaceholder}
                  className="h-12 w-full rounded-xl border border-[#D8E2D9] bg-white px-4 text-sm text-[#071C14] outline-none transition focus:border-[#008C57] focus:ring-2 focus:ring-[#008C57]/10"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#526259]">
                  {t.message}
                </label>

                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  rows={6}
                  required
                  className="w-full resize-y rounded-xl border border-[#D8E2D9] bg-white p-4 text-sm text-[#071C14] outline-none transition focus:border-[#008C57] focus:ring-2 focus:ring-[#008C57]/10"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {t.required}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#008C57] px-6 text-sm font-bold text-white transition hover:bg-[#19B866] hover:shadow-lg hover:shadow-[#008C57]/20"
              >
                <Send size={17} />
                {t.submit}
              </button>

              <p className="text-center text-xs text-[#849188]">
                {t.whatsappNote}
              </p>
            </form>
          </div>

        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
