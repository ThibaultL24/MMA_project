// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DESIGN_COOKIE, parseDesign } from "@/lib/design-constants";

export function middleware(request: NextRequest) {
  const designParam = request.nextUrl.searchParams.get("design");
  if (!designParam) return NextResponse.next();

  const parsed = parseDesign(designParam);
  const url = request.nextUrl.clone();
  url.searchParams.delete("design");
  const response = NextResponse.redirect(url);
  response.cookies.set(DESIGN_COOKIE, parsed, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
