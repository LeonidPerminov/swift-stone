"use client";

import { useLanguage } from "@/components/language-provider";
import { localeLabels, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const locales: Locale[] = ["ru", "en", "zh"];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-0.5 border rounded-lg p-0.5">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={cn(
            "px-2 py-1 text-xs font-medium rounded-md transition-colors",
            locale === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {localeLabels[l]}
        </button>
      ))}
    </div>
  );
}
