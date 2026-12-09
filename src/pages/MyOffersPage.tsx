import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SkillOffer } from '../types/uniconnect';
import {
  OfferStatusBadge,
  PageHeader,
  formatDealTypeLabel,
} from '../components/DealHelpers';
import { SkillSubNav } from '../components/SkillSubNav';

export const MyOffersPage: React.FC = () => {
  const {
    state,
    currentUser,
    acceptOffer,
    rejectOffer,
    counterOffer,
    cancelOffer,
    completeOffer,
    startConversation,
  } = useStore();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'incoming' | 'sent' | 'history'>('incoming');
  const [counteringId, setCounteringId] = useState<string | null>(null);
  const [counterSkill, setCounterSkill] = useState('');
  const [counterCash, setCounterCash] = useState<number>(0);
  const [counterNote, setCounterNote] = useState('');

  const incomingOffers = useMemo(
    () =>
      state.offers.filter(
        (o) =>
          o.recipientId === currentUser.id &&
          (o.status === 'pending' || o.status === 'countered' || o.status === 'accepted')
      ),
    [state.offers, currentUser.id]
  );

  const sentOffers = useMemo(
    () =>
      state.offers.filter(
        (o) =>
          o.senderId === currentUser.id &&
          (o.status === 'pending' || o.status === 'countered' || o.status === 'accepted')
      ),
    [state.offers, currentUser.id]
  );

  const archivedOffers = useMemo(
    () =>
      state.offers.filter(
        (o) =>
          (o.senderId === currentUser.id || o.recipientId === currentUser.id) &&
          (o.status === 'completed' || o.status === 'rejected' || o.status === 'cancelled')
      ),
    [state.offers, currentUser.id]
  );

  const displayedOffers =
    tab === 'incoming'
      ? incomingOffers
      : tab === 'sent'
      ? sentOffers
      : archivedOffers;

  const openCounterEditor = (offer: SkillOffer) => {
    setCounteringId(offer.id);
    setCounterSkill(offer.counterTerms?.offeredSkill ?? offer.offeredSkill);
    setCounterCash(offer.counterTerms?.cashAmount ?? offer.cashAmount);
    setCounterNote(offer.counterTerms?.note ?? '');
  };

  const handleCounterSubmit = (e: React.FormEvent, offerId: string) => {
    e.preventDefault();
    counterOffer(offerId, {
      offeredSkill: counterSkill.trim() || 'Adjusted Skill Terms',
      cashAmount: Number(counterCash) || 0,
      note: counterNote.trim() || 'Counter-offer terms proposed.',
    });
    setCounteringId(null);
  };

  const handleMessagePeer = (offer: SkillOffer) => {
    const peerId =
      offer.senderId === currentUser.id ? offer.recipientId : offer.senderId;
    const threadId = startConversation(
      peerId,
      `Deal · ${offer.listingTitle}`,
      `Following up on our deal proposal for "${offer.listingTitle}".`
    );
    navigate(`/messages?thread=${threadId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="My Offers & Deal Tracker"
        subtitle="Review incoming proposals, accept or decline offers, negotiate counter-offers, and track active exchanges."
      />

      <SkillSubNav />

      {/* Segmented Tabs */}
      <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        <button
          type="button"
          onClick={() => setTab('incoming')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap min-h-[40px] ${
            tab === 'incoming'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Incoming ({incomingOffers.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('sent')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap min-h-[40px] ${
            tab === 'sent'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Sent ({sentOffers.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap min-h-[40px] ${
            tab === 'history'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Completed & Closed ({archivedOffers.length})
        </button>
      </div>

      {/* Offer List */}
      {displayedOffers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            No offers in this view
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Browse active student listings or publish your own skill to start exchanging.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              to="/skills"
              className="px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg"
            >
              Browse Skill Exchange
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {displayedOffers.map((offer) => {
            const isSender = offer.senderId === currentUser.id;
            const isRecipient = offer.recipientId === currentUser.id;
            const activeCash =
              offer.counterTerms?.cashAmount !== undefined
                ? offer.counterTerms.cashAmount
                : offer.cashAmount;
            const activeSkill =
              offer.counterTerms?.offeredSkill ?? offer.offeredSkill;

            return (
              <div
                key={offer.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-indigo-700">
                        {formatDealTypeLabel(offer.dealType)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {isSender
                          ? `To ${offer.recipientName}`
                          : `From ${offer.senderName} (${offer.senderUniversity})`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Updated {offer.updatedAt}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                      {offer.listingTitle}
                    </h2>
                  </div>

                  <div className="shrink-0">
                    <OfferStatusBadge status={offer.status} />
                  </div>
                </div>

                {/* Current Deal Terms */}
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Skill / Deliverable Offered
                    </p>
                    <p className="mt-0.5 font-medium text-slate-900">{activeSkill}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Cash Component</p>
                    <p className="mt-0.5 font-medium text-slate-900 tabular-nums">
                      ${activeCash}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs font-medium text-slate-500">Latest Note</p>
                    <p className="mt-0.5 text-slate-700">
                      {offer.counterTerms?.note ?? offer.note}
                    </p>
                  </div>
                </div>

                {/* History Timeline */}
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    Negotiation Timeline
                  </p>
                  <div className="space-y-2 border-t border-slate-100 pt-2.5">
                    {offer.history.map((entry, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-600"
                      >
                        <span>
                          <strong className="text-slate-800">{entry.actor}</strong> —{' '}
                          {entry.action}: {entry.detail}
                        </span>
                        <span className="text-slate-400 tabular-nums shrink-0">
                          {entry.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Counter-offer Inline Form */}
                {counteringId === offer.id && (
                  <form
                    onSubmit={(e) => handleCounterSubmit(e, offer.id)}
                    className="bg-indigo-50/50 border border-indigo-200 rounded-xl p-4 space-y-3"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      Propose Counter-Offer Terms
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Adjusted Skill / Deliverable
                        </label>
                        <input
                          type="text"
                          required
                          value={counterSkill}
                          onChange={(e) => setCounterSkill(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg min-h-[40px]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Adjusted Cash (USD)
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={500}
                          value={counterCash}
                          onChange={(e) => setCounterCash(Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg tabular-nums min-h-[40px]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Counter-Offer Explanation
                      </label>
                      <input
                        type="text"
                        required
                        value={counterNote}
                        onChange={(e) => setCounterNote(e.target.value)}
                        placeholder="Explain your suggested adjustments..."
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg min-h-[40px]"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[40px]"
                      >
                        Send Counter-Offer
                      </button>
                      <button
                        type="button"
                        onClick={() => setCounteringId(null)}
                        className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg min-h-[40px]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {((isRecipient && offer.status === 'pending') ||
                    offer.status === 'countered') && (
                    <button
                      type="button"
                      onClick={() => acceptOffer(offer.id)}
                      className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg min-h-[40px]"
                    >
                      Accept Deal
                    </button>
                  )}

                  {(offer.status === 'pending' || offer.status === 'countered') && (
                    <button
                      type="button"
                      onClick={() => openCounterEditor(offer)}
                      className="px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg min-h-[40px]"
                    >
                      Counter-Offer
                    </button>
                  )}

                  {isRecipient &&
                    (offer.status === 'pending' || offer.status === 'countered') && (
                      <button
                        type="button"
                        onClick={() => rejectOffer(offer.id)}
                        className="px-4 py-2 text-sm font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg min-h-[40px]"
                      >
                        Decline
                      </button>
                    )}

                  {isSender &&
                    (offer.status === 'pending' || offer.status === 'countered') && (
                      <button
                        type="button"
                        onClick={() => cancelOffer(offer.id)}
                        className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg min-h-[40px]"
                      >
                        Cancel Offer
                      </button>
                    )}

                  {offer.status === 'accepted' && (
                    <button
                      type="button"
                      onClick={() => completeOffer(offer.id)}
                      className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg min-h-[40px]"
                    >
                      Mark Exchange Completed
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleMessagePeer(offer)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg min-h-[40px] ml-auto"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Message Peer</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
