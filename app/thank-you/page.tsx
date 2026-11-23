"use client";

import Link from "@/components/localized-link";
import { useLanguage } from "@/components/app-shell";
import { existingTranslation } from "@/lib/translations";

export default function ThankYouPage() {
  const { lang } = useLanguage();
  const text = existingTranslation(lang);

  return (
    <main className="flex min-h-[65vh] items-center justify-center px-4 py-16">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-green-300 bg-green-50 text-2xl text-green-600">
          ✓
        </div>
        <h1 className="mb-3 text-2xl font-semibold text-slate-900">
          {text.applicationModal.applicationSentTitle}
        </h1>
        <p className="mb-7 text-slate-600">
          {text.applicationModal.applicationSentDescription}
        </p>
        <Link
          href="/"
          className="inline-flex rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          {text.navigation.home}
        </Link>
      </section>
    </main>
  );
}
