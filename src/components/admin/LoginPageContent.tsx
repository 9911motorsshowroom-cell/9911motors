"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LoginForm } from "./LoginForm";

export function LoginPageContent() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface-2 p-8 shadow-xl">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="9911 Motors"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <span className="text-sm font-semibold tracking-[0.3em]">MOTORS</span>
          </Link>
          <h1 className="mt-6 font-display text-2xl font-bold">{t.admin.login}</h1>
          <p className="mt-1 text-sm text-muted">{t.admin.loginSubtitle}</p>
        </div>

        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
