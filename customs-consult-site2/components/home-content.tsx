"use client";

import { useLanguage } from "@/components/language-provider";
import { FaqBlock } from "@/components/faq-block";
import { ContactBlock } from "@/components/contact-block";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Building2,
  Calculator,
  Check,
  ChevronRight,
  FileCheck,
  FileText,
  HelpCircle,
  MessageSquare,
  Package,
  Receipt,
  Search,
  ShieldCheck,
  Store,
  Truck,
  UserPlus,
} from "lucide-react";

const audienceIcons = [Store, Package, Building2, UserPlus] as const;
const serviceIcons = [
  FileText,
  Search,
  Calculator,
  Truck,
  FileCheck,
  ShieldCheck,
  Receipt,
] as const;

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Какие документы нужны для таможенного оформления груза?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Для оформления требуются: контракт (внешнеторговый договор), инвойс, упаковочный лист, транспортные документы (CMR, коносамент, авианакладная), декларация страны происхождения товара, а также разрешительные документы (сертификаты, декларации соответствия, лицензии) при необходимости.",
      },
    },
    {
      "@type": "Question",
      name: "Как рассчитывается стоимость поставки?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Стоимость поставки складывается из цены товара по контракту, транспортных расходов (до границы ЕАЭС и внутри неё), страховки, погрузочно-разгрузочных работ, таможенных платежей (пошлина, НДС, сборы), услуг брокера и возможных дополнительных расходов (хранение, сертификация, маркировка).",
      },
    },
    {
      "@type": "Question",
      name: "Зачем нужен код ТН ВЭД и как его подобрать?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Код ТН ВЭД — это цифровой код товара по единой номенклатуре ЕАЭС. От него зависят ставка ввозной пошлины, необходимость разрешительных документов, меры нетарифного регулирования и запреты.",
      },
    },
    {
      "@type": "Question",
      name: "Нужна ли маркировка товаров при импорте?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Да. Для части товаров нужна маркировка по техническим регламентам ЕАЭС — этикетка, обязательные сведения, знак EAC. Для отдельных категорий дополнительно требуется цифровая маркировка в системе «Честный ЗНАК».",
      },
    },
    {
      "@type": "Question",
      name: "Когда требуется сертификация или декларация соответствия?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Сертификация или декларирование соответствия обязательны для товаров, включённых в единый перечень продукции, подлежащей оценке соответствия по техническим регламентам ЕАЭС (электроника, детские товары, стройматериалы, посуда, средства индивидуальной защиты и многие другие).",
      },
    },
    {
      "@type": "Question",
      name: "Сколько времени занимает таможенное оформление?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Срок выпуска декларации — от нескольких часов до 1–2 рабочих дней при условии полного пакета документов. При необходимости получения сертификатов, лицензий или разрешений срок может увеличиться до 1–4 недель.",
      },
    },
    {
      "@type": "Question",
      name: "Что делать, если таможня прислала запрос?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Запрос таможни — стандартная процедура. Важно оперативно подготовить мотивированный ответ с запрашиваемыми документами и пояснениями. Игнорирование запроса ведёт к отказу в выпуске или административной ответственности.",
      },
    },
    {
      "@type": "Question",
      name: "Что можно сделать заранее, чтобы ускорить импорт?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Заранее можно: проверить код ТН ВЭД и ставки пошлин, получить сертификаты и разрешительные документы, зарегистрироваться в системе «Честный ЗНАК» для маркировки, проверить контракт на соответствие валютного контроля, подготовить полный пакет документов на русском языке.",
      },
    },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Логист‑декларант",
  description:
    "Таможенное оформление и сопровождение импорта для юрлиц, подбор кодов ТН ВЭД, расчёт таможенных платежей, документы, маркировка и сертификация товаров при импорте.",
  url: "https://customsdesk.ru",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+7-963-683-5956",
    contactType: "customer service",
    availableLanguage: ["Russian", "English", "Chinese"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Таможенное оформление и сопровождение импорта для юрлиц",
  provider: {
    "@type": "Organization",
    name: "Логист‑декларант",
  },
  description:
    "Декларирование товаров, подбор кодов ТН ВЭД, расчёт таможенных платежей, подготовка документов, маркировка и сертификация, сопровождение поставок на всех этапах импорта.",
  areaServed: "RU",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Услуги по таможенному оформлению",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Декларирование товаров (ДТ)",
        },
        price: "12000",
        priceCurrency: "RUB",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Подбор кодов ТН ВЭД",
        },
        price: "3000",
        priceCurrency: "RUB",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Расчёт таможенных платежей",
        },
        price: "2000",
        priceCurrency: "RUB",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Расчёт стоимости поставки",
        },
        price: "7000",
        priceCurrency: "RUB",
      },
    ],
  },
};

export function HomeContent() {
  const { t } = useLanguage();

  const scopeItems = (t("scope.items") || "").split("\n").filter(Boolean);

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />

      <section className="relative min-h-[80vh] lg:min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-16 sm:py-20">
        <div className="absolute inset-0 gradient-hero-light pattern-grid opacity-40" />
        <div className="relative max-w-3xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-foreground">
            {t("hero.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("hero.subtitle")}
          </p>
          <p className="text-xl font-semibold text-primary">
            {t("hero.tagline")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#services"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "gap-2"
              )}
            >
              {t("hero.ctaServices")}
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href="#faq"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2"
              )}
            >
              {t("hero.ctaFaq")}
              <HelpCircle className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "gap-2"
              )}
            >
              {t("hero.ctaContact")}
              <MessageSquare className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-20 px-4 py-16 sm:py-20 border-t bg-muted/30"
      >
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("services.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const Icon = serviceIcons[i];
              return (
                <div
                  key={i}
                  className="rounded-xl border bg-card p-6 card-hover flex flex-col"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(`services.${i}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {t(`services.${i}.description`)}
                  </p>
                  {t(`services.${i}.price`) && (
                    <div className="text-xl font-bold text-primary mb-4">
                      {t(`services.${i}.price`)}
                    </div>
                  )}
                  <a
                    href="#contact"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-full gap-2"
                    )}
                  >
                    {t("services.cta")}
                    <MessageSquare className="h-4 w-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="audience" className="px-4 py-16 sm:py-20 border-t">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("audience.title")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((i) => {
              const Icon = audienceIcons[i];
              return (
                <div
                  key={i}
                  className="rounded-xl border bg-card p-6 card-hover"
                >
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(`audience.${i}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`audience.${i}.description`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="scope"
        className="scroll-mt-20 px-4 py-16 sm:py-20 border-t bg-muted/30"
      >
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("scope.title")}
          </h2>
          <div className="rounded-xl border bg-card p-6 sm:p-8 card-hover">
            <ul className="space-y-4">
              {scopeItems.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <span className="text-base text-muted-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 px-4 py-16 sm:py-20 border-t">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("about.title")}
          </h2>
          <div className="rounded-xl border bg-card p-6 sm:p-8 card-hover overflow-hidden">
            <Image
              src="/images/specialist-photo.png"
              alt="Фото Леонида Перминова, специалиста по таможенному оформлению и сопровождению импорта"
              width={140}
              height={140}
              className="block mx-auto mb-4 sm:mx-0 sm:float-left sm:mr-6 sm:mb-4 rounded-full object-cover"
            />
            <div className="space-y-4 text-left">
              <p className="text-base text-muted-foreground leading-relaxed">
                {t("about.text")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-20 px-4 py-16 sm:py-20 border-t bg-muted/30"
      >
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("faq.title")}
          </h2>
          <FaqBlock />
        </div>
      </section>

      <section
        id="labeling"
        className="scroll-mt-20 px-4 py-16 sm:py-20 border-t"
      >
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("labeling.title")}
          </h2>
          <div className="rounded-xl border bg-card p-6 sm:p-8 card-hover">
            <div className="flex gap-3 mb-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t("labeling.text")}
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "gap-2"
                )}
              >
                {t("services.cta")}
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-20 px-4 py-16 sm:py-20 border-t bg-muted/30"
      >
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("contact.title")}
          </h2>
          <ContactBlock />
        </div>
      </section>
    </div>
  );
}
