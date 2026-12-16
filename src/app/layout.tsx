import type { ReactNode } from 'react';
import { siteConfig } from '@/config/site';

export interface AppLayoutProps {
  children: ReactNode;
}

/**
 * Minimal root layout shell for the portfolio application.
 */
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <span className="text-sm font-semibold tracking-tight text-slate-900">
            {siteConfig.siteName}
          </span>
          <span className="text-xs text-slate-500">{siteConfig.ownerRole}</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
    </div>
  );
}
