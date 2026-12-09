import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Crown,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserCog,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CampusImage, PageHeader, formatDealTypeLabel } from '../components/DealHelpers';
import { StudentUser } from '../types/uniconnect';

export const ProfilePage: React.FC = () => {
  const { currentUser, updateProfile, pendingOffersCount, unreadNotificationsCount } = useStore();

  const [name, setName] = useState(currentUser.name);
  const [university, setUniversity] = useState(currentUser.university);
  const [major, setMajor] = useState(currentUser.major);
  const [year, setYear] = useState(currentUser.year);
  const [bio, setBio] = useState(currentUser.bio);
  const [offeredText, setOfferedText] = useState(currentUser.skillsOffered.join(', '));
  const [wantedText, setWantedText] = useState(currentUser.skillsWanted.join(', '));
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      university: university.trim(),
      major: major.trim(),
      year: year.trim(),
      bio: bio.trim(),
      skillsOffered: offeredText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      skillsWanted: wantedText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Student Profile & Personal Tools"
        subtitle="Manage your academic profile, skills offered, skills you want to learn, and personal workspace tools."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Summary + Quick Links */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                <CampusImage
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                  fallbackTitle={currentUser.name.slice(0, 2)}
                />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {currentUser.name}
                </h2>
                <p className="text-xs text-slate-600">
                  {currentUser.university} · {currentUser.year}
                </p>
                <p className="text-xs text-indigo-700 font-medium mt-0.5">
                  {currentUser.verifiedStudent ? 'Verified Campus Account' : 'Unverified'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 tabular-nums">
              <div>
                <p className="font-display text-xl font-bold text-slate-900">
                  {currentUser.completedExchanges}
                </p>
                <p className="text-xs text-slate-500">Completed Swaps</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-slate-900">
                  {currentUser.rating.toFixed(1)} / 5.0
                </p>
                <p className="text-xs text-slate-500">Peer Rating</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
            <p className="text-xs font-semibold text-slate-500 px-2 pb-1">
              Personal Tools
            </p>
            <Link
              to="/skills/my-offers"
              className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              <span>My Offers & Deal Tracker</span>
              <span className="tabular-nums text-xs text-indigo-700 font-semibold">
                {pendingOffersCount}
              </span>
            </Link>
            <Link
              to="/notifications"
              className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              <span className="inline-flex items-center gap-2">
                <Bell className="w-4 h-4 text-slate-400" />
                Notifications
              </span>
              <span className="tabular-nums text-xs text-indigo-700 font-semibold">
                {unreadNotificationsCount}
              </span>
            </Link>
            <Link
              to="/assistant"
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>AI Study Assistant</span>
            </Link>
            <Link
              to="/membership"
              className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              <span className="inline-flex items-center gap-2">
                <Crown className="w-4 h-4 text-blue-600" />
                Membership Plan
              </span>
              <span className="text-xs text-slate-500 capitalize">{currentUser.plan}</span>
            </Link>
            <Link
              to="/demo"
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50 rounded-lg"
            >
              <UserCog className="w-4 h-4 text-slate-400" />
              <span>Demo Switcher & Admin Studio</span>
            </Link>
          </div>
        </div>

        {/* Profile Edit Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Edit Profile Information
            </h2>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                Saved locally
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                University
              </label>
              <input
                type="text"
                required
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Major / Field
              </label>
              <input
                type="text"
                required
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Class Standing
              </label>
              <input
                type="text"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Skills I Can Teach (comma-separated)
            </label>
            <input
              type="text"
              value={offeredText}
              onChange={(e) => setOfferedText(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Skills I Want to Learn (comma-separated)
            </label>
            <input
              type="text"
              value={wantedText}
              onChange={(e) => setWantedText(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export const NotificationsPage: React.FC = () => {
  const { state, markNotificationRead, markAllNotificationsRead } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="Stay updated on deal proposals, counter-offers, accepted Q&A answers, and tutoring confirmations."
        action={
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg min-h-[42px]"
          >
            Mark all as read
          </button>
        }
      />

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
        {state.notifications.map((n) => (
          <div
            key={n.id}
            className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              n.read ? 'bg-white' : 'bg-indigo-50/40'
            }`}
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-indigo-700 capitalize">
                  {n.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{n.timestamp}</span>
                {!n.read && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-700">Unread</span>
                  </>
                )}
              </div>
              <h2 className="mt-1 text-sm font-bold text-slate-900">{n.title}</h2>
              <p className="mt-0.5 text-sm text-slate-600">{n.body}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to={n.linkTo}
                onClick={() => markNotificationRead(n.id)}
                className="px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg min-h-[38px] inline-flex items-center"
              >
                Open
              </Link>
              {!n.read && (
                <button
                  type="button"
                  onClick={() => markNotificationRead(n.id)}
                  className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 min-h-[38px]"
                >
                  Mark read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MembershipPage: React.FC = () => {
  const { currentUser, upgradePlan } = useStore();

  const plans: {
    id: StudentUser['plan'];
    audience: string;
    name: string;
    price: string;
    features: string[];
  }[] = [
    {
      id: 'free',
      audience: 'For individual students',
      name: 'Student Free',
      price: '$0 / semester',
      features: [
        'Unlimited 1-for-1 Skill Swaps',
        'Access to Academic Hub Q&A and Practice Drills',
        'Join up to 5 Study Groups',
        'Direct peer messaging',
      ],
    },
    {
      id: 'pro',
      audience: 'For active peer tutors',
      name: 'UniConnect Pro',
      price: '$6 / month',
      features: [
        'Featured placement on Skill Exchange & Tutoring',
        'Custom Money + Skill milestone deal templates',
        'Unlimited Resource Library bookmarks & study packs',
        'Priority peer-matching alerts',
      ],
    },
    {
      id: 'campus-plus',
      audience: 'For clubs & project leads',
      name: 'Campus Plus',
      price: '$14 / month',
      features: [
        'Unlimited Study Groups & Project Recruitment slots',
        'Verified campus organization badge',
        'Bulk study resource sharing for student clubs',
        'Full platform analytics inside local workspace',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Student Membership Tiers"
        subtitle="Direct skill swaps are always free. Upgrade your local workspace preference to preview Pro and Campus Plus capabilities (no live billing charged in this demo)."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const active = currentUser.plan === plan.id;
          return (
            <div
              key={plan.id}
              className={`bg-white rounded-xl p-6 flex flex-col justify-between border ${
                active ? 'border-indigo-700 ring-1 ring-indigo-700' : 'border-slate-200'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-indigo-700">{plan.audience}</p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                  {plan.name}
                </h2>
                <p className="mt-2 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                  {plan.price}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={active}
                onClick={() => upgradePlan(plan.id)}
                className={`mt-6 w-full px-4 py-2.5 text-sm font-semibold rounded-lg min-h-[44px] ${
                  active
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-indigo-700 text-white hover:bg-indigo-800'
                }`}
              >
                {active ? 'Current Workspace Tier' : `Select ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const DemoAdminPage: React.FC = () => {
  const {
    state,
    currentUser,
    switchDemoAccount,
    toggleListingStatus,
    toggleUserVerified,
    resetDemoData,
  } = useStore();
  const [resetMessage, setResetMessage] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <PageHeader
        title="Demo Switcher & Admin Moderation Studio"
        subtitle="Dedicated demonstration & platform moderation workspace. Switch between student personas to test two-sided Skill Exchange negotiations, or moderate listings."
        action={
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setResetMessage(true);
              setTimeout(() => setResetMessage(false), 3000);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Seed Data</span>
          </button>
        }
      />

      {resetMessage && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-900">
          Workspace state reset to the original competition demo dataset.
        </div>
      )}

      {/* Demo Account Switcher */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Switch Active Demo Account
          </h2>
          <p className="text-sm text-slate-600">
            Currently signed in as <strong className="text-slate-900">{currentUser.name}</strong> ({currentUser.university}). Switch to Liam or Aisha to accept, decline, or counter-offer Maya’s proposals in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {state.users.map((user) => {
            const active = user.id === currentUser.id;
            return (
              <div
                key={user.id}
                className={`bg-white rounded-xl p-5 border flex flex-col justify-between ${
                  active ? 'border-indigo-700 ring-1 ring-indigo-700' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-indigo-700 capitalize">
                      {user.role}
                    </span>
                    <span className="tabular-nums">{user.completedExchanges} swaps</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                    {user.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">{user.university}</p>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                    Offers: {user.skillsOffered.join(', ')}
                  </p>
                </div>

                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    disabled={active}
                    onClick={() => switchDemoAccount(user.id)}
                    className={`w-full px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg min-h-[40px] ${
                      active
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-indigo-700 text-white hover:bg-indigo-800'
                    }`}
                  >
                    {active ? 'Active Account' : `Switch to ${user.name.split(' ')[0]}`}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleUserVerified(user.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {user.verifiedStudent ? 'Verified Student' : 'Unverified (Verify)'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Admin Listing Moderation */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Admin Listing Moderation ({state.listings.length})
          </h2>
          <p className="text-sm text-slate-600">
            Pause or restore any Skill Exchange listing across the campus directory.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {state.listings.map((lst) => (
            <div
              key={lst.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{lst.title}</p>
                <p className="text-xs text-slate-500">
                  {lst.ownerName} ({lst.ownerUniversity}) ·{' '}
                  {formatDealTypeLabel(lst.dealType)} ·{' '}
                  <span
                    className={
                      lst.status === 'active'
                        ? 'text-emerald-700 font-medium'
                        : 'text-amber-700 font-medium'
                    }
                  >
                    {lst.status}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleListingStatus(lst.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg shrink-0 min-h-[38px]"
              >
                {lst.status === 'active' ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Listing</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Activate Listing</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
