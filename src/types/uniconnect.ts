export type DealType = 'skill-swap' | 'paid' | 'custom' | 'money-plus-skill';

export type SkillCategory =
  | 'Programming'
  | 'Design'
  | 'Mathematics'
  | 'Languages'
  | 'Writing'
  | 'Data & AI'
  | 'Engineering'
  | 'Music & Media';

export type OfferStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'countered'
  | 'cancelled'
  | 'completed';

export interface StudentUser {
  id: string;
  name: string;
  email: string;
  university: string;
  major: string;
  year: string;
  bio: string;
  avatarUrl?: string;
  skillsOffered: string[];
  skillsWanted: string[];
  rating: number;
  completedExchanges: number;
  role: 'student' | 'admin';
  plan: 'free' | 'pro' | 'campus-plus';
  verifiedStudent: boolean;
}

export interface SkillListing {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerUniversity: string;
  ownerMajor: string;
  ownerAvatar?: string;
  title: string;
  skillOffered: string;
  skillWanted?: string;
  category: SkillCategory;
  dealType: DealType;
  priceAmount: number | null;
  currency: string;
  customTerms: string;
  description: string;
  format: 'In-Person' | 'Online' | 'Hybrid';
  duration: string;
  availability: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  createdAt: string;
  status: 'active' | 'paused' | 'archived';
}

export interface OfferHistoryEntry {
  actor: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface SkillOffer {
  id: string;
  listingId: string;
  listingTitle: string;
  senderId: string;
  senderName: string;
  senderUniversity: string;
  recipientId: string;
  recipientName: string;
  dealType: DealType;
  offeredSkill: string;
  cashAmount: number;
  note: string;
  counterTerms?: {
    cashAmount?: number;
    offeredSkill?: string;
    note?: string;
  };
  status: OfferStatus;
  createdAt: string;
  updatedAt: string;
  history: OfferHistoryEntry[];
}

export interface AcademicAnswer {
  id: string;
  authorId: string;
  authorName: string;
  authorUniversity: string;
  body: string;
  createdAt: string;
  isAccepted: boolean;
  upvotes: number;
}

export interface AcademicQuestion {
  id: string;
  authorId: string;
  authorName: string;
  authorUniversity: string;
  courseCode: string;
  subject: string;
  title: string;
  body: string;
  solved: boolean;
  createdAt: string;
  upvotes: number;
  answers: AcademicAnswer[];
}

export interface PracticeProblem {
  id: string;
  subject: string;
  topic: string;
  difficulty: 'Foundational' | 'Intermediate' | 'Exam Prep';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  solvedByCurrentUser: boolean;
}

export interface StudyResource {
  id: string;
  title: string;
  subject: string;
  courseCode: string;
  type: 'Lecture Notes' | 'Cheat Sheet' | 'Lab Guide' | 'Past Paper';
  authorName: string;
  university: string;
  downloads: number;
  pages: number;
  summary: string;
  previewContent: string;
  bookmarked: boolean;
}

export interface TutoringSession {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorUniversity: string;
  tutorMajor: string;
  subject: string;
  ratePerHour: number;
  swapAccepted: boolean;
  nextAvailable: string;
  rating: number;
  bio: string;
  bookedByCurrentUser: boolean;
  bookedSlot?: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  course: string;
  university: string;
  schedule: string;
  mode: 'Online' | 'Library' | 'Hybrid';
  maxMembers: number;
  memberIds: string[];
  description: string;
  topics: string[];
}

export interface ProjectCollab {
  id: string;
  title: string;
  summary: string;
  leadName: string;
  university: string;
  rolesNeeded: string[];
  stack: string[];
  stage: 'Idea' | 'Prototype' | 'Beta';
  applicantIds: string[];
  membersCount: number;
}

export interface CommunityComment {
  id: string;
  authorName: string;
  text: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorUniversity: string;
  category: 'Campus Story' | 'Study Tip' | 'Showcase' | 'Opportunity';
  title: string;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  comments: CommunityComment[];
}

export interface EducationalShort {
  id: string;
  title: string;
  creatorName: string;
  university: string;
  subject: string;
  durationSec: number;
  summary: string;
  keyTakeaways: string[];
  views: number;
  likes: number;
  likedByMe: boolean;
  savedByMe: boolean;
}

export interface MarketplaceItem {
  id: string;
  sellerId: string;
  sellerName: string;
  university: string;
  title: string;
  category: 'Textbooks' | 'Electronics' | 'Lab Gear' | 'Notes & Kits';
  condition: 'Like New' | 'Good' | 'Fair';
  price: number;
  openToSkillSwap: boolean;
  description: string;
  imageUrl?: string;
  status: 'available' | 'reserved' | 'sold';
}

export interface DirectMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface MessageThread {
  id: string;
  participantId: string;
  participantName: string;
  participantUniversity: string;
  contextTag: string;
  updatedAt: string;
  messages: DirectMessage[];
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  category: 'offer' | 'academic' | 'community' | 'system';
  read: boolean;
  timestamp: string;
  linkTo: string;
}

export interface UniConnectStoreState {
  currentUserId: string;
  users: StudentUser[];
  listings: SkillListing[];
  offers: SkillOffer[];
  questions: AcademicQuestion[];
  practiceProblems: PracticeProblem[];
  resources: StudyResource[];
  tutoringSessions: TutoringSession[];
  studyGroups: StudyGroup[];
  projects: ProjectCollab[];
  communityPosts: CommunityPost[];
  shorts: EducationalShort[];
  marketplaceItems: MarketplaceItem[];
  threads: MessageThread[];
  notifications: NotificationItem[];
}
