import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
