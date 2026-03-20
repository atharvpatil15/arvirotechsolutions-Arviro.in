import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const DEV_KEY = 'f4cf4eb251d77d39b70951d5126a7accd61f88ccba5e43c2c32caccfdcfafa25';

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const keyParam = url.searchParams.get('key');
  
  // Set cookie if the correct key is provided in the URL
  const response = NextResponse.next();
  let hasAccess = request.cookies.get('dev_access')?.value === DEV_KEY;

  if (keyParam === DEV_KEY) {
    hasAccess = true;
    response.cookies.set('dev_access', DEV_KEY, { 
      path: '/', 
      maxAge: 60 * 60 * 24, // 1 day
      httpOnly: false // Allow client-side JS to read it for Navbar
    });
  }

  // Protect the /studio route
  if (url.pathname.startsWith('/studio')) {
    if (!hasAccess) {
      // Redirect to home if they don't have the key
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
