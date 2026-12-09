import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeftRight,
  CheckCircle2,
  MessageSquare,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DealType, SkillCategory, SkillListing } from '../types/uniconnect';
import {
  PageHeader,
  formatDealSummary,
  formatDealTypeLabel,
} from '../components/DealHelpers';
import { SkillSubNav } from '../components/SkillSubNav';

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Programming',
  'Design',
  'Mathematics',
  'Data & AI',
  'Writing',
  'Music & Media',
  'Languages',
  'Engineering',
];

const DEAL_FILTERS: { label: string; value: 'all' | DealType }[] = [
  { label: 'All Deals', value: 'all' },
  { label: 'Skill Swap', value: 'skill-swap' },
  { label: 'Paid Service', value: 'paid' },
  { label: 'Money + Skill', value: 'money-plus-skill' },
  { label: 'Custom Deal', value: 'custom' },
];

export const SkillExchangePage: React.FC = () => {
  const { state, currentUser, proposeOffer, startConversation } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | SkillCategory>('All');
  const [dealFilter, setDealFilter] = useState<'all' | DealType>('all');
  const [formatFilter, setFormatFilter] = useState<'All' | 'Online' | 'In-Person' | 'Hybrid'>('All');

  const [detailListing, setDetailListing] = useState<SkillListing | null>(null);
  const [proposeListing, setProposeListing] = useState<SkillListing | null>(null);

  // Proposal form state
  const [dealType, setDealType] = useState<DealType>('skill-swap');
  const [offeredSkill, setOfferedSkill] = useState('');
  const [cashAmount, setCashAmount] = useState<number>(0);
  const [note, setNote] = useState('');
  const [submittedOfferSuccess, setSubmittedOfferSuccess] = useState(false);

  useEffect(() => {
    const proposeId = searchParams.get('propose');
    const detailId = searchParams.get('listing');
    if (proposeId) {
      const found = state.listings.find((l) => l.id === proposeId);
      if (found) openProposalModal(found);
    } else if (detailId) {
      const found = state.listings.find((l) => l.id === detailId);
      if (found) setDetailListing(found);
    }
  }, [searchParams, state.listings]);

  const openProposalModal = (listing: SkillListing) => {
    setProposeListing(listing);
    setDealType(listing.dealType);
    setOfferedSkill(
      listing.dealType === 'paid'
        ? 'Paid Session'
        : currentUser.skillsOffered[0] || listing.skillWanted || ''
    );
    setCashAmount(listing.priceAmount ?? 0);
    setNote('');
    setSubmittedOfferSuccess(false);
  };

  const closeModals = () => {
    setDetailListing(null);
    setProposeListing(null);
    if (searchParams.has('propose') || searchParams.has('listing')) {
      setSearchParams({});
    }
  };

  const filteredListings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.listings.filter((item) => {
      if (item.status !== 'active') return false;
      if (category !== 'All' && item.category !== category) return false;
      if (dealFilter !== 'all' && item.dealType !== dealFilter) return false;
      if (formatFilter !== 'All' && item.format !== formatFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.skillOffered.toLowerCase().includes(q) ||
        (item.skillWanted ?? '').toLowerCase().includes(q) ||
        item.ownerName.toLowerCase().includes(q) ||
        item.ownerUniversity.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [state.listings, query, category, dealFilter, formatFilter]);

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposeListing) return;
    proposeOffer({
      listingId: proposeListing.id,
      dealType,
      offeredSkill: dealType === 'paid' ? 'Paid Service Request' : offeredSkill.trim() || 'Skill Exchange',
      cashAmount: dealType === 'skill-swap' ? 0 : Number(cashAmount) || 0,
      note: note.trim() || `Interested in "${proposeListing.title}". Let's coordinate a session!`,
    });
    setSubmittedOfferSuccess(true);
  };

  const handleMessageOwner = (listing: SkillListing) => {
    const threadId = startConversation(
      listing.ownerId,
      `Skill · ${listing.skillOffered}`,
      `Hi ${listing.ownerName}, I saw your listing "${listing.title}" on UniConnect!`
    );
    navigate(`/messages?thread=${threadId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Skill Exchange Marketplace"
        subtitle="Find students who teach what you want to learn. Propose a 1-for-1 skill swap, book a paid session, or pitch a custom Money + Skill deal."
        action={
          <Link
            to="/skills/offer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Offer a Skill</span>
          </Link>
        }
      />

      <SkillSubNav />

      {/* Example Banner explaining Skill Swap cleanly */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Trade skills without spending money—or combine cash + skill
            </p>
            <p className="text-sm text-slate-600 mt-0.5">
              Example: Maya teaches <strong className="font-medium text-slate-800">C++ Programming</strong> in exchange for Liam teaching <strong className="font-medium text-slate-800">Graphic Design</strong>. Every proposal tracks pending, accepted, or counter-offered terms.
            </p>
          </div>
        </div>
        <Link
          to="/skills/custom-deal"
          className="text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap shrink-0"
        >
          Build a Custom Deal →
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (C++, Figma, Linear Algebra), universities, or students..."
              aria-label="Search skill listings"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white min-h-[44px]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={dealFilter}
              onChange={(e) => setDealFilter(e.target.value as 'all' | DealType)}
              aria-label="Filter by deal type"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
            >
              {DEAL_FILTERS.map((df) => (
                <option key={df.value} value={df.value}>
                  {df.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={formatFilter}
              onChange={(e) =>
                setFormatFilter(
                  e.target.value as 'All' | 'Online' | 'In-Person' | 'Hybrid'
                )
              }
              aria-label="Filter by session format"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
            >
              <option value="All">All Formats</option>
              <option value="Online">Online</option>
              <option value="In-Person">In-Person</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                category === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <p className="tabular-nums">
          Showing <strong className="text-slate-900">{filteredListings.length}</strong> active skill{' '}
          {filteredListings.length === 1 ? 'listing' : 'listings'}
        </p>
        {(query || category !== 'All' || dealFilter !== 'all' || formatFilter !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setDealFilter('all');
              setFormatFilter('All');
            }}
            className="text-xs font-medium text-indigo-700 hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Skill Grid */}
      {filteredListings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            No matching skill listings found
          </p>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Try clearing a filter or publish a skill request / custom offer for other students to discover.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setDealFilter('all');
                setFormatFilter('All');
              }}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
            >
              Reset Filters
            </button>
            <Link
              to="/skills/offer"
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg"
            >
              Offer a Skill
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => {
            const isOwnListing = listing.ownerId === currentUser.id;
            return (
              <article
                key={listing.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-indigo-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-indigo-700">
                      {formatDealTypeLabel(listing.dealType)}
                    </span>
                    <span>
                      {listing.category} · {listing.format}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-lg font-semibold text-slate-900">
                    {listing.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {listing.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <p>
                      <span className="font-medium text-slate-900">Teaches:</span>{' '}
                      {listing.skillOffered}
                    </p>
                    <p>
                      <span className="font-medium text-slate-900">Deal Terms:</span>{' '}
                      {formatDealSummary(
                        listing.dealType,
                        listing.priceAmount,
                        listing.skillWanted
                      )}
                    </p>
                    <p>
                      <span className="font-medium text-slate-900">Duration:</span>{' '}
                      {listing.duration} · {listing.level}
                    </p>
                    <p className="pt-1 text-slate-500">
                      {listing.ownerName} · {listing.ownerUniversity}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  {isOwnListing ? (
                    <Link
                      to="/skills/offer"
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors min-h-[44px]"
                    >
                      Your Listing (Manage)
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openProposalModal(listing)}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors min-h-[44px]"
                    >
                      Propose Deal
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDetailListing(listing)}
                    className="inline-flex items-center justify-center px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors min-h-[44px]"
                  >
                    Details
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Listing Detail Modal */}
      {detailListing && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="listing-detail-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-indigo-700">
                  {formatDealTypeLabel(detailListing.dealType)} · {detailListing.category}
                </p>
                <h2
                  id="listing-detail-title"
                  className="mt-1 font-display text-xl font-bold text-slate-900"
                >
                  {detailListing.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close details"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {detailListing.description}
            </p>

            <div className="mt-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <p>
                <span className="font-medium text-slate-900">Student:</span>{' '}
                {detailListing.ownerName} ({detailListing.ownerUniversity} · {detailListing.ownerMajor})
              </p>
              <p>
                <span className="font-medium text-slate-900">Preferred Terms:</span>{' '}
                {detailListing.customTerms}
              </p>
              <p>
                <span className="font-medium text-slate-900">Schedule & Format:</span>{' '}
                {detailListing.availability} · {detailListing.format} ({detailListing.duration})
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              {detailListing.ownerId !== currentUser.id && (
                <button
                  type="button"
                  onClick={() => {
                    const target = detailListing;
                    setDetailListing(null);
                    openProposalModal(target);
                  }}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
                >
                  Propose a Deal
                </button>
              )}
              {detailListing.ownerId !== currentUser.id && (
                <button
                  type="button"
                  onClick={() => handleMessageOwner(detailListing)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message Peer</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Propose Deal Modal */}
      {proposeListing && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="propose-deal-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Proposal to {proposeListing.ownerName} ({proposeListing.ownerUniversity})
                </p>
                <h2
                  id="propose-deal-title"
                  className="mt-1 font-display text-xl font-bold text-slate-900"
                >
                  {proposeListing.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close proposal modal"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedOfferSuccess ? (
              <div className="mt-6 text-center py-4 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    Proposal sent to {proposeListing.ownerName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    You can review status updates, send counter-offers, or cancel anytime in My Offers.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    to="/skills/my-offers"
                    onClick={closeModals}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] inline-flex items-center justify-center"
                  >
                    Track in My Offers
                  </Link>
                  <button
                    type="button"
                    onClick={closeModals}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg min-h-[44px]"
                  >
                    Keep Browsing
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProposalSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    Select Deal Structure
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['skill-swap', 'Skill Swap ($0)'],
                        ['paid', 'Paid Service'],
                        ['money-plus-skill', 'Money + Skill'],
                        ['custom', 'Custom Deal'],
                      ] as [DealType, string][]
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setDealType(value)}
                        className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border text-left transition-colors min-h-[44px] ${
                          dealType === value
                            ? 'border-indigo-700 bg-indigo-50 text-indigo-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {dealType !== 'paid' && (
                  <div>
                    <label
                      htmlFor="proposal-offered-skill"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Skill or Deliverable You Offer in Return
                    </label>
                    <input
                      id="proposal-offered-skill"
                      type="text"
                      required
                      value={offeredSkill}
                      onChange={(e) => setOfferedSkill(e.target.value)}
                      placeholder="e.g., 2 hours of C++ debugging or Figma UI review"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    />
                  </div>
                )}

                {dealType !== 'skill-swap' && (
                  <div>
                    <label
                      htmlFor="proposal-cash-amount"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Cash Contribution (USD)
                    </label>
                    <input
                      id="proposal-cash-amount"
                      type="number"
                      min={0}
                      max={500}
                      value={cashAmount}
                      onChange={(e) => setCashAmount(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 tabular-nums min-h-[44px]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="proposal-note"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Message & Proposed Schedule
                  </label>
                  <textarea
                    id="proposal-note"
                    rows={3}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share your current level, goals, and preferred times to meet..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div className="pt-2 flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={closeModals}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg min-h-[44px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
                  >
                    Send Deal Proposal
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
