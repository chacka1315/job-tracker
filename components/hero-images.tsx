'use client';
import Image from 'next/image';
import { Button } from './ui/button';
import { useState } from 'react';
import clsx from 'clsx';
type HeroType = 'organize' | 'hired' | 'boards';

export default function HeroImages() {
  const [active, setActive] = useState<HeroType>('organize');

  return (
    <section className="border-t border-t-gray-300 py-16">
      <div className="container px-4 m-auto">
        <div className="flex flex-col items-center gap-14">
          <div className="flex flex-col gap-2 w-[70%] md:flex-row md:w-full md:justify-center">
            <Button
              onClick={() => setActive('organize')}
              className={clsx(
                'rounded-[5px] px-6 py-3 tex-sm font-medium text-gray-600 bg-zinc-100',
                { 'bg-primary text-white': active === 'organize' },
                { ' hover:bg-gray-200': active !== 'organize' },
              )}
            >
              Organize Applications
            </Button>
            <Button
              onClick={() => setActive('hired')}
              className={clsx(
                'rounded-[5px] px-6 py-3 tex-sm font-medium text-gray-600 bg-zinc-100',
                { 'bg-primary text-white': active === 'hired' },
                { ' hover:bg-gray-200': active !== 'hired' },
              )}
            >
              Get Hired
            </Button>
            <Button
              onClick={() => setActive('boards')}
              className={clsx(
                'rounded-[5px] px-6 py-3 tex-sm font-medium text-gray-600 bg-zinc-100',
                { 'bg-primary text-white': active === 'boards' },
                { ' hover:bg-gray-200': active !== 'boards' },
              )}
            >
              Manage Boards
            </Button>
          </div>
          <div className="relative max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl w-full">
            {active === 'organize' && (
              <Image
                src="/hero-images/hero1.png"
                alt="Hero"
                width={1200}
                height={800}
              />
            )}
            {active === 'hired' && (
              <Image
                src="/hero-images/hero2.png"
                alt="Hero"
                width={1200}
                height={800}
              />
            )}

            {active === 'boards' && (
              <Image
                src="/hero-images/hero3.png"
                alt="Hero"
                width={1200}
                height={800}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
