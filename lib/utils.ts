import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function routeIsProtected(pathname: string): boolean {
  const PROTECTED_ROUTES = ['/dashboard'];

  for (const route of PROTECTED_ROUTES) {
    if (pathname.startsWith(route)) {
      return true;
    }
  }
  return false;
}

export function isAuthPage(pathname: string): boolean {
  return pathname.startsWith('/sign-in') || pathname.startsWith('/sign-up');
}
