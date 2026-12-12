"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site, siteVisitMessage, whatsappLink } from "@/lib/site";
import { EnquiryForm, WhatsAppIcon } from "@/components/ui/EnquiryForm";

/**
 * Enquiry / lead generation. Brand-green ground with copy and direct
 * contact on the left, the call-back form on an ivory card on the right.
 */
export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-c-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from(q("[data-c-item]"), {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.07,
        scrollTrigger: { trigger: root.current, start: "top 60%" },
      });
      gsap.from(q("[data-c-card]"), {
        y: 80,
        autoAlpha: 0,
        duration: 1.4,
        scrollTrigger: { trigger: q("[data-c-card]")[0], start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-title"
      className="bg-forest text-ivory relative overflow-hidden py-24 md:py-32"
    >
      <div className="px-gutter grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p data-c-item className="eyebrow text-gold mb-6">
            Enquire
          </p>
          <h2 id="contact-title" className="display text-[clamp(42px,4.4vw,78px)] lg:whitespace-nowrap">
            {["Your Dream Plot", "Could Be Here."].map((l) => (
              <span key={l} className="line-mask">
                <span data-c-line>{l}</span>
              </span>
            ))}
          </h2>
          <div className="text-ivory/75 mt-8 max-w-[430px] space-y-3 text-[15px] leading-relaxed">
            <p data-c-item>Looking for the perfect space to build your dream home?</p>
            <p data-c-item>
              Our team is ready to help you understand the available plot options and arrange a
              personal site visit.
            </p>
          </div>

          <div data-c-item className="border-ivory/15 mt-12 border-t pt-8">
            <p className="text-ivory/50 text-[11px] tracking-[0.18em] uppercase">Call us directly</p>
            <a
              href={site.phoneHref}
              className="font-display hover:text-gold mt-2 block text-[clamp(34px,3.6vw,54px)] leading-none font-medium tracking-[-0.03em] transition-colors"
            >
              {site.phone}
            </a>
            <p className="text-ivory/60 mt-3 text-[14px]">{site.name} · {site.address}</p>
          </div>

          <a
            data-c-item
            href={whatsappLink(siteVisitMessage)}
            target="_blank"
            rel="noreferrer"
            className="border-ivory/25 hover:bg-ivory hover:text-forest mt-8 inline-flex items-center gap-3 rounded-full border py-3 pr-6 pl-4 text-[14px] font-medium transition-colors"
          >
            <WhatsAppIcon size={20} />
            Message us on WhatsApp
          </a>
        </div>

        <div className="lg:col-span-7 lg:pl-[4vw]">
          <div data-c-card className="bg-ivory text-ink rounded-[28px] p-6 sm:p-10 lg:sticky lg:top-[calc(var(--nav-h)+24px)]">
            <div className="mb-8">
              <h3 className="font-display text-[clamp(26px,2.4vw,36px)] leading-tight font-medium tracking-[-0.03em]">
                Request a call back
              </h3>
              <p className="text-stone mt-1 text-[13px]">We&apos;ll call you to discuss plots and arrange a site visit.</p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
