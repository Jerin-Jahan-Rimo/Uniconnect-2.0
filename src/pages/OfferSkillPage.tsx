import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Pause, Play } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DealType, SkillCategory } from '../types/uniconnect';
import {
  PageHeader,
  formatDealSummary,
  formatDealTypeLabel,
} from '../components/DealHelpers';
import { SkillSubNav } from '../components/SkillSubNav';

const CATEGORIES: SkillCategory[] = [
  'Programming',
  'Design',
  'Mathematics',
  'Data & AI',
  'Writing',
  'Music & Media',
  'Languages',
  'Engineering',
];

export const OfferSkillPage: React.FC = () => {
  const { state, currentUser, createSkillListing, toggleListingStatus } = useStore();

  const [title, setTitle] = useState('');
  const [skillOffered, setSkillOffered] = useState('');
  const [skillWanted, setSkillWanted] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Programming');
  const [dealType, setDealType] = useState<DealType>('skill-swap');
  const [priceAmount, setPriceAmount] = useState<number>(20);
  const [customTerms, setCustomTerms] = useState('');
  const [description, setDescription] = useState('');
  const [format, setFormat] = useState<'Online' | 'In-Person' | 'Hybrid'>('Online');
  const [duration, setDuration] = useState('2 × 60 min');
  const [availability, setAvailability] = useState('Weekday evenings');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [createdSuccessTitle, setCreatedSuccessTitle] = useState<string | null>(null);

  const myListings = state.listings.filter((l) => l.ownerId === currentUser.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createSkillListing({
      title: title.trim(),
      skillOffered: skillOffered.trim(),
      skillWanted: dealType === 'paid' ? undefined : skillWanted.trim(),
      category,
      dealType,
      priceAmount: dealType === 'skill-swap' ? null : Number(priceAmount) || 0,
      customTerms:
        customTerms.trim() ||
        formatDealSummary(
          dealType,
          dealType === 'skill-swap' ? null : Number(priceAmount) || 0,
          skillWanted.trim()
        ),
      description: description.trim(),
      format,
      duration,
      availability,
      level,
    });

    setCreatedSuccessTitle(created.title);
    setTitle('');
    setSkillOffered('');
    setSkillWanted('');
    setCustomTerms('');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Offer Your Skills"
        subtitle="Share what you know with fellow students—choose a pure Skill Swap, Paid Service, Money + Skill blend, or open Custom Deal."
      />

      <SkillSubNav />

      {createdSuccessTitle && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-emerald-900 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>
              Published <strong>{createdSuccessTitle}</strong> to the Skill Exchange directory.
            </span>
          </div>
          <Link
            to="/skills"
            className="text-sm font-semibold text-emerald-800 hover:underline whitespace-nowrap"
          >
            View in Find Skills →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5"
        >
          <h2 className="font-display text-lg font-bold text-slate-900">
            Create a Skill Listing
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="offer-title" className="block text-sm font-medium text-slate-800 mb-1.5">
                Listing Headline
              </label>
              <input
                id="offer-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Python Data Analysis & Pandas Coaching"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor="offer-skill" className="block text-sm font-medium text-slate-800 mb-1.5">
                Skill You Teach
              </label>
              <input
                id="offer-skill"
                type="text"
                required
                value={skillOffered}
                onChange={(e) => setSkillOffered(e.target.value)}
                placeholder="e.g., Python & Pandas"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor="offer-category" className="block text-sm font-medium text-slate-800 mb-1.5">
                Category
              </label>
              <select
                id="offer-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-800 mb-1.5">
              Deal Type
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  ['skill-swap', 'Skill Swap'],
                  ['paid', 'Paid Service'],
                  ['money-plus-skill', 'Money + Skill'],
                  ['custom', 'Custom Deal'],
                ] as [DealType, string][]
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setDealType(val)}
                  className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors min-h-[44px] ${
                    dealType === val
                      ? 'border-indigo-700 bg-indigo-50 text-indigo-800'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dealType !== 'paid' && (
              <div>
                <label htmlFor="offer-wanted" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Skill You’d Like in Exchange
                </label>
                <input
                  id="offer-wanted"
                  type="text"
                  required={dealType === 'skill-swap'}
                  value={skillWanted}
                  onChange={(e) => setSkillWanted(e.target.value)}
                  placeholder="e.g., Graphic Design or Spanish"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                />
              </div>
            )}

            {dealType !== 'skill-swap' && (
              <div>
                <label htmlFor="offer-price" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Rate / Amount (USD)
                </label>
                <input
                  id="offer-price"
                  type="number"
                  min={0}
                  max={500}
                  value={priceAmount}
                  onChange={(e) => setPriceAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 tabular-nums min-h-[44px]"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="offer-format" className="block text-sm font-medium text-slate-800 mb-1.5">
                Format
              </label>
              <select
                id="offer-format"
                value={format}
                onChange={(e) =>
                  setFormat(e.target.value as 'Online' | 'In-Person' | 'Hybrid')
                }
                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              >
                <option value="Online">Online</option>
                <option value="In-Person">In-Person</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label htmlFor="offer-level" className="block text-sm font-medium text-slate-800 mb-1.5">
                Student Level
              </label>
              <select
                id="offer-level"
                value={level}
                onChange={(e) =>
                  setLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')
                }
                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label htmlFor="offer-duration" className="block text-sm font-medium text-slate-800 mb-1.5">
                Session Structure
              </label>
              <input
                id="offer-duration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="offer-availability" className="block text-sm font-medium text-slate-800 mb-1.5">
              Availability
            </label>
            <input
              id="offer-availability"
              type="text"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              placeholder="e.g., Tue/Thu evenings or Sunday afternoons"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
            />
          </div>

          <div>
            <label htmlFor="offer-description" className="block text-sm font-medium text-slate-800 mb-1.5">
              What Students Will Learn
            </label>
            <textarea
              id="offer-description"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe topics covered, how sessions run, and any prerequisites..."
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div>
            <label htmlFor="offer-terms" className="block text-sm font-medium text-slate-800 mb-1.5">
              Deal Terms Note (optional)
            </label>
            <input
              id="offer-terms"
              type="text"
              value={customTerms}
              onChange={(e) => setCustomTerms(e.target.value)}
              placeholder="e.g., Open to splitting into two 45-minute sessions"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors min-h-[44px]"
          >
            Publish Skill Listing
          </button>
        </form>

        {/* Live Preview + My Active Listings */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-xs font-semibold text-slate-500">Live Card Preview</p>
            <div className="mt-4 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <span className="font-semibold text-indigo-700">
                  {formatDealTypeLabel(dealType)}
                </span>
                <span>·</span>
                <span>{category}</span>
                <span>·</span>
                <span>{format}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                {title.trim() || 'Your Skill Listing Title'}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {description.trim() ||
                  'Your session description will appear here so peers immediately understand what they will learn.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                <p>
                  <strong className="text-slate-800">Teaches:</strong>{' '}
                  {skillOffered.trim() || 'Your Skill'}
                </p>
                <p>
                  <strong className="text-slate-800">Terms:</strong>{' '}
                  {formatDealSummary(
                    dealType,
                    dealType === 'skill-swap' ? null : priceAmount,
                    skillWanted.trim() || undefined
                  )}
                </p>
                <p className="text-slate-500">
                  {currentUser.name} · {currentUser.university}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              Your Published Listings ({myListings.length})
            </h2>
            {myListings.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600">
                You haven’t published a skill listing under {currentUser.name} yet.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {myListings.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-slate-500">
                        {formatDealTypeLabel(item.dealType)} ·{' '}
                        <span
                          className={
                            item.status === 'active'
                              ? 'text-emerald-700 font-medium'
                              : 'text-amber-700 font-medium'
                          }
                        >
                          {item.status === 'active' ? 'Active' : 'Paused'}
                        </span>
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleListingStatus(item.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg shrink-0 min-h-[36px]"
                    >
                      {item.status === 'active' ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Resume</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
