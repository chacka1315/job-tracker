import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';
import HeroImages from '@/components/hero-images';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* Hero section */}
        <section className="container mx-auto  py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black mb-6 text-3xl md:text-6xl font-bold">
              The right place to track you job application.
            </h1>
            <p className="text-muted-foreground mb-10 text-xl">
              Manage an organize your job search in one place.
            </p>
            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up">
                <Button className=" rounded-md font-bold" size={'lg'}>
                  Start for free
                  <ArrowRightIcon />
                </Button>
              </Link>

              <p>Free forever. No credit card required.</p>
            </div>
          </div>
        </section>

        {/* Hero images */}
        <HeroImages />
      </main>
    </div>
  );
}
