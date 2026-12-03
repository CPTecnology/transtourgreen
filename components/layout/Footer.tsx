
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  
  MapPin,
  Phone,
  UserRound,
  MessageCircle,
  Camera,
} from "lucide-react";
import { useLanguage } from "@/components/anguageProvider";

const navigation = {
  PT: [
    { label: "Experiências", href: "/experiences" },
    { label: "Destinos", href: "/#destinations" },
    { label: "Sobre nós", href: "/#sobre-nos" },
    { label: "Contactos", href: "/contact" },
  ],
  EN: [
    { label: "Experiences", href: "/experiences" },
    { label: "Destinations", href: "/#destinations" },
    { label: "About us", href: "/#sobre-nos" },
    { label: "Contact", href: "/contact" },
  ],
};

const experiences = [
  { href: "/experiences/volta-ilha-sao-vicente" },
  { href: "/experiences/snorkeling-tartarugas" },
  { href: "/experiences/tour-santo-antao" },
  { href: "/experiences/transfer-aeroporto" },
];

export default function Footer() {
  const { language } = useLanguage();
  const t =
    language === "PT"
      ? {
          tagline: "São Vicente ao seu ritmo.",
          description:
            "Passeios guiados, experiências e transfers em São Vicente e Santo Antão, Cabo Verde.",
          contact: "Fale connosco",
          navigation: "Navegação",
          experiences: "Experiências",
          contacts: "Contactos",
          guide: "Guia José Mindelo",
          location: "Mindelo, São Vicente, Cabo Verde",
          copyright: "Todos os direitos reservados.",
          developed: "Website desenvolvido por",
          backToTop: "Voltar ao topo",
          whatsappMessage:
            "Olá! Gostaria de obter informações sobre os vossos serviços.",
          experienceNames: [
            "Volta à ilha de São Vicente",
            "Snorkeling com tartarugas",
            "Tour de Santo Antão",
            "Transfer do Aeroporto Cesária Évora",
          ],
        }
      : {
          tagline: "São Vicente at your own pace.",
          description:
            "Guided tours, experiences and transfers in São Vicente and Santo Antão, Cape Verde.",
          contact: "Get in touch",
          navigation: "Navigation",
          experiences: "Experiences",
          contacts: "Contact",
          guide: "Guide José Mindelo",
          location: "Mindelo, São Vicente, Cape Verde",
          copyright: "All rights reserved.",
          developed: "Website developed by",
          backToTop: "Back to top",
          whatsappMessage:
            "Hello! I would like information about your services.",
          experienceNames: [
            "São Vicente Island Tour",
            "Snorkeling with turtles",
            "Santo Antão Tour",
            "Cesária Évora Airport Transfer",
          ],
        };
  const whatsappLink = `https://wa.me/2389940171?text=${encodeURIComponent(
    t.whatsappMessage
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#030C08] text-white">

      {/* TOP DECORATIVE AREA */}
      <div className="relative h-16 overflow-hidden bg-[#064E36]">
        <div className="absolute -bottom-16 left-[-5%] h-32 w-[110%] rounded-[50%] bg-[#030C08]" />

        <div className="absolute -bottom-20 left-[-5%] h-32 w-[110%] rounded-[50%] border-t border-[#19B866]/30" />
      </div>

      {/* FOOTER CONTENT */}
      <div className="mx-auto max-w-[1500px] px-6 pb-8 pt-8 sm:px-10 lg:px-12">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.1fr_1.15fr] lg:gap-10">

          {/* BRAND */}
          <div className="max-w-sm">

            <Link
              href="/"
              aria-label={`Trans Tour Green Monte - ${
                language === "PT" ? "Início" : "Home"
              }`}
              className="inline-block"
            >
              <Image
                src="/images/brand/logoo.png"
                alt="Trans Tour Green Monte"
                width={150}
                height={100}
                className="h-40 w-40 object-contain"
              />
            </Link>

            <h3 className=" font-serif text-2xl italic text-[#B8E6C5]">
              {t.tagline}
            </h3>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/60">
              {t.description}
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-[#19B866] transition-colors hover:text-[#6BE5A0]"
            >
              {t.contact}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[#19B866]">
              {t.navigation}
            </h4>

            <ul className="space-y-4">
              {navigation[language].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-[#19B866]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* EXPERIENCES */}
          <div>
            <h4 className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[#19B866]">
              {t.experiences}
            </h4>

            <ul className="space-y-4">
              {experiences.map((experience, index) => (
                <li key={experience.href}>
                  <Link
                    href={experience.href}
                    className="inline-block text-sm leading-6 text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-[#19B866]"
                  >
                    {t.experienceNames[index]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACTS */}
          <div>
            <h4 className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[#19B866]">
              {t.contacts}
            </h4>

            <div className="space-y-5">

              <div className="flex items-start gap-3 text-sm text-white/65">
                <UserRound
                  size={18}
                  className="mt-0.5 shrink-0 text-[#19B866]"
                />
                <span>{t.guide}</span>
              </div>

              <div className="flex items-start gap-3 text-sm text-white/65">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#19B866]"
                />
                <span>{t.location}</span>
              </div>

              <a
                href="tel:+2389940171"
                className="flex items-center gap-3 text-sm text-white/65 transition hover:text-[#19B866]"
              >
                <Phone size={18} className="shrink-0 text-[#19B866]" />
                +238 994 01 71
              </a>

              <a
                href="https://www.instagram.com/driver_jose_mindelo/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/65 transition hover:text-[#19B866]"
              >
                <Camera size={18}  className="shrink-0 text-[#19B866]" />
                @driver_jose_mindelo
              </a>

            </div>

            {/* SOCIAL NETWORKS */}
            <div className="mt-8 flex items-center gap-3">

              <a
                href="https://www.instagram.com/driver_jose_mindelo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-[#19B866] hover:bg-[#19B866] hover:text-[#03140C]"
              >
                <Camera size={18} />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-[#19B866] hover:bg-[#19B866] hover:text-[#03140C]"
              >
                <MessageCircle size={19} />
              </a>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-6 text-white/40">
            © 2026 Trans Tour Green Monte. 
            {t.copyright}
          </p>

          <p className="text-xs text-white/40">
            {t.developed}{" "}
            <Link href="https://www.cristianypires.cv" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/70">
              Cristiany Pires
            </Link>
          </p>

        </div>
      </div>

      {/* BACK TO TOP */}
      <a
        href="#top"
        aria-label={t.backToTop}
        className="absolute bottom-8 right-8 hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#19B866] hover:bg-[#19B866] hover:text-[#03140C] sm:flex"
      >
        <ArrowUp size={19} />
      </a>

    </footer>
  );
}
