'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@radix-ui/react-label';
import Link from 'next/link';
import { signIn } from '@/lib/auth/auth-client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignIn() {
  const [signinState, setSigninState] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [isSubmiting, setIsSubmiting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const id = e.target.id;

    setSigninState({ ...signinState, [id]: value });
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmiting(true);
    setError(null);
    try {
      const createdUser = await signIn.email({
        email: signinState.email,
        password: signinState.password,
      });

      if (createdUser.error) {
        setError(createdUser.error.message ?? 'Failed  to connect account.');
      } else {
        router.push('/dashboard');
      }
    } catch (_) {
      setError('Unexpected error occurred.');
    } finally {
      setIsSubmiting(false);
    }
  };
  return (
    <div className="flex min-h-[calc(100vh-60px)] justify-center items-center bg-white p-4">
      <Card className="w-full max-w-94">
        <CardHeader>
          <CardTitle className="font-bold text-2xl">Sign In</CardTitle>
          <CardDescription>
            Enter your credentials and connect to your account.
            <p className="text-gray-400 mt-2.5 text-center">
              Don&apos;t have an account?{' '}
              <Link href="/sign-up" className="text-primary  hover:underline">
                Create account
              </Link>
            </p>
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="flex flex-col gap-2.5">
            {error && (
              <p className="text-red-600 text-sm rounded-[5px] py-2.5 px-2.5 bg-red-100 ">
                {error}
              </p>
            )}
            <section>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Ex: john.doe@example.com"
                className="rounded-[4px]"
                onChange={handleChange}
                required
              />
            </section>
            <section>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                className="rounded-[4px]"
                minLength={8}
                onChange={handleChange}
              />
            </section>
          </CardContent>
          <CardFooter className="mt-5">
            <Button type="submit" className="w-full" disabled={isSubmiting}>
              {isSubmiting ? 'Credentials verification...' : 'Connect'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
