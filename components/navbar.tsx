'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from './ui/button';

import {
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

import { DropdownMenu } from '@radix-ui/react-dropdown-menu';

import { AvatarFallback, Avatar } from './ui/avatar';
import SignOutButton from './sign-out-button';
import { useSession } from '@/lib/auth/auth-client';
import { UserIcon, MailIcon } from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="w-full h-full ">
      <div className=" flex items-center justify-between ">
        <Link
          href="/"
          className="flex items-center gap-1 font-black text-xl text-primary"
        >
          <Image src="/logo.svg" alt="logo" width={40} height={40} />
          Job Tracker
        </Link>
        {session?.user ? (
          <div className="flex items-center  gap-10">
            <Link href="/dashboard">
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center hover:bg-transparent">
                <Avatar>
                  <AvatarFallback className="bg-primary text-white text-[20px]">
                    {session.user.name[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute top-0 right-0 min-h-[50vh] py-4 px-2.5 min-w-[250px]">
                <DropdownMenuLabel>
                  <div className="flex flex-col gap-2.5">
                    <p className="flex items-center gap-2">
                      <UserIcon className="text-primary" size="20px" />
                      {session.user.name}
                    </p>

                    <p className="flex items-center gap-2">
                      <MailIcon className="text-primary" size="20px" />
                      {session.user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <SignOutButton />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className=" flex gap-2.5">
            <Link href="/sign-in">
              <Button variant="ghost" className="">
                Sign In
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button className="hover:bg-primary/90">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
