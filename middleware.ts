import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Canonical host: 301 www.* to the apex domain so Google only indexes one host.
  const host = request.headers.get("host");
  if (host && host.toLowerCase().startsWith("www.")) {
    return NextResponse.redirect(`https://${host.slice(4)}${pathname}${request.nextUrl.search}`, 301);
  }

  // Force HTTPS for storefront requests (Cloudflare may pass plain HTTP through).
  const proto = request.headers.get("x-forwarded-proto");
  if (host && proto === "http") {
    return NextResponse.redirect(`https://${host}${pathname}${request.nextUrl.search}`, 308);
  }

  // English URLs live under /en and map directly to the [locale] route.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  // /pl/* and /pl redirect to the canonical unprefixed Polish URL.
  if (pathname === "/pl" || pathname.startsWith("/pl/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/pl" ? "/" : pathname.slice(3);
    return NextResponse.redirect(url, 308);
  }

  // Everything else on the storefront is Polish at the root.
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/pl" : `/pl${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next|api|admin|images|favicon.ico|icon.svg|robots.txt|sitemap.xml|manifest.webmanifest|.*\\..*).*)",
  ],
};
