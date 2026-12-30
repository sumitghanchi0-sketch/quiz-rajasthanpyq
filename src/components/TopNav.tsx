import React, { useState } from 'react';
import { BookOpenCheck, Menu, X, ShieldCheck, ArrowRight, UserCheck, LogOut, LogIn } from 'lucide-react';
import type { StudentUser } from '../services/studentAuth';

export type AppRoute = 'home' | 'pyq' | 'marking' | 'progress' | 'admin';

interface TopNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onStartPractice: () => void;
  isRunnerActive?: boolean;
  studentUser?: StudentUser | null;
  onOpenStudentLogin?: () => void;
  onSignOutStudent?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentRoute,
  onNavigate,
  onStartPractice,
  isRunnerActive = false,
  studentUser = null,
  onOpenStudentLogin,
  onSignOutStudent,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: AppRoute; label: string }> = [
    { id: 'home', label: 'Mock Tests' },
    { id: 'pyq', label: 'Previous Year Papers' },
    { id: 'marking', label: 'Marking Scheme' },
    { id: 'progress', label: 'My Progress' },
    { id: 'admin', label: 'Admin Panel' },
  ];

  const handleNavClick = (id: AppRoute) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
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
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.id === 'admin' && (
                    <ShieldCheck className="mr-1 inline-block h-4 w-4 align-text-bottom" />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {!isRunnerActive && currentRoute !== 'admin' && (
            studentUser ? (
              <div className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700">
                <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span className="max-w-[110px] truncate">
                  {studentUser.displayName || studentUser.email}
                </span>
                {onSignOutStudent && (
                  <button
                    type="button"
                    onClick={onSignOutStudent}
                    title="Sign Out"
                    className="ml-1 rounded p-0.5 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ) : (
              onOpenStudentLogin && (
                <button
                  type="button"
                  onClick={onOpenStudentLogin}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Login
                </button>
              )
            )
          )}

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
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      {mobileOpen && !isRunnerActive && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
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

            {currentRoute !== 'admin' && (
              studentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSignOutStudent?.();
                  }}
                  className="mt-1 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <span>Signed in: {studentUser.displayName || studentUser.email}</span>
                  <span className="text-rose-600">Sign Out</span>
                </button>
              ) : (
                onOpenStudentLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenStudentLogin();
                    }}
                    className="mt-1 flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    <LogIn className="h-4 w-4" />
                    Student Login
                  </button>
                )
              )
            )}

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
