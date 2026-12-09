import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/DealHelpers';

export const MessagesPage: React.FC = () => {
  const { state, currentUser, sendMessage, startConversation } = useStore();
  const [searchParams] = useSearchParams();

  const [activeThreadId, setActiveThreadId] = useState<string>(
    searchParams.get('thread') || state.threads[0]?.id || ''
  );
  const [mobileShowChat, setMobileShowChat] = useState<boolean>(
    Boolean(searchParams.get('thread'))
  );
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const t = searchParams.get('thread');
    if (t) {
      setActiveThreadId(t);
      setMobileShowChat(true);
    }
  }, [searchParams]);

  const activeThread = state.threads.find((t) => t.id === activeThreadId) ?? state.threads[0];
  const otherPeers = state.users.filter((u) => u.id !== currentUser.id);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;
    sendMessage(activeThread.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="Student Messages"
        subtitle="Coordinate skill swap schedules, tutoring sessions, and project roles in one place."
      />

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
        {/* Thread List */}
        <aside
          className={`md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col ${
            mobileShowChat ? 'hidden md:flex' : 'flex'
          }`}
        >
          <div className="p-4 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500">
              Active Conversations ({state.threads.length})
            </p>
          </div>
          <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
            {state.threads.map((thr) => {
              const selected = thr.id === activeThread?.id;
              const lastMsg = thr.messages[thr.messages.length - 1];
              return (
                <button
                  key={thr.id}
                  type="button"
                  onClick={() => {
                    setActiveThreadId(thr.id);
                    setMobileShowChat(true);
                  }}
                  className={`w-full text-left p-4 transition-colors ${
                    selected ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {thr.participantName}
                    </p>
                    <span className="text-xs text-slate-400 shrink-0">
                      {thr.updatedAt}
                    </span>
                  </div>
                  <p className="text-xs text-indigo-700 font-medium mt-0.5 truncate">
                    {thr.contextTag}
                  </p>
                  {lastMsg && (
                    <p className="mt-1 text-xs text-slate-500 truncate">
                      {lastMsg.text}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-100 bg-[#F8FAFC]">
            <p className="text-xs font-medium text-slate-600 mb-2">
              Start chat with a peer:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {otherPeers.map((peer) => (
                <button
                  key={peer.id}
                  type="button"
                  onClick={() => {
                    const id = startConversation(peer.id, 'General Campus Chat');
                    setActiveThreadId(id);
                    setMobileShowChat(true);
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 hover:border-indigo-300 rounded-md text-slate-700"
                >
                  {peer.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Active Conversation */}
        <section
          className={`md:col-span-8 flex flex-col justify-between ${
            mobileShowChat ? 'flex' : 'hidden md:flex'
          }`}
        >
          {activeThread ? (
            <>
              <div className="p-4 border-b border-slate-200 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileShowChat(false)}
                  className="md:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 min-h-[40px] min-w-[40px] flex items-center justify-center"
                  aria-label="Back to conversation list"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {activeThread.participantName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {activeThread.participantUniversity} · {activeThread.contextTag}
                  </p>
                </div>
              </div>

              <div className="flex-1 p-4 sm:p-6 space-y-3 overflow-y-auto max-h-[420px] bg-[#F8FAFC]">
                {activeThread.messages.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-10">
                    No messages yet. Say hello to start coordinating!
                  </p>
                ) : (
                  activeThread.messages.map((msg) => {
                    const isMine = msg.senderId === currentUser.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isMine ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                            isMine
                              ? 'bg-indigo-700 text-white'
                              : 'bg-white border border-slate-200 text-slate-800'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="mt-1 text-[11px] text-slate-400">
                          {msg.timestamp}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              <form
                onSubmit={handleSend}
                className="p-4 border-t border-slate-200 bg-white flex items-center gap-2.5"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={`Message ${activeThread.participantName}...`}
                  aria-label="Message text"
                  className="flex-1 px-4 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white min-h-[44px]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg min-h-[44px] whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </>
          ) : (
            <div className="p-8 text-center text-sm text-slate-500">
              Select a conversation to begin messaging.
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
