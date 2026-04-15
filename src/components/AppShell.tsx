import React from 'react';
import { LogOut, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AppShellProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

const AppShell: React.FC<AppShellProps> = ({ children, title, subtitle }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f7f2ec] text-[#1f1f1f]">
      <header className="sticky top-0 z-20 border-b border-black/10 bg-[#181512] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f97316]">
              <UtensilsCrossed size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">FASTBITE</p>
              <h1 className="truncate text-lg font-semibold sm:text-xl">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs uppercase tracking-wide text-white/50">{user?.role}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/15"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#f97316]">{subtitle}</p>
        </div>
        {children}
      </main>
    </div>
  );
};

export default AppShell;
