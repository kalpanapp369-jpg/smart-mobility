import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import Button from '@/components/Button';
import { CardSkeleton } from '@/components/Skeleton';
import ErrorBanner from '@/components/ErrorBanner';
import EmptyState from '@/components/EmptyState';
import MarkdownLite from '@/utils/markdownLite';
import { getChatHistory, sendChatMessage } from '@/api/ai';
import { getErrorMessage } from '@/utils/cn';

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [draft, setDraft] = useState('');
  const scrollerRef = useRef(null);

  async function loadHistory() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getChatHistory();
      setMessages(data.data.messages || []);
    } catch (err) {
      const message = getErrorMessage(err, 'Could not load chat history');
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const { data } = await getChatHistory();
        if (!cancelled) setMessages(data.data.messages || []);
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load chat history'));
          toast.error(getErrorMessage(err, 'Could not load chat history'));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const node = scrollerRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, sending, open]);

  async function handleSend(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;

    setDraft('');
    setSending(true);
    setMessages((current) => [...current, { role: 'user', content: text, _id: `local-${Date.now()}` }]);

    try {
      const { data } = await sendChatMessage(text);
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: data.data.reply, _id: `local-ai-${Date.now()}` },
      ]);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Assistant is unavailable'));
      setMessages((current) => current.slice(0, -1));
      setDraft(text);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {/* Launcher Button */}
      <button
        type="button"
        className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#0071e3] text-white shadow-apple transition-all duration-200 hover:scale-105 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
      </button>

      {/* Floating Chat Sheet */}
      {open && (
        <section
          className="fixed bottom-22 left-3 right-3 z-40 flex h-[min(32rem,72svh)] w-auto flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-apple backdrop-blur-2xl animate-modal-in sm:left-auto sm:right-4 sm:w-[min(24rem,calc(100vw-2rem))]"
          aria-label="AI assistant"
        >
          {/* Header */}
          <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3 bg-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-[#0071e3]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">RouteWise Assistant</p>
                <p className="text-[11px] text-slate-500">Ask about routes, departure times, and delays</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          {/* Messages */}
          <div ref={scrollerRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 bg-slate-50/50">
            {loading && <CardSkeleton className="shadow-none" />}
            {error && !loading && (
              <ErrorBanner message={error} onRetry={loadHistory} />
            )}
            {!loading && !error && messages.length === 0 && (
              <EmptyState
                className="min-h-[12rem] border-0 bg-transparent py-6 shadow-none"
                title="How can I help you today?"
                description="Ask when to leave, which route has less traffic, or how long a trip might take."
              />
            )}
            {messages.map((item) => (
              <div
                key={item._id}
                className={
                  item.role === 'user'
                    ? 'ml-8 rounded-2xl bg-[#0071e3] px-3.5 py-2.5 text-sm text-white shadow-xs'
                    : 'mr-8 rounded-2xl bg-white border border-slate-200/70 px-3.5 py-2.5 text-sm text-slate-800 shadow-xs'
                }
              >
                {item.role === 'assistant' ? (
                  <MarkdownLite text={item.content} />
                ) : (
                  <p className="text-sm leading-relaxed">{item.content}</p>
                )}
              </div>
            ))}
            {sending && (
              <div className="mr-8 flex items-center gap-1.5 rounded-2xl bg-white border border-slate-200/70 px-3.5 py-2.5 shadow-xs" aria-live="polite">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:240ms]" />
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form className="flex gap-2 border-t border-slate-100 bg-white p-3" onSubmit={handleSend}>
            <label htmlFor="assistant-message" className="sr-only">
              Message
            </label>
            <input
              id="assistant-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about your route…"
              className="h-10 flex-1 rounded-xl border border-slate-200 px-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0071e3] focus:outline-none focus:ring-4 focus:ring-[#0071e3]/10"
            />
            <Button type="submit" size="sm" loading={sending} disabled={!draft.trim()} className="h-10 px-3.5">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </section>
      )}
    </>
  );
}
