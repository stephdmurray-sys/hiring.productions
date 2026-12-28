import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { SESSION_COOKIE, isValidSession } from '@/lib/admin-auth'

/**
 * Edge middleware. Does TWO things:
 *
 * 1. Supabase session refresh — runs on every route. Reads the refresh
 *    token from cookies, gets a new access token if needed, writes it
 *    back. Without this, users would silently sign out after the access
 *    token TTL (~1 hour).
 *
 * 2. Admin gating, for /admin pages only. Needs a signed-in browser
 *    (email sign-in, see lib/admin-auth.ts); otherwise it sends the
 *    visitor to /admin/sign-in.
 */
export async function middleware(request: NextRequest) {
  // Always refresh the Supabase session first, regardless of route.
  // The response carries the refreshed auth cookies, which we'll either
  // return as-is or use as the base for the admin gate below.
  const supabaseResponse = await updateSession(request)

  // Only the admin gate layers extra logic on top of the Supabase response.
  // Dec 28, 2026: email sign-in replaced the ADMIN_TOKEN code. A browser
  // without a live session goes to the sign-in page; the sign-in pages
  // themselves stay open.
  const path = request.nextUrl.pathname
  if (path.startsWith('/admin') && !path.startsWith('/admin/sign-in')) {
    const ok = await isValidSession(request.cookies.get(SESSION_COOKIE)?.value)
    if (!ok) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/sign-in'
      url.search = ''
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

export const config = {
  // Match every route EXCEPT static assets, Next internals, and api/auth
  // callback (which the auth callback route handler manages itself).
  // Includes /admin for the gate above; the gate is applied conditionally.
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - api/track, api/stripe webhooks (no session needed)
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|api/track|api/stripe).*)',
  ],
}
