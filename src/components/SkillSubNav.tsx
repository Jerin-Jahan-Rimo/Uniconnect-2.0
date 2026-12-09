import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const SkillSubNav: React.FC = () => {
  const location = useLocation();
  const { pendingOffersCount } = useStore();

  const tabs = [
    { label: 'Find Skills', to: '/skills', match: (p: string) => p === '/skills' },
    { label: 'Offer a Skill', to: '/skills/offer', match: (p: string) => p === '/skills/offer' },
    { label: 'Custom Deals', to: '/skills/custom-deal', match: (p: string) => p === '/skills/custom-deal' },
    {
      label: `My Offers (${pendingOffersCount})`,
      to: '/skills/my-offers',
      match: (p: string) => p === '/skills/my-offers',
    },
  ];

  return (
    <nav
      aria-label="Skill Exchange Sections"
      className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
    >
      {tabs.map((tab) => {
        const active = tab.match(location.pathname);
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center ${
              active
                ? 'bg-indigo-700 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
};
