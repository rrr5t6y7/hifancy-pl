export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pl";

export const SITE_NAME = "24vape";
export const SITE_SUB = "POLSKA";
export const WHATSAPP_PHONE = "8613728716463";
export const WHATSAPP_DISPLAY = "+86 137 2871 6463";

export const COMPANY_NAME = "Shenzhen Qingfang Technology Co., Ltd.";
export const COMPANY_EMAIL = "vapesooo.partner@gmail.com";

export const CURRENCY = "PLN";
/** Flat courier delivery fee for Poland, in grosze (25,00 zł). */
export const SHIPPING_FEE_MINOR = 2500;

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "pl" || value === "en";
}

/** Public path for a locale: Polish is unprefixed, English lives under /en. */
export function localePath(locale: Locale, path = "/"): string {
  const raw = path || "/";
  const clean = raw.startsWith("/") ? raw : `/${raw}`;
  if (locale === "en") {
    return clean === "/" ? "/en" : `/en${clean}`;
  }
  return clean;
}

/** Given the current pathname, build the equivalent pathname in the other locale. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const withoutEn = pathname === "/en" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
  const base = withoutEn || "/";
  return localePath(target, base);
}

export function siteOrigin(): string {
  const raw =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://hifancy-pl.stagbar-staging.workers.dev";
  return raw.replace(/\/+$/, "");
}

export function absoluteUrl(locale: Locale, path = "/"): string {
  return `${siteOrigin()}${localePath(locale, path)}`;
}

export function formatPln(minor: number): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(minor / 100);
}

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_PHONE}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatPuffs(puffs: number): string {
  return puffs.toLocaleString("pl-PL");
}
