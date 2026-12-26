import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/site";
import { getCopy } from "@/lib/i18n";
import { whatsappHref } from "@/lib/site";

export function WhatsAppButton({ locale }: { locale: Locale }) {
  const t = getCopy(locale).whatsapp;
  return (
    <a
      href={whatsappHref(t.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label={t.label}
    >
      <MessageCircle size={24} strokeWidth={1.8} />
      <span className="hidden text-xs font-semibold uppercase tracking-wider sm:inline">{t.label}</span>
    </a>
  );
}
