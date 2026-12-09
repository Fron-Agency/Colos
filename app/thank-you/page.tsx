"use client";

import Link from "@/components/localized-link";
import { useLanguage } from "@/components/app-shell";
import { existingTranslation } from "@/lib/translations";
import { cx, s } from "@/components/interior/ui";

export default function ThankYouPage() {
  const { lang } = useLanguage();
  const text = existingTranslation(lang);

  return (
    <main className={cx(s.scope, s.root)}>
      <div className={s.wrap}>
        <section className={s.empty}>
          <div>
            <span className={s.iconBox} aria-hidden="true">✓</span>
            <h1 className={s.h2}>{text.applicationModal.applicationSentTitle}</h1>
            <p>{text.applicationModal.applicationSentDescription}</p>
            <Link href="/" className={s.btn}>
              {text.navigation.home}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
