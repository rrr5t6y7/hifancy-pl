"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Globe2, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { getProducts } from "@/data/products";
import { getCopy } from "@/lib/i18n";
import { formatPln, localePath, switchLocalePath, type Locale } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname() || localePath(locale, "/");
  const router = useRouter();
  const t = getCopy(locale);
  const { count, hydrated } = useCart();
  const [langOpen, setLangOpen] = useState(false);

  const closeMenus = () => {
    setLangOpen(false);
  };

  const onProducts = pathname === localePath(locale, "/products") || pathname.startsWith(localePath(locale, "/products/"));
  const homePrefix = localePath(locale, "/");
  const products = getProducts();
  const nav: { href: string; label: string; active: boolean; external?: boolean; productsMenu?: boolean }[] = [
    { href: localePath(locale, "/products"), label: t.nav.products, active: onProducts, productsMenu: true },
    { href: `${homePrefix === "/" ? "" : homePrefix}#why`, label: t.nav.why, active: false },
    { href: `${homePrefix === "/" ? "" : homePrefix}#how`, label: t.nav.how, active: false },
    { href: `${homePrefix === "/" ? "" : homePrefix}#faq`, label: t.nav.faq, active: false },
    {
      href: localePath(locale, "/wholesale"),
      label: t.nav.wholesale,
      active: pathname.startsWith(localePath(locale, "/wholesale")),
    },
    { href: localePath(locale, "/contact"), label: t.nav.contact, active: pathname.startsWith(localePath(locale, "/contact")) },
  ];

  const switchLocale = (target: Locale) => {
    setLangOpen(false);
    router.push(switchLocalePath(pathname, target));
  };

  return (
    <>
      <div className="topbar" aria-label={t.topbar}>
        <div className="topbar-track" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, index) => (
            <span key={index} className="topbar-item">
              {t.topbar}
            </span>
          ))}
        </div>
      </div>
      <header className="site-header">
        <div className="content-wrap flex h-[72px] items-center justify-between gap-6">
          <Link href={localePath(locale, "/")} className="brand-logo" onClick={closeMenus} aria-label={t.brand.name}>
            <Image
              src="/logo.png"
              alt={t.brand.name}
              width={587}
              height={148}
              priority
              className="brand-logo-img"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary">
            {nav.map((item) => {
              if (item.productsMenu) {
                return (
                  <div key={item.href} className="nav-products">
                    <Link
                      href={item.href}
                      className={`nav-link ${item.active ? "active" : ""}`}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                    <div className="products-dropdown">
                      <div className="products-dropdown-panel">
                        {products.map((product) => (
                          <Link
                            key={product.slug}
                            href={localePath(locale, `/products/${product.slug}`)}
                            className="products-dropdown-item"
                            onClick={closeMenus}
                          >
                            <Image
                              src={product.images[0]}
                              alt=""
                              width={44}
                              height={44}
                              className="products-dropdown-thumb"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-xs font-medium text-white">{product.name}</span>
                              <span className="mt-0.5 block text-[11px] text-zinc-400">
                                {formatPln(product.priceMinor)}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link"
                  onClick={closeMenus}
                >
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={`nav-link ${item.active ? "active" : ""}`} onClick={closeMenus}>
                  {item.label}
                </Link>
              );
            })}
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

            <a
              href={localePath(locale, "/checkout")}
              onClick={closeMenus}
              className="icon-btn relative border-transparent bg-transparent"
              aria-label={`${t.nav.cart}: ${hydrated ? count : 0}`}
            >
              <ShoppingBag size={20} strokeWidth={1.7} />
              {hydrated && count > 0 ? <span className="cart-badge">{count}</span> : null}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
