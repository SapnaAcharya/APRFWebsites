import { NextResponse, type NextRequest } from "next/server";

/*
 * Quick first check for the admin area: without a session cookie, any
 * /admin page goes to the sign-in page. This only looks for the cookie; the
 * real check (is the session valid, is the account active) happens in every
 * admin page and server action through requireAdmin().
 * The cookie name matches SESSION_COOKIE in src/lib/auth/session.ts.
 */
const SESSION_COOKIE = "aprf_admin_session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  const hasSession = request.cookies.has(SESSION_COOKIE);

  const response =
    !isLoginPage && !hasSession
      ? NextResponse.redirect(new URL("/admin/login", request.url))
      : NextResponse.next();

  // Keep admin pages out of search results and shared caches.
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
