"use client";

import Image from "next/image";
import { useLocale } from "@/contexts/LocaleContext";

export default function LogosSection() {
  const { t } = useLocale();

  return (
    <section className="border-y border-border bg-surface py-12">
      <div className="landing-grid">
        <div className="landing-inner flex flex-col items-center gap-6">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--theme-text)] opacity-40">
            {t("logos.trust")}
          </span>
          <Image
            src="/dabl_logo_clean.png"
            alt="Dabla"
            width={220}
            height={80}
            className="object-contain h-20 w-auto"
          />
        </div>
      </div>
    </section>
  );
}
