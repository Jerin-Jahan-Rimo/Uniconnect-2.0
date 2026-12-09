import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const { currentUser, unreadNotificationsCount, pendingOffersCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Explore', to: '/skills' },
    { label: 'Academic Hub', to: '/academic' },
    { label: 'Collaboration', to: '/collaboration' },
    { label: 'Community', to: '/community' },
    { label: 'Messages', to: '/messages' },
  ];

  const isNavActive = (path: string) => {
    if (path === '/skills') {
      return location.pathname.startsWith('/skills');
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-indigo-600 rounded-md"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-lg bg-indigo-700 text-white flex items-center justify-center text-xs font-bold"
          >
            U
          </span>
          <span>UniConnect</span>
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active = isNavActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative py-5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                  active
                    ? 'text-indigo-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-indigo-700 rounded-full"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary profile action (+ mobile drawer toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/profile"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
          >
            <span>Profile</span>
            {(unreadNotificationsCount > 0 || pendingOffersCount > 0) && (
              <span className="tabular-nums text-xs text-indigo-100">
                ({unreadNotificationsCount + pendingOffersCount})
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 max-h-[82vh] overflow-y-auto">
          <div className="pb-3 mb-2 border-b border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">{currentUser.name}</p>
              <p className="text-xs text-slate-500">
                {currentUser.university} · {currentUser.major}
              </p>
            </div>
            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2 text-xs font-medium text-white bg-indigo-700 rounded-lg whitespace-nowrap"
            >
              Profile
            </Link>
          </div>

          <p className="pt-1 pb-1 text-xs font-medium text-slate-500">Main Sections</p>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] flex items-center ${
                isNavActive(item.to)
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-3 mt-2 border-t border-slate-100 space-y-1">
            <p className="pb-1 text-xs font-medium text-slate-500">Skill Actions & Tools</p>
            <Link
              to="/skills/offer"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              Offer a Skill
            </Link>
            <Link
              to="/skills/my-offers"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              My Offers & Deal Tracker ({pendingOffersCount})
            </Link>
            <Link
              to="/assistant"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              AI Study Assistant
            </Link>
            <Link
              to="/notifications"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              Notifications ({unreadNotificationsCount})
            </Link>
            <Link
              to="/membership"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              Membership Plans
            </Link>
            <Link
              to="/demo"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:bg-slate-50"
            >
              Demo Switcher & Admin Studio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
