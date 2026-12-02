// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Never touch API proxy routes
  if (pathname.startsWith("/v1/")) return NextResponse.next();

  return NextResponse.next();
}

export const config = {
  // Exclude /v1 entirely + Next internals
  matcher: ["/((?!v1/|_next/static|_next/image|favicon.ico).*)"],
};
