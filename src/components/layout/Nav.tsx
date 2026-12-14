"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { openEnquiryModal } from "@/components/ui/EnquiryModal";

/**
 * Transparent over the hero (dark text on the pale sky), turns into a frosted ivory bar
 * once the hero has scrolled away. The active link follows the section in
 * view. Below xl the links move into a full-screen menu.
 */
export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("/#home");

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
      return;
    }
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Scroll-spy for the active pill. Watch every homepage section, not only
    // the ones in the menu: when the hero or the videos are in view, no menu
    // item matches, so the pill clears instead of staying on the last one.
    const els = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`/#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [isHome]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // The hero opens on a pale sky, so the nav stays dark-on-light throughout.
  const light = false;

  return (
    <>
      <header
        data-hero-ui
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter,box-shadow] duration-300 ${
          !open
            ? solid
              ? "bg-ivory/92 text-ink shadow-[0_1px_0_rgba(17,17,16,0.08)] backdrop-blur-xl"
              : "bg-ivory/80 text-ink border-ink/8 border-b backdrop-blur-md"
            : "text-ink"
        }`}
      >
        <nav className="px-gutter flex h-[var(--nav-h)] items-center justify-between gap-4">
          <Link href="/#home" aria-label={`${site.developer} — ${site.name} home`} className="relative z-10">
            <Logo tone={light ? "light" : "brand"} compact />
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {site.nav.map((item) => {
              const on = isHome && active === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={on ? "true" : undefined}
                    className={`rounded-full px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 ${
                      on
                        ? light
                          ? "bg-paper text-forest"
                          : "bg-forest text-ivory"
                        : light
                          ? "bg-paper/15 backdrop-blur-md hover:bg-paper/30"
                          : "hover:bg-ink/[0.06]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className={`hidden cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 sm:inline-flex ${
                light ? "bg-paper text-forest hover:bg-ivory" : "bg-forest text-ivory hover:bg-forest-deep"
              }`}
            >
              Book a Site Visit
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 grid h-11 w-11 place-items-center rounded-full xl:hidden"
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute top-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="bg-ivory fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto px-[var(--gutter)] pt-28 pb-10 xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display block py-1.5 text-[clamp(36px,9.5vw,64px)]"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex items-end justify-between gap-4 text-sm">
              <div className="text-stone space-y-1">
                <a href={site.phoneHref} className="text-ink block text-[16px] font-medium">
                  {site.phone}
                </a>
                <p>{site.address}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openEnquiryModal();
                }}
                className="bg-forest text-ivory cursor-pointer rounded-full px-5 py-3 font-medium whitespace-nowrap"
              >
                Book a Site Visit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
