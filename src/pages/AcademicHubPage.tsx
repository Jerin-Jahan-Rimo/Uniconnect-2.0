import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Download,
  FileText,
  Plus,
  Search,
  ThumbsUp,
  Video,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { StudyResource } from '../types/uniconnect';
import { PageHeader } from '../components/DealHelpers';

type AcademicTab = 'qa' | 'practice' | 'resources' | 'tutoring';

export const AcademicHubPage: React.FC = () => {
  const {
    state,
    postAcademicQuestion,
    addQuestionAnswer,
    acceptQuestionAnswer,
    upvoteQuestion,
    submitPracticeAnswer,
    toggleBookmarkResource,
    downloadResource,
    bookTutoringSession,
    cancelTutoringSession,
    createTutorListing,
  } = useStore();

  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const resolveInitialTab = (): AcademicTab => {
    const param = searchParams.get('tab');
    if (param === 'practice' || param === 'resources' || param === 'tutoring' || param === 'qa') {
      return param;
    }
    if (location.pathname.includes('practice')) return 'practice';
    if (location.pathname.includes('resources')) return 'resources';
    if (location.pathname.includes('tutoring')) return 'tutoring';
    return 'qa';
  };

  const [tab, setTab] = useState<AcademicTab>(resolveInitialTab);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setTab(resolveInitialTab());
  }, [location.pathname, searchParams]);

  const switchTab = (next: AcademicTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  // Q&A state
  const [qaFilter, setQaFilter] = useState<'all' | 'solved' | 'open'>('all');
  const [showAskModal, setShowAskModal] = useState(false);
  const [qCourse, setQCourse] = useState('');
  const [qSubject, setQSubject] = useState('Computer Science');
  const [qTitle, setQTitle] = useState('');
  const [qBody, setQBody] = useState('');
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});

  // Practice state
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedProblems, setCheckedProblems] = useState<Record<string, boolean>>({});

  // Resources state
  const [previewResource, setPreviewResource] = useState<StudyResource | null>(null);

  // Tutoring state
  const [bookingTutorId, setBookingTutorId] = useState<string | null>(null);
  const [bookingSlot, setBookingSlot] = useState('Tomorrow · 4:00 PM');
  const [showBecomeTutor, setShowBecomeTutor] = useState(false);
  const [tutSubject, setTutSubject] = useState('');
  const [tutRate, setTutRate] = useState(20);
  const [tutSwap, setTutSwap] = useState(true);
  const [tutAvail, setTutAvail] = useState('Wed / Fri afternoons');
  const [tutBio, setTutBio] = useState('');

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.questions.filter((item) => {
      if (qaFilter === 'solved' && !item.solved) return false;
      if (qaFilter === 'open' && item.solved) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.courseCode.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q)
      );
    });
  }, [state.questions, qaFilter, search]);

  const filteredResources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.resources.filter((r) => {
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.courseCode.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q)
      );
    });
  }, [state.resources, search]);

  const filteredTutors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.tutoringSessions.filter((t) => {
      if (!q) return true;
      return (
        t.subject.toLowerCase().includes(q) ||
        t.tutorName.toLowerCase().includes(q) ||
        t.tutorUniversity.toLowerCase().includes(q)
      );
    });
  }, [state.tutoringSessions, search]);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    postAcademicQuestion({
      courseCode: qCourse.trim().toUpperCase() || 'GEN 101',
      subject: qSubject,
      title: qTitle.trim(),
      body: qBody.trim(),
    });
    setQCourse('');
    setQTitle('');
    setQBody('');
    setShowAskModal(false);
  };

  const handleAnswerSubmit = (e: React.FormEvent, questionId: string) => {
    e.preventDefault();
    const text = (answerDrafts[questionId] ?? '').trim();
    if (!text) return;
    addQuestionAnswer(questionId, text);
    setAnswerDrafts((prev) => ({ ...prev, [questionId]: '' }));
  };

  const handleCheckPractice = (problemId: string, correctIdx: number) => {
    const picked = selectedOptions[problemId];
    if (picked === undefined) return;
    setCheckedProblems((prev) => ({ ...prev, [problemId]: true }));
    submitPracticeAnswer(problemId, picked === correctIdx);
  };

  const handleBecomeTutor = (e: React.FormEvent) => {
    e.preventDefault();
    createTutorListing({
      subject: tutSubject.trim(),
      ratePerHour: Number(tutRate) || 18,
      swapAccepted: tutSwap,
      nextAvailable: tutAvail.trim(),
      bio: tutBio.trim(),
    });
    setTutSubject('');
    setTutBio('');
    setShowBecomeTutor(false);
  };

  const solvedCount = state.practiceProblems.filter((p) => p.solvedByCurrentUser).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Academic Hub"
        subtitle="Ask course questions, drill practice problems, download peer-reviewed notes, and book 1-on-1 online tutoring."
        action={
          tab === 'qa' ? (
            <button
              type="button"
              onClick={() => setShowAskModal(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Ask a Question</span>
            </button>
          ) : tab === 'tutoring' ? (
            <button
              type="button"
              onClick={() => setShowBecomeTutor(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Offer Tutoring</span>
            </button>
          ) : undefined
        }
      />

      {/* Segmented Navigation + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              ['qa', 'Academic Help & Question Bank'],
              ['practice', 'Practice Problems'],
              ['resources', 'Resource Library'],
              ['tutoring', 'Online Tutoring'],
            ] as [AcademicTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => switchTab(id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                tab === id
                  ? 'bg-indigo-700 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses, topics, tutors..."
            aria-label="Search Academic Hub"
            className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[42px]"
          />
        </div>
      </div>

      {/* TAB 1: Q&A & Question Bank */}
      {tab === 'qa' && (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            {(['all', 'open', 'solved'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setQaFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md min-h-[36px] ${
                  qaFilter === status
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {status === 'all'
                  ? 'All Questions'
                  : status === 'open'
                  ? 'Needs Answer'
                  : 'Solved'}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {filteredQuestions.map((q) => (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-indigo-700">
                        {q.courseCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {q.authorName} ({q.authorUniversity})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={q.solved ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'}>
                        {q.solved ? 'Solved' : 'Open'}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                      {q.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => upvoteQuestion(q.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg shrink-0 min-h-[36px] tabular-nums"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{q.upvotes}</span>
                  </button>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{q.body}</p>

                {/* Answers */}
                {q.answers.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <p className="text-xs font-semibold text-slate-500">
                      Peer Solutions ({q.answers.length})
                    </p>
                    {q.answers.map((ans) => (
                      <div
                        key={ans.id}
                        className={`p-4 rounded-lg border text-sm ${
                          ans.isAccepted
                            ? 'bg-emerald-50/50 border-emerald-200'
                            : 'bg-[#F8FAFC] border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                          <span className="font-medium text-slate-800">
                            {ans.authorName} · {ans.authorUniversity}
                          </span>
                          {ans.isAccepted ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Accepted Solution
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => acceptQuestionAnswer(q.id, ans.id)}
                              className="text-indigo-700 hover:underline font-medium"
                            >
                              Mark as Accepted
                            </button>
                          )}
                        </div>
                        <p className="text-slate-700 leading-relaxed">{ans.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add answer */}
                <form
                  onSubmit={(e) => handleAnswerSubmit(e, q.id)}
                  className="pt-2 flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="text"
                    value={answerDrafts[q.id] ?? ''}
                    onChange={(e) =>
                      setAnswerDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Share a clear explanation or hint..."
                    className="flex-1 px-3.5 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white min-h-[42px]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px] whitespace-nowrap"
                  >
                    Post Solution
                  </button>
                </form>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Practice Problems */}
      {tab === 'practice' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Quick Concept Drills
              </h2>
              <p className="text-sm text-slate-600">
                Test your readiness before midterms with instant step-by-step explanations.
              </p>
            </div>
            <div className="text-right tabular-nums">
              <p className="font-display text-xl font-bold text-indigo-700">
                {solvedCount} / {state.practiceProblems.length}
              </p>
              <p className="text-xs text-slate-500">Completed</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {state.practiceProblems.map((prob) => {
              const picked = selectedOptions[prob.id];
              const isChecked = checkedProblems[prob.id] || prob.solvedByCurrentUser;
              const isCorrect =
                picked === prob.correctIndex ||
                (prob.solvedByCurrentUser && picked === undefined);

              return (
                <div
                  key={prob.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-indigo-700">
                      {prob.subject} · {prob.topic}
                    </span>
                    <span>{prob.difficulty}</span>
                  </div>

                  <h3 className="font-display text-base font-semibold text-slate-900 leading-snug">
                    {prob.question}
                  </h3>

                  <div className="space-y-2">
                    {prob.options.map((opt, idx) => {
                      const active = picked === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSelectedOptions((prev) => ({ ...prev, [prob.id]: idx }));
                            setCheckedProblems((prev) => ({ ...prev, [prob.id]: false }));
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm rounded-lg border transition-colors min-h-[44px] ${
                            active
                              ? 'border-indigo-700 bg-indigo-50 text-indigo-900 font-medium'
                              : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={picked === undefined}
                      onClick={() => handleCheckPractice(prob.id, prob.correctIndex)}
                      className="px-4 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 disabled:opacity-45 rounded-lg min-h-[42px]"
                    >
                      Check Answer
                    </button>
                    {prob.solvedByCurrentUser && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        Mastered
                      </span>
                    )}
                  </div>

                  {isChecked && (
                    <div
                      className={`p-4 rounded-lg border text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <p className="font-semibold">
                        {isCorrect
                          ? 'Correct!'
                          : `Not quite — correct answer: ${prob.options[prob.correctIndex]}`}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed opacity-90">
                        {prob.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Resource Library */}
      {tab === 'resources' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-indigo-700">{res.type}</span>
                  <span className="font-mono">{res.courseCode}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                  {res.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {res.summary}
                </p>
                <p className="mt-4 text-xs text-slate-500 tabular-nums">
                  {res.authorName} · {res.university} · {res.pages} pages ·{' '}
                  {res.downloads} downloads
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    downloadResource(res.id);
                    setPreviewResource(res);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Notes</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmarkResource(res.id)}
                  aria-label={res.bookmarked ? 'Remove bookmark' : 'Bookmark resource'}
                  className={`px-3 py-2.5 rounded-lg border min-h-[44px] flex items-center justify-center ${
                    res.bookmarked
                      ? 'border-indigo-700 bg-indigo-50 text-indigo-700'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Online Tutoring */}
      {tab === 'tutoring' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tut) => (
            <div
              key={tut.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-indigo-700">
                    {tut.tutorUniversity}
                  </span>
                  <span className="tabular-nums font-medium text-slate-800">
                    ${tut.ratePerHour}/hr {tut.swapAccepted ? '· Swap Open' : ''}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                  {tut.tutorName}
                </h3>
                <p className="text-xs text-slate-500">{tut.tutorMajor}</p>
                <p className="mt-3 text-sm font-medium text-slate-900">{tut.subject}</p>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{tut.bio}</p>
                <p className="mt-3 text-xs text-slate-500">
                  Next slot: <strong className="text-slate-700">{tut.nextAvailable}</strong> ·{' '}
                  <span className="tabular-nums">{tut.rating.toFixed(1)} rating</span>
                </p>
              </div>

              <div className="mt-5">
                {tut.bookedByCurrentUser ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between gap-2">
                    <div className="text-xs text-emerald-900">
                      <p className="font-semibold">Booked: {tut.bookedSlot}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cancelTutoringSession(tut.id)}
                      className="text-xs font-semibold text-rose-700 hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
                ) : bookingTutorId === tut.id ? (
                  <div className="space-y-2.5 bg-[#F8FAFC] p-3 rounded-lg border border-slate-200">
                    <input
                      type="text"
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg min-h-[38px]"
                      aria-label="Preferred tutoring slot"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          bookTutoringSession(tut.id, bookingSlot);
                          setBookingTutorId(null);
                        }}
                        className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-indigo-700 rounded-lg min-h-[38px]"
                      >
                        Confirm Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingTutorId(null)}
                        className="px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-300 rounded-lg min-h-[38px]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setBookingTutorId(tut.id);
                      setBookingSlot(tut.nextAvailable);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
                  >
                    <Video className="w-4 h-4" />
                    <span>Book Online Session</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ask Question Modal */}
      {showAskModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Ask an Academic Question
              </h2>
              <button
                type="button"
                onClick={() => setShowAskModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAskSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Course Code
                  </label>
                  <input
                    type="text"
                    required
                    value={qCourse}
                    onChange={(e) => setQCourse(e.target.value)}
                    placeholder="e.g. CS 170"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={qSubject}
                    onChange={(e) => setQSubject(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Question Summary
                </label>
                <input
                  type="text"
                  required
                  value={qTitle}
                  onChange={(e) => setQTitle(e.target.value)}
                  placeholder="What are you stuck on?"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Details & What You Tried
                </label>
                <textarea
                  rows={4}
                  required
                  value={qBody}
                  onChange={(e) => setQBody(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAskModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px]"
                >
                  Post Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Resource Preview Modal */}
      {previewResource && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-indigo-700">
                  {previewResource.type} · {previewResource.courseCode}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {previewResource.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewResource(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <pre className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
              {previewResource.previewContent}
            </pre>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Shared by {previewResource.authorName} ({previewResource.university})
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <Download className="w-3.5 h-3.5" />
                Saved to session
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Offer Tutoring Modal */}
      {showBecomeTutor && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                List Yourself as a Peer Tutor
              </h2>
              <button
                type="button"
                onClick={() => setShowBecomeTutor(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleBecomeTutor} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Courses / Subjects You Tutor
                </label>
                <input
                  type="text"
                  required
                  value={tutSubject}
                  onChange={(e) => setTutSubject(e.target.value)}
                  placeholder="e.g., Organic Chemistry & Lab Reports"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Hourly Rate (USD)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={tutRate}
                    onChange={(e) => setTutRate(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums min-h-[42px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Next Available Slot
                  </label>
                  <input
                    type="text"
                    required
                    value={tutAvail}
                    onChange={(e) => setTutAvail(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={tutSwap}
                  onChange={(e) => setTutSwap(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-700"
                />
                <span>Also open to Skill Swaps instead of payment</span>
              </label>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Short Tutoring Bio
                </label>
                <textarea
                  rows={3}
                  required
                  value={tutBio}
                  onChange={(e) => setTutBio(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBecomeTutor(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px]"
                >
                  Publish Tutor Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
