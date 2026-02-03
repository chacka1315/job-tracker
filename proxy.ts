import { NextRequest, NextResponse } from 'next/server';
import { getSession } from './lib/auth/auth';
import { isAuthPage } from './lib/utils';

export default async function proxy(request: NextRequest) {
  const session = await getSession();

  const pathname = request.nextUrl.pathname;

  if (isAuthPage(pathname) && session?.user) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}
