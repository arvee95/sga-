import { useEffect, useRef, useState } from 'react';
import { MessageSquareText, Send, X, Loader2 } from 'lucide-react';
import { courseConfig } from '../config/courseConfig';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const STARTER_QUESTIONS = [
  'Can a beginner join this 1 Month AutoCAD course?',
  'What drawings are covered in the 4-week syllabus?',
  'తెలుగులో ఈ కోర్సు వివరాలు చెప్పగలరా?',
];

export function CourseAdvisorChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Namaskaram! Welcome to ${courseConfig.brand.name}. Ask me anything about our 1 Month AutoCAD Training curriculum, eligibility, or how to book a demo class — in English or Telugu.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setError(data.error || 'Could not get a reply right now. Please try WhatsApp.');
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch {
      setError('Connection error. Please try again or contact +91 80745 99551 on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {/* Trigger Button (compact 48px circular FAB positioned cleanly above floating WhatsApp button) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AutoCAD Course Advisor Chat"
          title="Ask SGA Course Advisor (English / Telugu)"
          className="fixed bottom-[124px] md:bottom-[76px] right-3.5 md:right-4 z-40 w-12 h-12 rounded-full bg-[#064629] hover:bg-[#04321D] text-white border border-[#C9A34E]/75 shadow-lg flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E]"
        >
          <MessageSquareText className="w-5 h-5 text-[#C9A34E] shrink-0" aria-hidden="true" />
        </button>
      )}

      {/* Multi-turn Chat Drawer */}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="SGA AutoCAD Course Advisor Chat"
          className="fixed bottom-16 md:bottom-6 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[390px] max-h-[75vh] h-[520px] bg-white border border-[#D4CDBE] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#064629] text-white flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h3 className="font-display text-sm font-bold truncate">
                SGA AutoCAD Course Advisor
              </h3>
              <p className="text-[11px] text-[#C9A34E] truncate">
                Fast Answers · English &amp; Telugu
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Course Advisor chat"
              className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Message Thread */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F6EF]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#064629] text-white'
                      : 'bg-white text-[#111111] border border-[#E3DDD0]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E3DDD0] rounded-xl px-3.5 py-2.5 text-xs text-[#555555] flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#064629]" />
                  <span>Replying...</span>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-900 rounded-lg px-3 py-2 text-xs leading-relaxed"
              >
                {error}
              </div>
            )}

            {/* Starter Prompts when conversation is fresh */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-semibold text-[#666666]">Quick questions:</p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="text-left text-xs font-medium text-[#064629] bg-white hover:bg-[#EFEADD] border border-[#DDD6C7] rounded-lg px-3 py-2 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#E3DDD0] flex items-center gap-2 shrink-0"
          >
            <label htmlFor="advisor-chat-input" className="sr-only">
              Ask a question about the AutoCAD course
            </label>
            <input
              id="advisor-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about syllabus, timings, or demo..."
              maxLength={1500}
              className="flex-1 px-3 py-2 text-sm bg-[#F8F6EF] border border-[#D4CDBE] rounded-md text-[#111111] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#064629]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-md bg-[#064629] hover:bg-[#04321D] disabled:opacity-50 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#C9A34E]" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
