"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, siteVisitMessage, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/EnquiryForm";
import { openEnquiryModal } from "@/components/ui/EnquiryModal";

/**
 * Site-wide conversion shortcut:
 * - Desktop: floating WhatsApp button after scrolling past the hero.
 * - Mobile: sticky bottom bar with Call, WhatsApp, and Book Visit actions.
 * Both hide when #contact or <footer> is in view so they never cover form fields.
 */
export function WhatsAppFloat() {
  const [pastHero, setPastHero] = useState(false);
  const [inContact, setInContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [document.getElementById("contact"), document.querySelector("footer")].filter(
      Boolean,
    ) as Element[];
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setInContact(visible.size > 0);
      },
      { threshold: 0.05 },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const showDesktop = pastHero && !inContact;
  const showMobile = !inContact;

  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <AnimatePresence>
        {showDesktop && (
          <motion.a
            href={whatsappLink(siteVisitMessage)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Chat with ${site.name} on WhatsApp`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="bg-forest text-ivory fixed right-[var(--gutter)] bottom-[var(--gutter)] z-40 hidden h-14 w-14 place-items-center rounded-full shadow-[0_18px_40px_-12px_rgba(18,61,31,0.6)] md:grid"
          >
            <WhatsAppIcon size={24} />
          </motion.a>
        )}
      </AnimatePresence>

      {/* Mobile sticky Call / WhatsApp / Book Visit bar */}
      <AnimatePresence>
        {showMobile && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-ivory/95 border-ink/12 fixed inset-x-0 bottom-0 z-40 border-t px-3 py-2.5 backdrop-blur-lg md:hidden"
          >
            <div className="grid grid-cols-3 gap-2 text-[12.5px] font-medium">
              <a
                href={site.phoneHref}
                className="border-ink/15 bg-paper text-ink flex items-center justify-center gap-1.5 rounded-full border py-2.5"
              >
                Call
              </a>
              <a
                href={whatsappLink(siteVisitMessage)}
                target="_blank"
                rel="noreferrer"
                className="bg-forest text-ivory flex items-center justify-center gap-1.5 rounded-full py-2.5"
              >
                <WhatsAppIcon size={15} />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="bg-gold text-ink flex cursor-pointer items-center justify-center rounded-full py-2.5"
              >
                Book Visit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
