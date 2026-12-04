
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
  MapPin,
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
  const [lastPathname, setLastPathname] = useState(pathname);

  const { language, setLanguage } = useLanguage();

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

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
          menuEyebrow: "Descubra Cabo Verde",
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
          menuEyebrow: "Discover Cape Verde",
        };

  const bookingLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    t.bookingMessage
  )}`;

  // SCROLL DETECTION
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

  // LOCK SCROLL AND SUPPORT ESCAPE
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

 // ACTIVE PAGE
const isActive = (href: string) => {
  if (href.includes("#")) {
    return false;
  }

  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};



  return (
    <>
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <div
          className={`mx-auto flex max-w-[1450px] items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-7 ${
            scrolled
              ? "border border-white/10 bg-[#030C08]/95 py-2 shadow-xl shadow-black/20 backdrop-blur-2xl"
              : "border border-white/10 bg-black/20 py-2.5 backdrop-blur-xl"
          }`}
        >
          {/* LOGO */}
          <Link
            href="/"
            aria-label="Trans Tour Green Monte - Home"
            className="relative z-[60] flex shrink-0 items-center"
          >
            <Image
              src="/images/brand/logoo.png"
              alt="Trans Tour Green Monte"
              width={140}
              height={88}
              priority
              className="ml-15 rounded-4xl h-12 w-auto object-contain sm:h-14"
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
                  className={`relative rounded-full px-4 py-3 text-[13px] font-semibold transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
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

                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 xl:flex">
            {/* LANGUAGE */}
            <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-1">
              {(["PT", "EN"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  className={`rounded-full px-3 py-2 text-[11px] font-bold transition-all ${
                    language === lang
                      ? "bg-[#19B866] text-[#03140C]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* BOOKING */}
            <a
              href="/reservar"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#19B866] px-6 py-3 text-[13px] font-bold text-[#03140C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35D481] hover:shadow-lg hover:shadow-[#19B866]/20"
            >
              {t.booking}

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#030C08] px-7 pb-8 pt-28 xl:hidden"
          >
            {/* BACKGROUND DECORATION */}
            <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#19B866]/10 blur-[100px]" />

            <div className="pointer-events-none absolute -left-32 bottom-20 h-72 w-72 rounded-full bg-[#19B866]/5 blur-[100px]" />

            {/* MENU INTRO */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative mb-8"
            >
              <span className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#35D481]">
                <span className="h-px w-8 bg-[#19B866]" />
                {t.menuEyebrow}
              </span>
            </motion.div>

            {/* NAVIGATION */}
            <nav className="relative flex flex-1 flex-col justify-center">
              {navigation[language].map((item, index) => {
                const active = isActive(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.07,
                      duration: 0.4,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center justify-between border-b border-white/10 py-5 text-2xl font-semibold tracking-tight transition-colors ${
                        active
                          ? "text-[#35D481]"
                          : "text-white hover:text-[#35D481]"
                      }`}
                    >
                      <span>{item.label}</span>

                      <ArrowUpRight
                        size={21}
                        className="text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#35D481]"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* MOBILE FOOTER */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="relative mt-10 space-y-6"
            >
              {/* LANGUAGE SELECTOR */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  Language
                </span>

                <div className="flex items-center gap-2">
                  {(["PT", "EN"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      aria-pressed={language === lang}
                      className={`rounded-full border px-5 py-2 text-xs font-bold transition-all ${
                        language === lang
                          ? "border-[#19B866] bg-[#19B866] text-[#03140C]"
                          : "border-white/20 text-white hover:border-white/50"
                      }`}
                    >
                      {lang === "PT" ? "Português" : "English"}
                    </button>
                  ))}
                </div>
              </div>

              {/* WHATSAPP BOOKING */}
              <Link
  href="/reservar"
  onClick={() => setMenuOpen(false)}
  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#19B866] py-4 text-sm font-bold text-[#03140C] transition-all duration-300 hover:bg-[#35D481] hover:shadow-lg hover:shadow-[#19B866]/20"
>
  <MessageCircle size={19} />

  {t.mobileBooking}

  <ArrowUpRight
    size={20}
    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
  />
</Link>

              {/* LOCATION */}
              <div className="flex items-center justify-center gap-2 text-xs text-white/40">
                <MapPin size={14} className="text-[#19B866]" />
                {t.location}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
