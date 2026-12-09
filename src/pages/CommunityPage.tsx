import React, { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Heart,
  MessageCircle,
  Play,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CommunityPost, MarketplaceItem } from '../types/uniconnect';
import { CampusImage, PageHeader } from '../components/DealHelpers';

type CommunityTab = 'feed' | 'shorts' | 'marketplace';

export const CommunityPage: React.FC = () => {
  const {
    state,
    createCommunityPost,
    toggleLikePost,
    addPostComment,
    toggleLikeShort,
    toggleSaveShort,
    createMarketplaceItem,
    reserveMarketplaceItem,
  } = useStore();

  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const resolveTab = (): CommunityTab => {
    const t = searchParams.get('tab');
    if (t === 'shorts' || t === 'marketplace' || t === 'feed') return t;
    if (location.pathname.includes('shorts')) return 'shorts';
    if (location.pathname.includes('marketplace')) return 'marketplace';
    return 'feed';
  };

  const [tab, setTab] = useState<CommunityTab>(resolveTab);

  useEffect(() => {
    setTab(resolveTab());
  }, [location.pathname, searchParams]);

  const switchTab = (next: CommunityTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  // Feed state
  const [showPostModal, setShowPostModal] = useState(false);
  const [postCat, setPostCat] = useState<CommunityPost['category']>('Campus Story');
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  // Shorts state
  const [activeShortId, setActiveShortId] = useState<string | null>(
    state.shorts[0]?.id ?? null
  );

  // Marketplace state
  const [mktCategory, setMktCategory] = useState<'All' | MarketplaceItem['category']>('All');
  const [showItemModal, setShowItemModal] = useState(false);
  const [itemTitle, setItemTitle] = useState('');
  const [itemCategory, setItemCategory] = useState<MarketplaceItem['category']>('Textbooks');
  const [itemCondition, setItemCondition] = useState<MarketplaceItem['condition']>('Like New');
  const [itemPrice, setItemPrice] = useState(25);
  const [itemSwap, setItemSwap] = useState(true);
  const [itemDesc, setItemDesc] = useState('');

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCommunityPost({
      category: postCat,
      title: postTitle.trim(),
      content: postContent.trim(),
    });
    setPostTitle('');
    setPostContent('');
    setShowPostModal(false);
  };

  const handleAddComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const text = (commentDrafts[postId] ?? '').trim();
    if (!text) return;
    addPostComment(postId, text);
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMarketplaceItem({
      title: itemTitle.trim(),
      category: itemCategory,
      condition: itemCondition,
      price: Number(itemPrice) || 0,
      openToSkillSwap: itemSwap,
      description: itemDesc.trim(),
    });
    setItemTitle('');
    setItemDesc('');
    setShowItemModal(false);
  };

  const filteredItems = state.marketplaceItems.filter(
    (m) => mktCategory === 'All' || m.category === mktCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Student Community"
        subtitle="Read peer stories, watch 60-second educational shorts, and buy or trade textbooks and gear on campus."
        action={
          tab === 'feed' ? (
            <button
              type="button"
              onClick={() => setShowPostModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
            >
              <Plus className="w-4 h-4" />
              <span>Share a Post</span>
            </button>
          ) : tab === 'marketplace' ? (
            <button
              type="button"
              onClick={() => setShowItemModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px]"
            >
              <Plus className="w-4 h-4" />
              <span>List an Item</span>
            </button>
          ) : undefined
        }
      />

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            ['feed', 'Community Feed'],
            ['shorts', 'Educational Shorts'],
            ['marketplace', 'Student Buy & Sell'],
          ] as [CommunityTab, string][]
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

      {/* TAB 1: Community Feed */}
      {tab === 'feed' && (
        <div className="max-w-3xl space-y-5">
          {state.communityPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-indigo-700">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-800">{post.authorName}</span>
                <span aria-hidden="true">·</span>
                <span>{post.authorUniversity}</span>
                <span aria-hidden="true">·</span>
                <span>{post.createdAt}</span>
              </div>

              <h2 className="font-display text-lg font-bold text-slate-900">
                {post.title}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{post.content}</p>

              <div className="flex items-center gap-4 pt-2 border-t border-slate-100 text-xs">
                <button
                  type="button"
                  onClick={() => toggleLikePost(post.id)}
                  className={`inline-flex items-center gap-1.5 font-medium min-h-[36px] tabular-nums ${
                    post.likedByMe ? 'text-rose-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${post.likedByMe ? 'fill-rose-600' : ''}`}
                  />
                  <span>{post.likes} Likes</span>
                </button>
                <span className="inline-flex items-center gap-1.5 text-slate-500 tabular-nums">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments.length} Comments</span>
                </span>
              </div>

              {post.comments.length > 0 && (
                <div className="space-y-2 bg-[#F8FAFC] rounded-lg p-3.5 border border-slate-100">
                  {post.comments.map((c) => (
                    <div key={c.id} className="text-xs text-slate-700">
                      <strong className="text-slate-900">{c.authorName}:</strong> {c.text}{' '}
                      <span className="text-slate-400 ml-1">{c.createdAt}</span>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => handleAddComment(e, post.id)}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={commentDrafts[post.id] ?? ''}
                  onChange={(e) =>
                    setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                  }
                  placeholder="Write a helpful comment..."
                  className="flex-1 px-3.5 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white min-h-[40px]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[40px]"
                >
                  Reply
                </button>
              </form>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: Educational Shorts */}
      {tab === 'shorts' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {state.shorts.map((short) => {
            const expanded = activeShortId === short.id;
            return (
              <div
                key={short.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="bg-slate-900 text-white p-6 aspect-[4/3] flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>{short.subject}</span>
                      <span className="tabular-nums">{short.durationSec}s lesson</span>
                    </div>

                    <div>
                      <h2 className="font-display text-lg font-bold leading-snug">
                        {short.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-slate-300">
                        {short.creatorName} · {short.university}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveShortId(expanded ? null : short.id)
                      }
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg w-fit min-h-[38px]"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{expanded ? 'Hide Takeaways' : 'Open Lesson Notes'}</span>
                    </button>
                  </div>

                  <div className="p-5 space-y-3">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {short.summary}
                    </p>

                    {expanded && (
                      <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-3.5 space-y-1.5">
                        <p className="text-xs font-semibold text-slate-800">
                          Key Takeaways
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                          {short.keyTakeaways.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleLikeShort(short.id)}
                    className={`inline-flex items-center gap-1.5 font-medium tabular-nums min-h-[36px] ${
                      short.likedByMe ? 'text-rose-600' : 'text-slate-600'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${short.likedByMe ? 'fill-rose-600' : ''}`}
                    />
                    <span>{short.likes}</span>
                  </button>

                  <span className="tabular-nums text-slate-400">
                    {short.views.toLocaleString()} views
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleSaveShort(short.id)}
                    className={`inline-flex items-center gap-1 font-medium min-h-[36px] ${
                      short.savedByMe ? 'text-indigo-700' : 'text-slate-600'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>{short.savedByMe ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: Student Buy & Sell Marketplace */}
      {tab === 'marketplace' && (
        <div className="space-y-5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['All', 'Textbooks', 'Electronics', 'Lab Gear', 'Notes & Kits'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMktCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap min-h-[36px] ${
                    mktCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <CampusImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={item.category}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-indigo-700">
                        {item.category} · {item.condition}
                      </span>
                      <span className="font-display text-base font-bold text-slate-900 tabular-nums">
                        ${item.price}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      {item.sellerName} · {item.university}
                      {item.openToSkillSwap ? ' · Open to Skill Swap' : ''}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => reserveMarketplaceItem(item.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg min-h-[44px] ${
                      item.status === 'reserved'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-indigo-700 text-white hover:bg-indigo-800'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {item.status === 'reserved'
                        ? 'Reserved (Click to Release)'
                        : 'Reserve Item'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Share Community Post Modal */}
      {showPostModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Share with the Student Community
              </h2>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePostSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={postCat}
                  onChange={(e) =>
                    setPostCat(e.target.value as CommunityPost['category'])
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                >
                  <option value="Campus Story">Campus Story</option>
                  <option value="Study Tip">Study Tip</option>
                  <option value="Showcase">Showcase</option>
                  <option value="Opportunity">Opportunity</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Content
                </label>
                <textarea
                  rows={4}
                  required
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px]"
                >
                  Publish Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List Marketplace Item Modal */}
      {showItemModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                List a Campus Item
              </h2>
              <button
                type="button"
                onClick={() => setShowItemModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleItemSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  required
                  value={itemTitle}
                  onChange={(e) => setItemTitle(e.target.value)}
                  placeholder="e.g., TI-84 Plus CE Graphing Calculator"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={itemCategory}
                    onChange={(e) =>
                      setItemCategory(e.target.value as MarketplaceItem['category'])
                    }
                    className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  >
                    <option value="Textbooks">Textbooks</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Lab Gear">Lab Gear</option>
                    <option value="Notes & Kits">Notes & Kits</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Condition
                  </label>
                  <select
                    value={itemCondition}
                    onChange={(e) =>
                      setItemCondition(e.target.value as MarketplaceItem['condition'])
                    }
                    className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg min-h-[42px]"
                  >
                    <option value="Like New">Like New</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={itemPrice}
                    onChange={(e) => setItemPrice(Number(e.target.value))}
                    className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg tabular-nums min-h-[42px]"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={itemSwap}
                  onChange={(e) => setItemSwap(e.target.checked)}
                />
                <span>Open to trading for a skill instead of cash</span>
              </label>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Description & Pickup Location
                </label>
                <textarea
                  rows={3}
                  required
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowItemModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[42px]"
                >
                  Post Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
