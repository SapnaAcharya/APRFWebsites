import { NextResponse, type NextRequest } from "next/server";
import { adminForToken, SESSION_COOKIE } from "@/lib/auth/session";

/*
 * First gate for the admin area. A request to any /admin page without a
 * valid, unexpired session of an active admin is redirected to the sign-in
 * page here, before any page renders (so a visitor never sees an admin
 * screen or loading shell first). Every admin page and server action still
 * calls requireAdmin() itself as the second check.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";

  let response = NextResponse.next();
  if (!isLoginPage) {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const admin = await adminForToken(token).catch(() => null);
    if (!admin) {
      response = NextResponse.redirect(new URL("/admin/login", request.url));
      if (token) response.cookies.delete(SESSION_COOKIE); // drop a stale or forged cookie
    }
  }

  // Keep admin pages out of search results and shared caches.
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
