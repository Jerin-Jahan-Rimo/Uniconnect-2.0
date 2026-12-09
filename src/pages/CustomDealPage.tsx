import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, CheckCircle2, Coins, Handshake } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DealType } from '../types/uniconnect';
import { PageHeader, formatDealTypeLabel } from '../components/DealHelpers';
import { SkillSubNav } from '../components/SkillSubNav';

export const CustomDealPage: React.FC = () => {
  const { state, currentUser, proposeOffer } = useStore();
  const eligibleListings = state.listings.filter(
    (l) => l.status === 'active' && l.ownerId !== currentUser.id
  );

  const [selectedListingId, setSelectedListingId] = useState(
    eligibleListings[0]?.id ?? ''
  );
  const [dealType, setDealType] = useState<DealType>('money-plus-skill');
  const [offeredSkill, setOfferedSkill] = useState(
    currentUser.skillsOffered[0] ?? 'Python Automation'
  );
  const [cashAmount, setCashAmount] = useState<number>(15);
  const [note, setNote] = useState(
    'Proposing a flexible hybrid deal: 1 hour of hands-on coaching plus cash balance. Happy to adjust terms via counter-offer.'
  );
  const [sentOfferId, setSentOfferId] = useState<string | null>(null);

  const applyTemplate = (
    templateType: DealType,
    skill: string,
    cash: number,
    templateNote: string
  ) => {
    setDealType(templateType);
    setOfferedSkill(skill);
    setCashAmount(cash);
    setNote(templateNote);
    setSentOfferId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListingId) return;
    const offer = proposeOffer({
      listingId: selectedListingId,
      dealType,
      offeredSkill:
        dealType === 'paid' ? 'Paid Service Request' : offeredSkill.trim(),
      cashAmount: dealType === 'skill-swap' ? 0 : Number(cashAmount) || 0,
      note: note.trim(),
    });
    setSentOfferId(offer.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Create a Custom Deal"
        subtitle="Combine skills, sessions, and optional budget to craft an agreement that works for both students."
      />

      <SkillSubNav />

      {/* Deal Templates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() =>
            applyTemplate(
              'skill-swap',
              'C++ Programming (2 × 60 min)',
              0,
              'Pure 1-for-1 skill swap: I teach C++ pointers & data structures in exchange for two design/tutoring sessions.'
            )
          }
          className="text-left bg-white border border-slate-200 hover:border-indigo-400 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center gap-2 text-indigo-700 text-sm font-semibold">
            <ArrowLeftRight className="w-4 h-4" />
            <span>Pure Skill Swap Template</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            Trade 2 hours of your skill for 2 hours of theirs with $0 cash.
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            applyTemplate(
              'money-plus-skill',
              '1hr Python Scripting Help',
              15,
              'Offering $15 + 1 hour of Python automation coaching in exchange for your session.'
            )
          }
          className="text-left bg-white border border-slate-200 hover:border-indigo-400 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center gap-2 text-blue-700 text-sm font-semibold">
            <Coins className="w-4 h-4" />
            <span>Money + Skill Hybrid</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            Lower cash cost by contributing a practical skill alongside $15.
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            applyTemplate(
              'custom',
              'Hackathon Pitch & Slide Review',
              10,
              'Custom milestone deal: $10 + slide deck polish after our first deliverable review.'
            )
          }
          className="text-left bg-white border border-slate-200 hover:border-indigo-400 rounded-xl p-5 transition-colors"
        >
          <div className="flex items-center gap-2 text-indigo-700 text-sm font-semibold">
            <Handshake className="w-4 h-4" />
            <span>Milestone Custom Arrangement</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            Propose deliverables, split sessions, or project-based collaboration.
          </p>
        </button>
      </div>

      {/* Custom Deal Form */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-3xl">
        {sentOfferId ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Custom Deal Proposal Submitted
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Your {formatDealTypeLabel(dealType)} proposal is now live in My Offers, where the peer can Accept, Decline, or send a Counter-Offer.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link
                to="/skills/my-offers"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] inline-flex items-center justify-center"
              >
                Open My Offers Tracker
              </Link>
              <button
                type="button"
                onClick={() => setSentOfferId(null)}
                className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg min-h-[44px]"
              >
                Create Another Proposal
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="custom-target-listing"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Select Peer Listing
              </label>
              <select
                id="custom-target-listing"
                value={selectedListingId}
                onChange={(e) => setSelectedListingId(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
              >
                {eligibleListings.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title} — {l.ownerName} ({l.ownerUniversity})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-800 mb-1.5">
                Deal Composition
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    ['skill-swap', 'Skill Swap'],
                    ['money-plus-skill', 'Money + Skill'],
                    ['custom', 'Custom Deal'],
                    ['paid', 'Paid Service'],
                  ] as [DealType, string][]
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDealType(val)}
                    className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border min-h-[44px] ${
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
                  <label
                    htmlFor="custom-skill"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Skill / Service You Contribute
                  </label>
                  <input
                    id="custom-skill"
                    type="text"
                    required
                    value={offeredSkill}
                    onChange={(e) => setOfferedSkill(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg min-h-[44px]"
                  />
                </div>
              )}

              {dealType !== 'skill-swap' && (
                <div>
                  <label
                    htmlFor="custom-cash"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Cash Portion (USD)
                  </label>
                  <input
                    id="custom-cash"
                    type="number"
                    min={0}
                    max={500}
                    value={cashAmount}
                    onChange={(e) => setCashAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums min-h-[44px]"
                  />
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="custom-terms-note"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Detailed Proposal & Deliverables
              </label>
              <textarea
                id="custom-terms-note"
                rows={4}
                required
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors min-h-[44px]"
            >
              Submit Custom Deal Proposal
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
