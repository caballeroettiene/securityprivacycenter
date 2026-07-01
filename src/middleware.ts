import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Only protect /admin/redirect
  if (request.nextUrl.pathname === '/admin/redirect') {
    const adminKey = request.cookies.get('admin_key')?.value;
    const validKey = process.env.ADMIN_ACCESS_KEY;

    if (!adminKey || adminKey !== validKey) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/redirect'],
};
