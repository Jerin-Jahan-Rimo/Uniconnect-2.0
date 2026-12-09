import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Briefcase,
  Coins,
  Handshake,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CAMPUS_IMAGES } from '../data/seedData';
import {
  CampusImage,
  formatDealSummary,
  formatDealTypeLabel,
} from '../components/DealHelpers';

export const HomePage: React.FC = () => {
  const { state } = useStore();

  const featuredListings = state.listings
    .filter((l) => l.status === 'active')
    .slice(0, 3);

  const openQuestions = state.questions.slice(0, 2);
  const featuredGroups = state.studyGroups.slice(0, 2);
  const featuredPosts = state.communityPosts.slice(0, 2);

  return (
    <div className="bg-[#F8FAFC]">
      {/* 1. Hero Section — Clear 5-second purpose */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-indigo-700">
                UniConnect · Student Skill & Knowledge Exchange
              </p>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                Have a Skill? Share It. Need a Skill? Find It.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Discover skills, learn from other students, share your knowledge and exchange services. Connect with university students and grow together.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/skills"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <span>Find a Skill to Learn</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/skills/offer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-indigo-300 hover:bg-indigo-50/40 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <span>Offer a Skill to Others</span>
                </Link>
              </div>

              {/* Concrete 5-second exchange example */}
              <div className="mt-9 pt-6 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-500">
                  Real campus example · Exchange without money
                </p>
                <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-slate-700">
                  <span>
                    <strong className="font-semibold text-slate-900">Student A:</strong> “I can teach C++ programming.”
                  </span>
                  <ArrowLeftRight className="w-4 h-4 text-indigo-600 shrink-0 hidden sm:block" />
                  <span>
                    <strong className="font-semibold text-slate-900">Student B:</strong> “I can teach Graphic Design.”
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <CampusImage
                  src={CAMPUS_IMAGES.heroCollaboration}
                  alt="University students collaborating on laptops and design notebooks in a campus studio"
                  className="w-full h-full object-cover"
                  fallbackTitle="Campus Peer Collaboration"
                />
              </div>
            </div>
          </div>

          {/* Grounded platform activity strip */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {state.listings.filter((l) => l.status === 'active').length}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                Active student skill listings
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                4 Deal Modes
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                Swap, paid, hybrid, or custom terms
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {state.studyGroups.length} Active
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                Peer study circles & project teams
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                $0 Fee
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                For direct student-to-student skill swaps
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How UniConnect Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            How UniConnect Works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Built so any university student can trade knowledge, book affordable help, or collaborate in three straightforward steps.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-semibold text-indigo-700 tabular-nums">01. Discover or List</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
              Browse what peers teach or share yours
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Search by subject—from C++ and Linear Algebra to Figma and Academic Writing—or post a skill you can coach in minutes.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-semibold text-indigo-700 tabular-nums">02. Propose Your Deal</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
              Trade skills, pay fairly, or mix both
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Send a 1-for-1 skill swap, book a paid tutoring session, or negotiate a custom Money + Skill arrangement with counter-offers.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-sm font-semibold text-indigo-700 tabular-nums">03. Learn & Track</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
              Coordinate sessions and grow together
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Manage every proposal status, message peers directly, join study groups, and get academic Q&A support across campuses.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Featured Skill Exchange Listings */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Featured Skill Exchange Listings
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Live skills shared by students across universities—propose a swap, paid session, or custom deal.
              </p>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800 whitespace-nowrap"
            >
              <span>Browse all skills</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredListings.map((listing) => (
              <div
                key={listing.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-indigo-300 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-indigo-700">
                      {formatDealTypeLabel(listing.dealType)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{listing.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{listing.format}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-900">
                    {listing.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {listing.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                    <p>
                      <span className="font-medium text-slate-800">Terms:</span>{' '}
                      {formatDealSummary(
                        listing.dealType,
                        listing.priceAmount,
                        listing.skillWanted
                      )}
                    </p>
                    <p>
                      <span className="font-medium text-slate-800">Offered by:</span>{' '}
                      {listing.ownerName} · {listing.ownerUniversity}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <Link
                    to={`/skills?propose=${listing.id}`}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors min-h-[44px]"
                  >
                    Propose Deal
                  </Link>
                  <Link
                    to={`/skills?listing=${listing.id}`}
                    className="inline-flex items-center justify-center px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors min-h-[44px]"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Deal Types Explained */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <CampusImage
                src={CAMPUS_IMAGES.skillSwap}
                alt="Two university students trading programming and graphic design skills over a laptop"
                className="w-full aspect-[4/3] object-cover"
                fallbackTitle="Peer Skill Exchange"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Four Ways Students Structure Deals
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Not every student wants to pay cash—and sometimes a hybrid arrangement works best. UniConnect supports all four deal models natively.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm">
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>Skill Swap</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Two students trade expertise directly with $0 exchanged—like C++ coaching for Graphic Design.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm">
                  <Briefcase className="w-4 h-4" />
                  <span>Paid Service</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Book structured peer tutoring, essay review, or technical help at transparent student rates.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm">
                  <Coins className="w-4 h-4" />
                  <span>Money + Skill</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Combine a small payment with a skill—for example, $15 plus 1 hour of Python scripting for video editing.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm">
                  <Handshake className="w-4 h-4" />
                  <span>Custom Deal</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Propose custom deliverables, flexible session counts, and refine terms with built-in counter-offers.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/skills/custom-deal"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors min-h-[44px]"
              >
                <span>Create a Custom Deal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/skills/my-offers"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors min-h-[44px]"
              >
                <span>Track My Offers</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Academic Hub & Study Collaboration Highlights */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Academic Hub */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-[#F8FAFC] flex flex-col">
              <CampusImage
                src={CAMPUS_IMAGES.tutoringOnline}
                alt="Student taking notes during an online peer tutoring session"
                className="w-full aspect-[16/9] object-cover"
                fallbackTitle="Academic Learning Hub"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                    <BookOpen className="w-4 h-4" />
                    <span>Academic Hub</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                    Ask Course Questions, Practice & Download Notes
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Get step-by-step answers from students who aced the course, drill practice problems, access cheat sheets, or book 1-on-1 tutoring.
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
                    {openQuestions.map((q) => (
                      <div key={q.id} className="text-sm">
                        <span className="font-mono text-xs text-indigo-700 mr-2">
                          {q.courseCode}
                        </span>
                        <span className="font-medium text-slate-800">{q.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    to="/academic"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
                  >
                    <span>Explore Academic Hub</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Study Groups & Projects */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-[#F8FAFC] flex flex-col">
              <CampusImage
                src={CAMPUS_IMAGES.studyGroup}
                alt="University study group discussing problems in a sunlit campus library room"
                className="w-full aspect-[16/9] object-cover"
                fallbackTitle="Study Groups & Projects"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <Users className="w-4 h-4" />
                    <span>Collaboration</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                    Find Study Partners & Build Campus Projects
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Join recurring midterm prep circles or recruit student designers, engineers, and researchers for hackathons and capstones.
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
                    {featuredGroups.map((g) => (
                      <div key={g.id} className="text-sm flex items-center justify-between gap-3">
                        <span className="font-medium text-slate-800 truncate">{g.name}</span>
                        <span className="text-xs text-slate-500 whitespace-nowrap tabular-nums">
                          {g.memberIds.length}/{g.maxMembers} joined
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    to="/collaboration"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
                  >
                    <span>View Study Groups & Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Community & Marketplace Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Student Community, Educational Shorts & Buy/Sell
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Follow peer stories, watch 60-second concept breakdowns, or trade textbooks and studio gear with verified classmates.
              </p>
            </div>

            <div className="space-y-4">
              {featuredPosts.map((post) => (
                <Link
                  key={post.id}
                  to="/community"
                  className="block bg-white border border-slate-200 hover:border-indigo-300 rounded-xl p-5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-indigo-700">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.authorName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.createdAt}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {post.content}
                  </p>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/community"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
              >
                <span>Explore Community & Shorts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/assistant"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-indigo-700"
              >
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Open AI Study Assistant</span>
              </Link>
              <Link
                to="/messages"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-indigo-700"
              >
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>Student Messages</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <CampusImage
                src={CAMPUS_IMAGES.marketplaceBooks}
                alt="University textbooks, drawing tablet, and mechanical keyboard on a clean student desk"
                className="w-full aspect-[4/3] object-cover"
                fallbackTitle="Student Buy & Sell Marketplace"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-indigo-900 text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
              Ready to learn a new skill or share what you already know?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-indigo-100 leading-relaxed">
              Join students trading C++, Graphic Design, Linear Algebra, and project mentorship across campuses—with zero friction.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <Link
              to="/skills"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-indigo-900 bg-white hover:bg-indigo-50 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>Find a Skill to Learn</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/skills/offer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-600 border border-indigo-500 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>Offer a Skill</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
