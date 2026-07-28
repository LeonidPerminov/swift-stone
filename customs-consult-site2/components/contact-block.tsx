"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Mail,
  MessageCircle,
  Send,
  SendHorizonal,
  Phone,
  User,
  FileText,
} from "lucide-react";
import { useState } from "react";
import { EmailLink } from "@/components/email-link";
import { toast } from "sonner";
import { z } from "zod";
import { useLanguage } from "@/components/language-provider";

export function ContactBlock() {
  const { t } = useLanguage();

  const contactSchema = z.object({
    name: z.string().min(1, t("contact.form.errorName")).max(100),
    phone: z.string().min(1, t("contact.form.errorPhone")).max(20),
    email: z
      .string()
      .min(1, t("contact.form.errorEmail"))
      .email(t("contact.form.errorEmail")),
    description: z
      .string()
      .min(1, t("contact.form.errorDescription"))
      .max(5000),
  });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = contactSchema.safeParse({ name, phone, email, description });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        if (issue.path.length > 0) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const id = toast.loading(t("contact.form.sending"));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (!res.ok) {
        throw new Error("API error");
      }

      toast.success(t("contact.form.success"), {
        description: t("contact.form.successDesc"),
        id,
      });
      setName("");
      setPhone("");
      setEmail("");
      setDescription("");
    } catch {
      toast.error(t("contact.form.errorSend"), { id });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-3">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="text-sm font-medium flex items-center gap-2"
            >
              <User className="h-4 w-4 text-muted-foreground" />
              {t("contact.form.name")}
            </label>
            <Input
              id="contact-name"
              placeholder={t("contact.form.namePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-phone"
              className="text-sm font-medium flex items-center gap-2"
            >
              <Phone className="h-4 w-4 text-muted-foreground" />
              {t("contact.form.phone")}
            </label>
            <Input
              id="contact-phone"
              type="tel"
              placeholder={t("contact.form.phonePlaceholder")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={errors.phone ? "border-destructive" : ""}
            />
            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium flex items-center gap-2"
            >
              <Mail className="h-4 w-4 text-muted-foreground" />
              {t("contact.form.email")}
            </label>
            <Input
              id="contact-email"
              type="email"
              placeholder={t("contact.form.emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-description"
              className="text-sm font-medium flex items-center gap-2"
            >
              <FileText className="h-4 w-4 text-muted-foreground" />
              {t("contact.form.description")}
            </label>
            <textarea
              id="contact-description"
              rows={4}
              placeholder={t("contact.form.descriptionPlaceholder")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={cn(
                "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y min-h-[100px]",
                errors.description && "border-destructive"
              )}
            />
            {errors.description && (
              <p className="text-xs text-destructive">{errors.description}</p>
            )}
          </div>

          <Button type="submit" className="gap-2" disabled={isSubmitting}>
            <SendHorizonal className="h-4 w-4" />
            {t("contact.form.submit")}
          </Button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-xl border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("contact.directTitle")}</h3>
          <div className="space-y-3">
            <a
              href="https://wa.me/79636835956"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full justify-start gap-3"
              )}
            >
              <MessageCircle className="h-5 w-5 text-emerald-500" />
              WhatsApp
            </a>
            <a
              href="https://t.me/CustomsCargoBot"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full justify-start gap-3"
              )}
            >
              <Send className="h-5 w-5 text-sky-500" />
              Telegram
            </a>
            <EmailLink />
          </div>
        </div>
      </div>
    </div>
  );
}
