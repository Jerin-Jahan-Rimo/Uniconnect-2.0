import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_STORE_STATE } from '../data/seedData';
import {
  AcademicQuestion,
  CommunityPost,
  DealType,
  MarketplaceItem,
  MessageThread,
  NotificationItem,
  ProjectCollab,
  SkillCategory,
  SkillListing,
  SkillOffer,
  StudentUser,
  StudyGroup,
  TutoringSession,
  UniConnectStoreState,
} from '../types/uniconnect';

const STORAGE_KEY = 'uniconnect_v2_store_state';

function nowTimeLabel(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function todayDateLabel(): string {
  return new Date().toISOString().slice(0, 10);
}

interface ProposeOfferInput {
  listingId: string;
  dealType: DealType;
  offeredSkill: string;
  cashAmount: number;
  note: string;
}

interface CreateListingInput {
  title: string;
  skillOffered: string;
  skillWanted?: string;
  category: SkillCategory;
  dealType: DealType;
  priceAmount: number | null;
  customTerms: string;
  description: string;
  format: 'In-Person' | 'Online' | 'Hybrid';
  duration: string;
  availability: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface StoreContextValue {
  state: UniConnectStoreState;
  currentUser: StudentUser;
  unreadNotificationsCount: number;
  pendingOffersCount: number;

  // Skill Exchange
  createSkillListing: (input: CreateListingInput) => SkillListing;
  toggleListingStatus: (listingId: string) => void;
  proposeOffer: (input: ProposeOfferInput) => SkillOffer;
  acceptOffer: (offerId: string) => void;
  rejectOffer: (offerId: string) => void;
  counterOffer: (
    offerId: string,
    counter: { cashAmount: number; offeredSkill: string; note: string }
  ) => void;
  cancelOffer: (offerId: string) => void;
  completeOffer: (offerId: string) => void;

  // Academic Hub
  postAcademicQuestion: (input: {
    courseCode: string;
    subject: string;
    title: string;
    body: string;
  }) => void;
  addQuestionAnswer: (questionId: string, body: string) => void;
  acceptQuestionAnswer: (questionId: string, answerId: string) => void;
  upvoteQuestion: (questionId: string) => void;
  submitPracticeAnswer: (problemId: string, isCorrect: boolean) => void;
  toggleBookmarkResource: (resourceId: string) => void;
  downloadResource: (resourceId: string) => void;
  bookTutoringSession: (sessionId: string, slot: string) => void;
  cancelTutoringSession: (sessionId: string) => void;
  createTutorListing: (input: {
    subject: string;
    ratePerHour: number;
    swapAccepted: boolean;
    nextAvailable: string;
    bio: string;
  }) => void;

  // Collaboration
  createStudyGroup: (input: {
    name: string;
    course: string;
    schedule: string;
    mode: 'Online' | 'Library' | 'Hybrid';
    maxMembers: number;
    description: string;
    topics: string[];
  }) => void;
  toggleJoinStudyGroup: (groupId: string) => void;
  createProject: (input: {
    title: string;
    summary: string;
    rolesNeeded: string[];
    stack: string[];
    stage: 'Idea' | 'Prototype' | 'Beta';
  }) => void;
  applyToProject: (projectId: string) => void;

  // Community & Marketplace
  createCommunityPost: (input: {
    category: CommunityPost['category'];
    title: string;
    content: string;
  }) => void;
  toggleLikePost: (postId: string) => void;
  addPostComment: (postId: string, text: string) => void;
  toggleLikeShort: (shortId: string) => void;
  toggleSaveShort: (shortId: string) => void;
  createMarketplaceItem: (input: {
    title: string;
    category: MarketplaceItem['category'];
    condition: MarketplaceItem['condition'];
    price: number;
    openToSkillSwap: boolean;
    description: string;
  }) => void;
  reserveMarketplaceItem: (itemId: string) => void;

  // Personal Tools
  sendMessage: (threadId: string, text: string) => void;
  startConversation: (participantId: string, contextTag: string, initialText?: string) => string;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (updates: Partial<Pick<StudentUser, 'name' | 'university' | 'major' | 'year' | 'bio' | 'skillsOffered' | 'skillsWanted'>>) => void;
  upgradePlan: (plan: StudentUser['plan']) => void;

  // Dedicated Demo & Admin Controls
  switchDemoAccount: (userId: string) => void;
  toggleUserVerified: (userId: string) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UniConnectStoreState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UniConnectStoreState;
        if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.listings)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors and load seed
    }
    return INITIAL_STORE_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota failures
    }
  }, [state]);

  const currentUser = useMemo(() => {
    return state.users.find((u) => u.id === state.currentUserId) ?? state.users[0];
  }, [state.users, state.currentUserId]);

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const pendingOffersCount = useMemo(
    () =>
      state.offers.filter(
        (o) =>
          (o.recipientId === currentUser.id || o.senderId === currentUser.id) &&
          (o.status === 'pending' || o.status === 'countered')
      ).length,
    [state.offers, currentUser.id]
  );

  const addNotification = (
    prev: UniConnectStoreState,
    item: Omit<NotificationItem, 'id' | 'read' | 'timestamp'>
  ): NotificationItem[] => [
    {
      ...item,
      id: `not-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      read: false,
      timestamp: 'Just now',
    },
    ...prev.notifications,
  ];

  const createSkillListing = (input: CreateListingInput): SkillListing => {
    const newListing: SkillListing = {
      id: `lst-${Date.now()}`,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerUniversity: currentUser.university,
      ownerMajor: currentUser.major,
      ownerAvatar: currentUser.avatarUrl,
      title: input.title,
      skillOffered: input.skillOffered,
      skillWanted: input.skillWanted,
      category: input.category,
      dealType: input.dealType,
      priceAmount: input.priceAmount,
      currency: 'USD',
      customTerms: input.customTerms,
      description: input.description,
      format: input.format,
      duration: input.duration,
      availability: input.availability,
      level: input.level,
      createdAt: todayDateLabel(),
      status: 'active',
    };

    setState((prev) => ({
      ...prev,
      listings: [newListing, ...prev.listings],
      notifications: addNotification(prev, {
        title: 'Skill listing published',
        body: `"${newListing.title}" is now visible in the Skill Exchange directory.`,
        category: 'offer',
        linkTo: '/skills',
      }),
    }));

    return newListing;
  };

  const toggleListingStatus = (listingId: string) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((l) =>
        l.id === listingId
          ? { ...l, status: l.status === 'active' ? 'paused' : 'active' }
          : l
      ),
    }));
  };

  const proposeOffer = (input: ProposeOfferInput): SkillOffer => {
    const listing = state.listings.find((l) => l.id === input.listingId);
    const newOffer: SkillOffer = {
      id: `off-${Date.now()}`,
      listingId: input.listingId,
      listingTitle: listing?.title ?? 'Skill Exchange Deal',
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderUniversity: currentUser.university,
      recipientId: listing?.ownerId ?? 'stu-liam',
      recipientName: listing?.ownerName ?? 'Student Peer',
      dealType: input.dealType,
      offeredSkill: input.offeredSkill,
      cashAmount: input.cashAmount,
      note: input.note,
      status: 'pending',
      createdAt: `${todayDateLabel()} ${nowTimeLabel()}`,
      updatedAt: `${todayDateLabel()} ${nowTimeLabel()}`,
      history: [
        {
          actor: currentUser.name,
          action: 'Proposed Deal',
          detail: `${input.offeredSkill || 'Paid/Custom terms'}${
            input.cashAmount > 0 ? ` · $${input.cashAmount}` : ''
          }`,
          timestamp: `${todayDateLabel()} ${nowTimeLabel()}`,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      offers: [newOffer, ...prev.offers],
      notifications: addNotification(prev, {
        title: 'Deal proposal sent',
        body: `Your proposal for "${newOffer.listingTitle}" was sent to ${newOffer.recipientName}.`,
        category: 'offer',
        linkTo: '/skills/my-offers',
      }),
    }));

    return newOffer;
  };

  const acceptOffer = (offerId: string) => {
    setState((prev) => {
      const target = prev.offers.find((o) => o.id === offerId);
      const updatedOffers = prev.offers.map((o) =>
        o.id === offerId
          ? {
              ...o,
              status: 'accepted' as const,
              updatedAt: `${todayDateLabel()} ${nowTimeLabel()}`,
              history: [
                ...o.history,
                {
                  actor: currentUser.name,
                  action: 'Accepted Deal',
                  detail: 'Terms confirmed by both peers.',
                  timestamp: `${todayDateLabel()} ${nowTimeLabel()}`,
                },
              ],
            }
          : o
      );

      return {
        ...prev,
        offers: updatedOffers,
        notifications: addNotification(prev, {
          title: 'Offer accepted',
          body: `Deal confirmed for "${target?.listingTitle ?? 'Skill Exchange'}". Coordinate session details in Messages.`,
          category: 'offer',
          linkTo: '/messages',
        }),
      };
    });
  };

  const rejectOffer = (offerId: string) => {
    setState((prev) => ({
      ...prev,
      offers: prev.offers.map((o) =>
        o.id === offerId
          ? {
              ...o,
              status: 'rejected' as const,
              updatedAt: `${todayDateLabel()} ${nowTimeLabel()}`,
              history: [
                ...o.history,
                {
                  actor: currentUser.name,
                  action: 'Declined Deal',
                  detail: 'Proposal declined.',
                  timestamp: `${todayDateLabel()} ${nowTimeLabel()}`,
                },
              ],
            }
          : o
      ),
    }));
  };

  const counterOffer = (
    offerId: string,
    counter: { cashAmount: number; offeredSkill: string; note: string }
  ) => {
    setState((prev) => {
      const target = prev.offers.find((o) => o.id === offerId);
      return {
        ...prev,
        offers: prev.offers.map((o) =>
          o.id === offerId
            ? {
                ...o,
                status: 'countered' as const,
                counterTerms: counter,
                updatedAt: `${todayDateLabel()} ${nowTimeLabel()}`,
                history: [
                  ...o.history,
                  {
                    actor: currentUser.name,
                    action: 'Sent Counter-Offer',
                    detail: `${counter.offeredSkill || 'Adjusted terms'} · $${counter.cashAmount}`,
                    timestamp: `${todayDateLabel()} ${nowTimeLabel()}`,
                  },
                ],
              }
            : o
        ),
        notifications: addNotification(prev, {
          title: 'Counter-offer sent',
          body: `Updated terms proposed on "${target?.listingTitle ?? 'Skill Deal'}".`,
          category: 'offer',
          linkTo: '/skills/my-offers',
        }),
      };
    });
  };

  const cancelOffer = (offerId: string) => {
    setState((prev) => ({
      ...prev,
      offers: prev.offers.map((o) =>
        o.id === offerId
          ? {
              ...o,
              status: 'cancelled' as const,
              updatedAt: `${todayDateLabel()} ${nowTimeLabel()}`,
              history: [
                ...o.history,
                {
                  actor: currentUser.name,
                  action: 'Cancelled Proposal',
                  detail: 'Withdrawn by proposer.',
                  timestamp: `${todayDateLabel()} ${nowTimeLabel()}`,
                },
              ],
            }
          : o
      ),
    }));
  };

  const completeOffer = (offerId: string) => {
    setState((prev) => ({
      ...prev,
      offers: prev.offers.map((o) =>
        o.id === offerId
          ? {
              ...o,
              status: 'completed' as const,
              updatedAt: `${todayDateLabel()} ${nowTimeLabel()}`,
              history: [
                ...o.history,
                {
                  actor: currentUser.name,
                  action: 'Marked Completed',
                  detail: 'Exchange successfully completed.',
                  timestamp: `${todayDateLabel()} ${nowTimeLabel()}`,
                },
              ],
            }
          : o
      ),
      users: prev.users.map((u) =>
        u.id === currentUser.id
          ? { ...u, completedExchanges: u.completedExchanges + 1 }
          : u
      ),
    }));
  };

  const postAcademicQuestion: StoreContextValue['postAcademicQuestion'] = (input) => {
    const q: AcademicQuestion = {
      id: `q-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorUniversity: currentUser.university,
      courseCode: input.courseCode,
      subject: input.subject,
      title: input.title,
      body: input.body,
      solved: false,
      createdAt: todayDateLabel(),
      upvotes: 1,
      answers: [],
    };
    setState((prev) => ({
      ...prev,
      questions: [q, ...prev.questions],
    }));
  };

  const addQuestionAnswer = (questionId: string, body: string) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              answers: [
                ...q.answers,
                {
                  id: `ans-${Date.now()}`,
                  authorId: currentUser.id,
                  authorName: currentUser.name,
                  authorUniversity: currentUser.university,
                  body,
                  createdAt: todayDateLabel(),
                  isAccepted: false,
                  upvotes: 1,
                },
              ],
            }
          : q
      ),
    }));
  };

  const acceptQuestionAnswer = (questionId: string, answerId: string) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              solved: true,
              answers: q.answers.map((a) => ({
                ...a,
                isAccepted: a.id === answerId,
              })),
            }
          : q
      ),
    }));
  };

  const upvoteQuestion = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === questionId ? { ...q, upvotes: q.upvotes + 1 } : q
      ),
    }));
  };

  const submitPracticeAnswer = (problemId: string, isCorrect: boolean) => {
    if (!isCorrect) return;
    setState((prev) => ({
      ...prev,
      practiceProblems: prev.practiceProblems.map((p) =>
        p.id === problemId ? { ...p, solvedByCurrentUser: true } : p
      ),
    }));
  };

  const toggleBookmarkResource = (resourceId: string) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === resourceId ? { ...r, bookmarked: !r.bookmarked } : r
      ),
    }));
  };

  const downloadResource = (resourceId: string) => {
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === resourceId ? { ...r, downloads: r.downloads + 1 } : r
      ),
    }));
  };

  const bookTutoringSession = (sessionId: string, slot: string) => {
    setState((prev) => {
      const target = prev.tutoringSessions.find((t) => t.id === sessionId);
      return {
        ...prev,
        tutoringSessions: prev.tutoringSessions.map((t) =>
          t.id === sessionId
            ? { ...t, bookedByCurrentUser: true, bookedSlot: slot }
            : t
        ),
        notifications: addNotification(prev, {
          title: 'Tutoring session booked',
          body: `Reserved ${slot} with ${target?.tutorName ?? 'Tutor'}.`,
          category: 'academic',
          linkTo: '/academic',
        }),
      };
    });
  };

  const cancelTutoringSession = (sessionId: string) => {
    setState((prev) => ({
      ...prev,
      tutoringSessions: prev.tutoringSessions.map((t) =>
        t.id === sessionId
          ? { ...t, bookedByCurrentUser: false, bookedSlot: undefined }
          : t
      ),
    }));
  };

  const createTutorListing: StoreContextValue['createTutorListing'] = (input) => {
    const newSession: TutoringSession = {
      id: `tut-${Date.now()}`,
      tutorId: currentUser.id,
      tutorName: currentUser.name,
      tutorUniversity: currentUser.university,
      tutorMajor: currentUser.major,
      subject: input.subject,
      ratePerHour: input.ratePerHour,
      swapAccepted: input.swapAccepted,
      nextAvailable: input.nextAvailable,
      rating: currentUser.rating,
      bio: input.bio,
      bookedByCurrentUser: false,
    };
    setState((prev) => ({
      ...prev,
      tutoringSessions: [newSession, ...prev.tutoringSessions],
    }));
  };

  const createStudyGroup: StoreContextValue['createStudyGroup'] = (input) => {
    const group: StudyGroup = {
      id: `grp-${Date.now()}`,
      name: input.name,
      course: input.course,
      university: currentUser.university,
      schedule: input.schedule,
      mode: input.mode,
      maxMembers: input.maxMembers,
      memberIds: [currentUser.id],
      description: input.description,
      topics: input.topics,
    };
    setState((prev) => ({
      ...prev,
      studyGroups: [group, ...prev.studyGroups],
    }));
  };

  const toggleJoinStudyGroup = (groupId: string) => {
    setState((prev) => ({
      ...prev,
      studyGroups: prev.studyGroups.map((g) => {
        if (g.id !== groupId) return g;
        const isMember = g.memberIds.includes(currentUser.id);
        return {
          ...g,
          memberIds: isMember
            ? g.memberIds.filter((id) => id !== currentUser.id)
            : [...g.memberIds, currentUser.id],
        };
      }),
    }));
  };

  const createProject: StoreContextValue['createProject'] = (input) => {
    const proj: ProjectCollab = {
      id: `prj-${Date.now()}`,
      title: input.title,
      summary: input.summary,
      leadName: currentUser.name,
      university: currentUser.university,
      rolesNeeded: input.rolesNeeded,
      stack: input.stack,
      stage: input.stage,
      applicantIds: [],
      membersCount: 1,
    };
    setState((prev) => ({
      ...prev,
      projects: [proj, ...prev.projects],
    }));
  };

  const applyToProject = (projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const applied = p.applicantIds.includes(currentUser.id);
        return {
          ...p,
          applicantIds: applied
            ? p.applicantIds.filter((id) => id !== currentUser.id)
            : [...p.applicantIds, currentUser.id],
        };
      }),
    }));
  };

  const createCommunityPost: StoreContextValue['createCommunityPost'] = (input) => {
    const post: CommunityPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorUniversity: currentUser.university,
      category: input.category,
      title: input.title,
      content: input.content,
      createdAt: 'Just now',
      likes: 1,
      likedByMe: true,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      communityPosts: [post, ...prev.communityPosts],
    }));
  };

  const toggleLikePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p
      ),
    }));
  };

  const addPostComment = (postId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `cmt-${Date.now()}`,
                  authorName: currentUser.name,
                  text,
                  createdAt: 'Just now',
                },
              ],
            }
          : p
      ),
    }));
  };

  const toggleLikeShort = (shortId: string) => {
    setState((prev) => ({
      ...prev,
      shorts: prev.shorts.map((s) =>
        s.id === shortId
          ? {
              ...s,
              likedByMe: !s.likedByMe,
              likes: s.likedByMe ? s.likes - 1 : s.likes + 1,
            }
          : s
      ),
    }));
  };

  const toggleSaveShort = (shortId: string) => {
    setState((prev) => ({
      ...prev,
      shorts: prev.shorts.map((s) =>
        s.id === shortId ? { ...s, savedByMe: !s.savedByMe } : s
      ),
    }));
  };

  const createMarketplaceItem: StoreContextValue['createMarketplaceItem'] = (input) => {
    const item: MarketplaceItem = {
      id: `mkt-${Date.now()}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      university: currentUser.university,
      title: input.title,
      category: input.category,
      condition: input.condition,
      price: input.price,
      openToSkillSwap: input.openToSkillSwap,
      description: input.description,
      status: 'available',
    };
    setState((prev) => ({
      ...prev,
      marketplaceItems: [item, ...prev.marketplaceItems],
    }));
  };

  const reserveMarketplaceItem = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      marketplaceItems: prev.marketplaceItems.map((m) =>
        m.id === itemId
          ? { ...m, status: m.status === 'available' ? 'reserved' : 'available' }
          : m
      ),
    }));
  };

  const sendMessage = (threadId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              updatedAt: nowTimeLabel(),
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderId: currentUser.id,
                  text,
                  timestamp: `Today, ${nowTimeLabel()}`,
                },
              ],
            }
          : t
      ),
    }));
  };

  const startConversation = (
    participantId: string,
    contextTag: string,
    initialText?: string
  ): string => {
    const existing = state.threads.find((t) => t.participantId === participantId);
    if (existing) {
      if (initialText) {
        sendMessage(existing.id, initialText);
      }
      return existing.id;
    }

    const peer = state.users.find((u) => u.id === participantId) ?? state.users[1];
    const newThread: MessageThread = {
      id: `thr-${Date.now()}`,
      participantId: peer.id,
      participantName: peer.name,
      participantUniversity: peer.university,
      contextTag,
      updatedAt: 'Just now',
      messages: initialText
        ? [
            {
              id: `msg-${Date.now()}`,
              senderId: currentUser.id,
              text: initialText,
              timestamp: `Today, ${nowTimeLabel()}`,
            },
          ]
        : [],
    };

    setState((prev) => ({
      ...prev,
      threads: [newThread, ...prev.threads],
    }));

    return newThread.id;
  };

  const markNotificationRead = (notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const updateProfile: StoreContextValue['updateProfile'] = (updates) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, ...updates } : u
      ),
    }));
  };

  const upgradePlan = (plan: StudentUser['plan']) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, plan } : u
      ),
      notifications: addNotification(prev, {
        title: 'Membership tier updated',
        body: `Your local profile preference is now set to ${
          plan === 'free' ? 'Student Free' : plan === 'pro' ? 'UniConnect Pro' : 'Campus Plus'
        }.`,
        category: 'system',
        linkTo: '/membership',
      }),
    }));
  };

  const switchDemoAccount = (userId: string) => {
    setState((prev) => ({
      ...prev,
      currentUserId: userId,
    }));
  };

  const toggleUserVerified = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, verifiedStudent: !u.verifiedStudent } : u
      ),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STORE_STATE);
  };

  const value: StoreContextValue = {
    state,
    currentUser,
    unreadNotificationsCount,
    pendingOffersCount,
    createSkillListing,
    toggleListingStatus,
    proposeOffer,
    acceptOffer,
    rejectOffer,
    counterOffer,
    cancelOffer,
    completeOffer,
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
    createStudyGroup,
    toggleJoinStudyGroup,
    createProject,
    applyToProject,
    createCommunityPost,
    toggleLikePost,
    addPostComment,
    toggleLikeShort,
    toggleSaveShort,
    createMarketplaceItem,
    reserveMarketplaceItem,
    sendMessage,
    startConversation,
    markNotificationRead,
    markAllNotificationsRead,
    updateProfile,
    upgradePlan,
    switchDemoAccount,
    toggleUserVerified,
    resetDemoData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
