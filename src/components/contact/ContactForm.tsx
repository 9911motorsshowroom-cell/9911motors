"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, XCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { submitContactMessage, type ContactFormState } from "@/app/contact/actions";

const initialState: ContactFormState = { status: "idle" };

function SubmitButton() {
  const { t } = useLanguage();
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.01] disabled:opacity-60"
    >
      {pending ? t.contact.sending : t.contact.send}
    </button>
  );
}

export function ContactForm() {
  const { t } = useLanguage();
  const [state, formAction] = useActionState(submitContactMessage, initialState);

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
  const labelClass = "mb-1.5 block text-sm font-medium";

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            {t.contact.name}
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">
            {t.contact.email}
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="phone">
          {t.contact.phone}
        </label>
        <input id="phone" name="phone" type="tel" className={inputClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          {t.contact.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder={t.contact.messagePlaceholder}
          className={inputClass}
        />
      </div>

      <SubmitButton />

      {state.status === "success" && (
        <p className="flex items-center gap-2 rounded-lg bg-green-500/10 px-4 py-3 text-sm text-green-500">
          <CheckCircle2 size={16} />
          {t.contact.successMessage}
        </p>
      )}
      {state.status === "error" && (
        <p className="flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-500">
          <XCircle size={16} />
          {t.contact.errorMessage}
        </p>
      )}
    </form>
  );
}
