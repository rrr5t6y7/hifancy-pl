import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getCopy } from "@/lib/i18n";
import { localePath, whatsappHref, WHATSAPP_DISPLAY, type Locale } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  const home = localePath(locale, "/");
  const anchor = (hash: string) => `${home === "/" ? "" : home}${hash}`;

  return (
    <footer className="site-footer">
      <div className="content-wrap">
        <div className="footer-grid">
          <div>
            <Link href={home} className="brand-logo brand-logo-footer" aria-label={t.brand.name}>
              <Image
                src="/logo.png"
                alt={t.brand.name}
                width={587}
                height={148}
                className="brand-logo-img"
              />
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-6 text-zinc-400">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="footer-title">{t.footer.shopTitle}</p>
            <Link className="footer-link" href={localePath(locale, "/products")}>
              {t.footer.shopLinks.all}
            </Link>
            <Link className="footer-link" href={anchor("#why")}>
              {t.footer.shopLinks.why}
            </Link>
            <Link className="footer-link" href={anchor("#how")}>
              {t.footer.shopLinks.how}
            </Link>
          </div>

          <div>
            <p className="footer-title">{t.footer.helpTitle}</p>
            <Link className="footer-link" href={anchor("#faq")}>
              {t.footer.faq}
            </Link>
            <a
              className="footer-link"
              href={whatsappHref(t.whatsapp.wholesaleMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.footer.wholesale}
            </a>
            <Link className="footer-link" href={localePath(locale, "/contact")}>
              {t.footer.contact}
            </Link>
            <Link className="footer-link" href={localePath(locale, "/terms")}>
              {t.footer.terms}
            </Link>
            <Link className="footer-link" href={localePath(locale, "/privacy")}>
              {t.footer.privacy}
            </Link>
          </div>

          <div>
            <p className="footer-title">{t.footer.contactTitle}</p>
            <a
              className="footer-link inline-flex items-center gap-2 text-green-300"
              href={whatsappHref(t.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} />
              {t.footer.whatsappLabel} {WHATSAPP_DISPLAY}
            </a>
            <a className="footer-link" href={`mailto:${t.footer.email}`}>
              {t.footer.email}
            </a>
            <p className="mt-3 text-xs leading-6 text-zinc-500">{t.footer.contactNote}</p>
            <p className="mt-2 text-xs leading-6 text-zinc-500">{t.footer.companyName}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {t.footer.companyName}. {t.footer.rights}</p>
            <p className="text-zinc-500">18+</p>
          </div>
          <p className="mt-3 max-w-3xl leading-5 text-zinc-500">{t.footer.warning}</p>
        </div>
      </div>
    </footer>
  );
}
