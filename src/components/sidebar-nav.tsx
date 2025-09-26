'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Landmark, ArrowRightLeft, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from './logo';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/dashboard/transactions', label: 'Transactions', icon: Landmark },
  { href: '/dashboard/transfer', label: 'Transfer Funds', icon: ArrowRightLeft },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-col h-full bg-card border-r">
      <div className="p-4 border-b">
        <Logo />
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                isActive && 'bg-muted text-primary font-semibold'
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto p-4 border-t">
        <Link
          href="/dashboard/settings"
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            pathname === '/dashboard/settings' && 'bg-muted text-primary font-semibold'
          )}
        >
          <Settings className="h-4 w-4" />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}
