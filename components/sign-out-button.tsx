'use client';

import { LogOutIcon } from 'lucide-react';
import { signOut } from '@/lib/auth/auth-client';
import { DropdownMenuItem } from './ui/dropdown-menu';
import { useRouter } from 'next/navigation';

export default function SignOutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      const res = await signOut();
      if (res.error) {
      } else {
        router.push('/sign-in');
      }
    } catch (_) {}
  };
  return (
    <DropdownMenuItem onClick={handleLogout}>
      <LogOutIcon className="text-primary" />
      Log Out
    </DropdownMenuItem>
  );
}
