import React, { useState } from 'react';
import { BookOpenCheck, Menu, X, ShieldCheck, ArrowRight } from 'lucide-react';

export type AppRoute = 'home' | 'pyq' | 'marking' | 'admin';

interface TopNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onStartPractice: () => void;
  isRunnerActive?: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentRoute,
  onNavigate,
  onStartPractice,
  isRunnerActive = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: AppRoute; label: string }> = [
    { id: 'home', label: 'Mock Tests' },
    { id: 'pyq', label: 'Previous Year Papers' },
    { id: 'marking', label: 'Marking Scheme' },
    { id: 'admin', label: 'Admin Panel' },
  ];

  const handleNavClick = (id: AppRoute) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="QUIZ Rajasthan Exam Prep Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white shadow-sm">
            <BookOpenCheck className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-slate-900">
              QUIZ
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Rajasthan Exam Prep
            </span>
          </span>
        </button>

        {!isRunnerActive && (
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.id === 'admin' && (
                    <ShieldCheck className="mr-1.5 inline-block h-4 w-4 align-text-bottom" />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {!isRunnerActive && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (currentRoute === 'admin') {
                  onNavigate('home');
                } else {
                  onStartPractice();
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {currentRoute === 'admin' ? 'Student View' : 'Start Practice'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {!isRunnerActive && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      {mobileOpen && !isRunnerActive && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (currentRoute === 'admin') {
                  onNavigate('home');
                } else {
                  onStartPractice();
                }
              }}
              className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white"
            >
              {currentRoute === 'admin' ? 'Student View' : 'Start Practice'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
