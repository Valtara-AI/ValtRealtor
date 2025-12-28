"use client";
import { AppLayout } from '@/components/layout/app-layout';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useMemo } from 'react';

export default function AppSectionLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const currentPage = useMemo(() => {
    // pathname like /app/dashboard or /app
    if (!pathname) return 'dashboard';
    const parts = pathname.split('/').filter(Boolean); // ['app','dashboard']
    if (parts.length <= 1) return 'dashboard';
    return parts[1];
  }, [pathname]);

  const onNavigate = (p: string) => {
    const allowed = new Set([
      'dashboard','properties','tenants','maintenance','payments','reports','leases','listings','vendors','tenant-portal','profile','subscription','tenant-screening','compliance','settings'
    ]);
    if (!allowed.has(p)) return;
    router.push(`/app/${p}` as any);
  };

  return (
    <AppLayout currentPage={currentPage} onNavigate={onNavigate} onLogout={() => router.push('/') }>
      {children}
    </AppLayout>
  );
}
