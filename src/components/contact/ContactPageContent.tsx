"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteConfig } from "@/lib/config";
import { ContactForm } from "./ContactForm";

export function ContactPageContent() {
  const { t, locale } = useLanguage();

  const infoCards = [
    {
      icon: MapPin,
      label: t.contact.visitUs,
      value: locale === "mn" ? siteConfig.addressMn : siteConfig.address,
    },
    {
      icon: Phone,
      label: t.contact.callUs,
      value: siteConfig.phone,
      href: siteConfig.phoneHref,
    },
    {
      icon: Mail,
      label: t.contact.emailUs,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Clock,
      label: t.contact.hours,
      value: t.contact.hoursValue,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">{t.contact.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted">{t.contact.subtitle}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {infoCards.map((card) => {
              const Comp = card.href ? "a" : "div";
              return (
                <Comp
                  key={card.label}
                  {...(card.href ? { href: card.href } : {})}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-2 p-5 transition-colors hover:border-gold/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <card.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">{card.label}</p>
                    <p className="mt-1 font-semibold">{card.value}</p>
                  </div>
                </Comp>
              );
            })}
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            <iframe
              title="9911 Motors location"
              src="https://www.google.com/maps?q=Sky+Garden+Khan-Uul+District+Ulaanbaatar+Mongolia&output=embed"
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-2 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold">{t.contact.formTitle}</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
