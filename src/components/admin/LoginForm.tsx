"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { signIn, type LoginState } from "@/app/admin/login/actions";

const initialState: LoginState = {};

function SubmitButton() {
  const { t } = useLanguage();
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-gold px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.01] disabled:opacity-60"
    >
      {pending ? t.admin.signingIn : t.admin.signIn}
    </button>
  );
}

export function LoginForm() {
  const { t } = useLanguage();
  const [state, formAction] = useActionState(signIn, initialState);

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium" htmlFor="email">
          {t.admin.email}
        </label>
        <input id="email" name="email" type="email" required className={inputClass} />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium" htmlFor="password">
          {t.admin.password}
        </label>
        <input id="password" name="password" type="password" required className={inputClass} />
      </div>

      {state.error && (
        <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {t.admin.invalidCredentials}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
