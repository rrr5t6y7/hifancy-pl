"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Globe2, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { getCopy } from "@/lib/i18n";
import { localePath, switchLocalePath, whatsappHref, type Locale } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname() || localePath(locale, "/");
  const router = useRouter();
  const t = getCopy(locale);
  const { count, hydrated } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setLangOpen(false);
  };

  const onProducts = pathname === localePath(locale, "/products") || pathname.startsWith(localePath(locale, "/products/"));
  const homePrefix = localePath(locale, "/");
  const nav: { href: string; label: string; active: boolean; external?: boolean }[] = [
    { href: localePath(locale, "/products"), label: t.nav.products, active: onProducts },
    { href: `${homePrefix === "/" ? "" : homePrefix}#why`, label: t.nav.why, active: false },
    { href: `${homePrefix === "/" ? "" : homePrefix}#how`, label: t.nav.how, active: false },
    { href: `${homePrefix === "/" ? "" : homePrefix}#faq`, label: t.nav.faq, active: false },
    {
      href: whatsappHref(t.whatsapp.wholesaleMessage),
      label: t.nav.wholesale,
      active: false,
      external: true,
    },
    { href: localePath(locale, "/contact"), label: t.nav.contact, active: pathname.startsWith(localePath(locale, "/contact")) },
  ];

  const switchLocale = (target: Locale) => {
    setLangOpen(false);
    router.push(switchLocalePath(pathname, target));
  };

  return (
    <>
      <div className="topbar">{t.topbar}</div>
      <header className="site-header">
        <div className="content-wrap flex h-[72px] items-center justify-between gap-6">
          <Link href={localePath(locale, "/")} className="display leading-none" onClick={closeMenus}>
            <span className="block text-[21px] font-bold tracking-[0.08em]">{t.brand.name}</span>
            <span className="mt-1 block text-center text-[9px] tracking-[0.34em] text-zinc-400">{t.brand.sub}</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary">
            {nav.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link nav-wholesale"
                  onClick={closeMenus}
                >
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={`nav-link ${item.active ? "active" : ""}`} onClick={closeMenus}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="relative">
              <button
                type="button"
                className="icon-btn lang-btn border-transparent bg-transparent"
                aria-label={t.nav.language}
                aria-expanded={langOpen}
                onClick={() => setLangOpen((value) => !value)}
              >
                <Globe2 size={18} strokeWidth={1.7} />
                <span className="text-[10px] font-semibold uppercase">{locale}</span>
              </button>
              {langOpen ? (
                <div className="absolute right-0 top-11 z-50 min-w-40 rounded-lg border border-white/10 bg-[#0c0d14] p-2 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => switchLocale("pl")}
                    className={`block w-full rounded px-3 py-2 text-left text-xs ${locale === "pl" ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5"}`}
                  >
                    🇵🇱 Polski
                  </button>
                  <button
                    type="button"
                    onClick={() => switchLocale("en")}
                    className={`block w-full rounded px-3 py-2 text-left text-xs ${locale === "en" ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5"}`}
                  >
                    🇬🇧 English
                  </button>
                </div>
              ) : null}
            </div>

            <Link
              href={localePath(locale, "/checkout")}
              onClick={closeMenus}
              className="icon-btn relative border-transparent bg-transparent"
              aria-label={`${t.nav.cart}: ${hydrated ? count : 0}`}
            >
              <ShoppingBag size={20} strokeWidth={1.7} />
              {hydrated && count > 0 ? <span className="cart-badge">{count}</span> : null}
            </Link>

            <button
              type="button"
              className="icon-btn border-transparent bg-transparent lg:hidden"
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-white/8 bg-[#05060a] lg:hidden">
            <nav className="content-wrap flex flex-col gap-1 py-4" aria-label="Mobile">
              {nav.map((item) =>
                item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md px-3 py-3 text-sm text-emerald-300 hover:bg-white/5 hover:text-emerald-200"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-md px-3 py-3 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
