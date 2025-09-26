'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Fingerprint, Mic, WalletMinimal } from 'lucide-react';
import type {NextPage} from 'next';
import {useRouter} from "next/navigation";
import Link from 'next/link';

const LoginPage: NextPage = () => {
  const router = useRouter();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4 font-body">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
            <div className="flex justify-center items-center mb-4">
                <WalletMinimal className="h-12 w-12 text-primary" />
            </div>
          <h1 className="text-4xl font-headline font-bold text-primary">Aura Finance</h1>
          <p className="mt-2 text-muted-foreground">Secure banking for everyone.</p>
        </div>
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email or Phone</Label>
                <Input id="email" type="text" placeholder="you@example.com" required defaultValue="amit@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password or PIN</Label>
                <Input id="password" type="password" required defaultValue="password" />
              </div>
              
              <Button type="submit" className="w-full font-bold">
                Sign In
              </Button>
            </form>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline">
                <Fingerprint className="mr-2 h-4 w-4" /> Biometrics
              </Button>
              <Button variant="outline">
                <Mic className="mr-2 h-4 w-4" /> Voice
              </Button>
            </div>
          </CardContent>
        </Card>
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="#" className="font-semibold text-primary hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
