
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/anguageProvider";

const navigation = {
  PT: [
    { label: "Início", href: "/" },
    { label: "Experiências", href: "/experiences" },
    { label: "Galeria", href: "/gallery" },
    { label: "Sobre nós", href: "/#sobre-nos" },
    { label: "Contactos", href: "/contact" },
  ],
  EN: [
    { label: "Home", href: "/" },
    { label: "Experiences", href: "/experiences" },
    { label: "Gallery", href: "/gallery" },
    { label: "About us", href: "/#sobre-nos" },
    { label: "Contact", href: "/contact" },
  ],
};

const WHATSAPP = "2389940171";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t =
    language === "PT"
      ? {
          booking: "Reservar tour",
          mobileBooking: "Reservar experiência",
          location: "São Vicente, Cabo Verde",
          openMenu: "Abrir menu",
          closeMenu: "Fechar menu",
          navigation: "Navegação principal",
          bookingMessage:
            "Olá! Gostaria de obter informações sobre os passeios da Trans Tour Green Monte.",
        }
      : {
          booking: "Book a tour",
          mobileBooking: "Book an experience",
          location: "São Vicente, Cape Verde",
          openMenu: "Open menu",
          closeMenu: "Close menu",
          navigation: "Main navigation",
          bookingMessage:
            "Hello! I would like information about the tours offered by Trans Tour Green Monte.",
        };
  const bookingLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    t.bookingMessage
  )}`;

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Bloquear scroll quando o menu mobile estiver aberto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Página ativa
  const isActive = (href: string) => {
    const [path] = href.split("#");

    if (path === "/") {
      return pathname === "/";
    }

    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3"
            : "py-4"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1500px] items-center justify-between rounded-full px-5 transition-all duration-500 sm:px-7 ${
            scrolled
              ? "border border-white/10 bg-[#030C08]/95 py-2 shadow-xl shadow-black/20 backdrop-blur-2xl"
              : "border border-white/10 bg-black/10 py-2 backdrop-blur-md"
          }`}
        >
          {/* LOGO */}
          <Link
            href="/"
            aria-label={`Trans Tour Green Monte - ${
              language === "PT" ? "Início" : "Home"
            }`}
            className="relative z-[60] shrink-0 ml-20"
          >
            <Image
              src="/images/brand/logoo.png"
              alt="Trans Tour Green Monte"
              width={120}
              height={75}
              priority
              className="h-20 w-auto object-contain sm:h-14"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label={t.navigation}
            className="hidden items-center gap-1 xl:flex"
          >
            {navigation[language].map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-3 text-sm font-semibold transition-colors duration-300 ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}

                  {active && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* LANGUAGE */}
            <div className="flex items-center rounded-full border border-white/20 bg-black/20 p-1">
              {(["PT", "EN"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                    language === lang
                      ? "bg-[#19B866] text-[#03140C]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* BOOKING */}
            <a
              href={bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#19B866] px-6 py-3 text-sm font-semibold text-[#03140C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35D481] hover:shadow-lg hover:shadow-[#19B866]/20"
            >
              {t.booking}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#030C08] px-7 pb-10 pt-28 lg:hidden"
          >
            {/* DECORATIVE LIGHT */}
            <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#19B866]/10 blur-[100px]" />

            {/* NAVIGATION */}
            <nav className="relative flex flex-1 flex-col justify-center">
              {navigation[language].map((item, index) => {
                const active = isActive(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center justify-between border-b border-white/10 py-4 text-xl font-semibold transition-colors ${
                        active
                          ? "text-[#19B866]"
                          : "text-white hover:text-[#19B866]"
                      }`}
                    >
                      {item.label}

                      <ArrowUpRight
                        size={19}
                        className="text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#19B866]"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* MOBILE FOOTER */}
            <div className="relative space-y-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setLanguage("PT")}
                  className={`rounded-full border px-5 py-2 text-sm ${
                    language === "PT"
                      ? "border-[#19B866] bg-[#19B866] text-[#03140C]"
                      : "border-white/20 text-white"
                  }`}
                >
                  Português
                </button>

                <button
                  type="button"
                  onClick={() => setLanguage("EN")}
                  className={`rounded-full border px-5 py-2 text-sm ${
                    language === "EN"
                      ? "border-[#19B866] bg-[#19B866] text-[#03140C]"
                      : "border-white/20 text-white"
                  }`}
                >
                  English
                </button>
              </div>

              <a
                href={bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#19B866] py-4 font-semibold text-[#03140C] transition hover:bg-[#35D481]"
              >
                <MessageCircle size={19} />
                {t.mobileBooking}
              </a>

              <p className="text-center text-xs text-white/40">
                {t.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
