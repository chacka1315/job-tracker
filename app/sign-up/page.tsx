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
import { useState } from 'react';
import React from 'react';
import { signUp } from '@/lib/auth/auth-client';
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const [signupState, setSignupState] = useState({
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

    setSignupState({ ...signupState, [id]: value });
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmiting(true);
    setError(null);
    try {
      const createdUser = await signUp.email({
        name: signupState.username,
        email: signupState.email,
        password: signupState.password,
      });

      if (createdUser.error) {
        setError(createdUser.error.message ?? 'Failed  to create account.');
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
          <CardTitle className="font-bold text-2xl">Sign Up</CardTitle>
          <CardDescription>
            Create an account to start traccking your job aplications.
            <p className="text-gray-400 mt-2.5 text-center">
              Already have account?{' '}
              <Link href="/sign-in" className="text-primary  hover:underline">
                Sign in
              </Link>
            </p>
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="flex flex-col gap-2.5">
            {error && (
              <p className="text-red-600 text-sm rounded-[5px] py-2.5 px-1 ">
                {error}
              </p>
            )}
            <section>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Ex: John Doe"
                className="rounded-[4px]"
                onChange={handleChange}
                value={signupState.username}
                required
              />
            </section>
            <section>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Ex: john.doe@example.com"
                className="rounded-[4px]"
                onChange={handleChange}
                value={signupState.email}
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
                onChange={handleChange}
                value={signupState.password}
                minLength={8}
              />
            </section>
          </CardContent>
          <CardFooter className="mt-5">
            <Button type="submit" className="w-full" disabled={isSubmiting}>
              {!isSubmiting ? 'Create account' : 'Creating account...'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
