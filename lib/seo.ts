import type { Metadata } from "next";
import { absoluteUrl, localePath, siteOrigin, type Locale } from "@/lib/site";

export function buildLocalizedMetadata({
  locale,
  title,
  description,
  path,
  image,
  noIndex = false,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(locale, path);
  const imageUrl = image ? (image.startsWith("http") ? image : `${siteOrigin()}${image}`) : undefined;
  return {
    metadataBase: new URL(siteOrigin()),
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "pl-PL": absoluteUrl("pl", path),
        en: absoluteUrl("en", path),
        "x-default": absoluteUrl("pl", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: "HIFANCY Polska",
      locale: locale === "pl" ? "pl_PL" : "en_US",
      url: canonical,
      title,
      description,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function localeAlternates(path: string) {
  return {
    canonical: localePath("pl", path),
    languages: {
      "pl-PL": localePath("pl", path),
      en: localePath("en", path),
    },
  };
}
