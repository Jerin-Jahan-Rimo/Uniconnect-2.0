import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-base font-bold text-slate-900"
            >
              <span className="w-6 h-6 rounded-md bg-indigo-700 text-white flex items-center justify-center text-xs font-bold">
                U
              </span>
              <span>UniConnect</span>
            </Link>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-xs">
              Connecting Students, Sharing Skills, Growing Together. Built for peer skill swaps, academic help, and campus collaboration.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Skill Exchange</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/skills" className="hover:text-indigo-700 transition-colors">
                  Find Skills
                </Link>
              </li>
              <li>
                <Link to="/skills/offer" className="hover:text-indigo-700 transition-colors">
                  Offer a Skill
                </Link>
              </li>
              <li>
                <Link to="/skills/custom-deal" className="hover:text-indigo-700 transition-colors">
                  Create a Custom Deal
                </Link>
              </li>
              <li>
                <Link to="/skills/my-offers" className="hover:text-indigo-700 transition-colors">
                  My Offers & Status Tracker
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Learning & Campus</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/academic" className="hover:text-indigo-700 transition-colors">
                  Academic Hub & Q&A
                </Link>
              </li>
              <li>
                <Link to="/collaboration" className="hover:text-indigo-700 transition-colors">
                  Study Groups & Projects
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-indigo-700 transition-colors">
                  Community & Shorts
                </Link>
              </li>
              <li>
                <Link to="/community?tab=marketplace" className="hover:text-indigo-700 transition-colors">
                  Student Marketplace
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Personal Tools & Demo</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/messages" className="hover:text-indigo-700 transition-colors">
                  Messages
                </Link>
              </li>
              <li>
                <Link to="/assistant" className="hover:text-indigo-700 transition-colors">
                  AI Study Assistant
                </Link>
              </li>
              <li>
                <Link to="/notifications" className="hover:text-indigo-700 transition-colors">
                  Notifications
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-indigo-700 transition-colors">
                  Membership Tiers
                </Link>
              </li>
              <li>
                <Link to="/demo" className="hover:text-indigo-700 transition-colors">
                  Demo Accounts & Admin Studio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>UniConnect 2.0 · Student Skill & Knowledge Exchange Platform</p>
          <p>Local workspace persistence active · Verified campus directory</p>
        </div>
      </div>
    </footer>
  );
};
