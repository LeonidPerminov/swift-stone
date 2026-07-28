"use client";

import { useLanguage } from "@/components/language-provider";
import { EmailText } from "@/components/email-link";

export function LanguageAwareAppName() {
  const { t } = useLanguage();
  return <>{t("nav.appName")}</>;
}

export function LanguageAwareFooter() {
  return (
    <>
      <LanguageAwareFooterContent />
    </>
  );
}

function LanguageAwareFooterContent() {
  const { t } = useLanguage();
  return (
    <>
      © {new Date().getFullYear()} {t("nav.appName")}. {t("footer.copyright")}
      <br />
      <EmailText />
      <br />
      ИП Перминов Л.В., ОГРНИП 326774600394928
    </>
  );
}
