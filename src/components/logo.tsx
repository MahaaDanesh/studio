import { WalletMinimal } from 'lucide-react';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={`flex items-center gap-2 text-lg font-bold font-headline text-primary ${className}`}>
      <WalletMinimal className="h-6 w-6" />
      <span>Aura Finance</span>
    </Link>
  );
}
