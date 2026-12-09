import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/DealHelpers';

interface ChatItem {
  role: 'user' | 'assistant' | 'error';
  text: string;
}

const STARTER_PROMPTS = [
  'Explain Singular Value Decomposition (SVD) intuitively for a Linear Algebra exam.',
  'Draft a friendly Skill Swap message offering 2 hours of C++ coaching for Figma help.',
  'Give me a 4-day study plan for Data Structures & Algorithms midterms.',
];

export const AssistantPage: React.FC = () => {
  const { currentUser } = useStore();
  const [mode, setMode] = useState<'Concept Explainer' | 'Skill Swap Pitch' | 'Study Plan'>(
    'Concept Explainer'
  );
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ChatItem[]>([
    {
      role: 'assistant',
      text: `Hi ${currentUser.name.split(' ')[0]}, I’m your UniConnect Study Assistant. Ask me to break down a tough course topic, build a study schedule, or draft a clear Skill Swap proposal.`,
    },
  ]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setHistory((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: trimmed,
          mode,
          context: `${currentUser.university} · ${currentUser.major} (${currentUser.year})`,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setHistory((prev) => [
          ...prev,
          {
            role: 'error',
            text:
              data.error ||
              'Unable to reach the AI Study Assistant right now. Please try again.',
          },
        ]);
      } else {
        setHistory((prev) => [...prev, { role: 'assistant', text: data.reply! }]);
      }
    } catch {
      setHistory((prev) => [
        ...prev,
        {
          role: 'error',
          text: 'Network error communicating with the server. Check your connection and retry.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <PageHeader
        title="AI Study Assistant"
        subtitle="Get concise concept breakdowns, midterm study plans, and clear Skill Exchange proposal drafts."
      />

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {(['Concept Explainer', 'Skill Swap Pitch', 'Study Plan'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg min-h-[40px] ${
              mode === m
                ? 'bg-indigo-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-300'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Chat Box */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 sm:p-6 space-y-4 min-h-[340px] max-h-[480px] overflow-y-auto bg-[#F8FAFC]">
          {history.map((item, idx) => (
            <div
              key={idx}
              className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  item.role === 'user'
                    ? 'bg-indigo-700 text-white'
                    : item.role === 'error'
                    ? 'bg-amber-50 border border-amber-200 text-amber-900'
                    : 'bg-white border border-slate-200 text-slate-800'
                }`}
              >
                {item.role === 'assistant' && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Study Assistant</span>
                  </div>
                )}
                {item.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-500">
                Thinking through your request...
              </div>
            </div>
          )}
        </div>

        {/* Starter Suggestions */}
        <div className="px-4 sm:px-6 py-3 border-t border-slate-100 bg-white flex flex-wrap gap-2">
          {STARTER_PROMPTS.map((sp, i) => (
            <button
              key={i}
              type="button"
              onClick={() => sendPrompt(sp)}
              className="text-left text-xs text-slate-600 hover:text-indigo-700 bg-[#F8FAFC] hover:bg-indigo-50/60 border border-slate-200 rounded-lg px-3 py-1.5 transition-colors"
            >
              {sp}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="p-4 border-t border-slate-200 bg-white flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a course question or request a study guide..."
            className="flex-1 px-4 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white min-h-[44px]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 rounded-lg min-h-[44px] whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
};
