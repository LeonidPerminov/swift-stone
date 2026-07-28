"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";

export function FaqBlock() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLanguage();
  const faqCount = 8;

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {Array.from({ length: faqCount }, (_, i) => i).map((index) => (
        <div key={index} className="rounded-xl border bg-card overflow-hidden">
          <button
            type="button"
            onClick={() => toggle(index)}
            className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-muted/50 transition-colors"
          >
            <span className="font-medium text-sm sm:text-base">
              {t(`faq.${index}.question`)}
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                openIndex === index && "rotate-180"
              )}
            />
          </button>
          <div
            className={cn(
              "grid transition-all duration-200",
              openIndex === index
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="overflow-hidden">
              <p className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                {t(`faq.${index}.answer`)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
