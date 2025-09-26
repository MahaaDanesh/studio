import { SidebarNav } from '@/components/sidebar-nav';
import { MobileNav } from '@/components/mobile-nav';
import { UserNav } from '@/components/user-nav';
import { Logo } from '@/components/logo';
import { VoiceInteraction } from '@/components/voice-interaction';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full md:grid md:grid-cols-[240px_1fr]">
      <SidebarNav />
      <div className="flex flex-col">
        <header className="md:hidden flex items-center justify-between h-14 px-4 border-b bg-card">
          <Logo />
          <UserNav />
        </header>
        <main className="flex-1 p-4 sm:p-6 md:p-8 pb-20 md:pb-8 bg-background">
          <div className="hidden md:flex justify-end mb-4">
             <UserNav />
          </div>
          {children}
        </main>
      </div>
      <MobileNav />
      <VoiceInteraction />
    </div>
  );
}
