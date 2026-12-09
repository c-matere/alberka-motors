import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Send, Users, X, Sparkles, MessageCircle, Car } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; text: string };

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onTalkToHuman: () => void;
  selectedVehicle?: any;
}

const QUICK_PROMPTS = [
  'What SUVs do you currently have in Mombasa?',
  'Can you send the Japanese auction sheet for a car?',
  'How does a Custom Japan Auction Order work?',
  'Can I book a viewing at your Mombasa showroom?',
];

function vehicleLabel(vehicle: any): string {
  if (!vehicle) return '';
  return [vehicle.year, vehicle.name || vehicle.model].filter(Boolean).join(' ');
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  isOpen,
  onClose,
  onTalkToHuman,
  selectedVehicle,
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  const send = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;
    setError(null);
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', text }].map((m) => ({
            role: m.role,
            content: m.text,
          })),
          vehicleContext: selectedVehicle || null,
        }),
      });
      if (!res.ok) throw new Error(`Chat API returned ${res.status}`);
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply || 'Sorry, I could not answer that.' },
      ]);
    } catch (err) {
      console.error(err);
      setError("Sorry, I'm having trouble connecting. Please try again or talk to a human below.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const activeVehicle = vehicleLabel(selectedVehicle);

  return createPortal(
    <div
      role="dialog"
      aria-label="Alberka AI Assistant"
      className="fixed inset-x-2.5 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] sm:inset-x-auto sm:right-6 sm:bottom-24 z-[9999] sm:w-[390px] h-[72dvh] sm:h-[540px] max-h-[calc(100vh-7.5rem)] bg-white rounded-[18px] sm:rounded-[20px] shadow-[0_24px_70px_rgba(0,0,0,0.28)] border border-[#e5e5e5] flex flex-col overflow-hidden text-[#222222]"
    >
      <div className="bg-white border-b border-[#ebebeb] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-9 h-9 rounded-full bg-[#DC2626] text-white flex items-center justify-center shrink-0 font-bold text-sm">
            A
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold leading-tight truncate">Alberka AI Concierge</h3>
            <p className="text-[11px] text-[#6a6a6a] truncate">
              Instant answers, or talk to our Mombasa team
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-[#f7f7f7] text-[#6a6a6a] flex items-center justify-center cursor-pointer"
          aria-label="Close AI chat"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#f7f7f7] px-4 py-4 space-y-3">
        <div className="flex items-start gap-2 max-w-[90%]">
          <div className="bg-white border border-[#ebebeb] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-relaxed">
            <p className="font-semibold text-[11px] text-[#DC2626] mb-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Alberka Enterprises
            </p>
            Karibu! Ask me about our Mombasa stock, Japanese auction sheets, financing,
            or viewing times. For a human reply, tap <strong>Talk to a human</strong> below.
          </div>
        </div>

        {activeVehicle && (
          <div className="flex items-center gap-2 text-[11px] text-[#444] bg-white border border-[#ebebeb] rounded-lg px-3 py-2">
            <Car className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
            <span className="truncate font-medium">Asking about: {activeVehicle}</span>
          </div>
        )}

        {messages.length === 0 && (
          <div className="pt-1 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => send(prompt)}
                className="text-left text-[11px] font-medium px-3 py-1.5 rounded-full bg-white hover:bg-[#222222] hover:text-white border border-[#dddddd] text-[#222222] transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap break-words ${
                m.role === 'user'
                  ? 'bg-[#222222] text-white rounded-br-sm'
                  : 'bg-white border border-[#ebebeb] text-[#222222] rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-[11px] text-[#6a6a6a] bg-white border border-[#ebebeb] rounded-xl px-3 py-2 inline-flex gap-1">
            <span>Thinking</span>
            <span className="animate-pulse">...</span>
          </div>
        )}
        {error && (
          <p className="text-[11px] text-[#DC2626] bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {error}
          </p>
        )}
        <div ref={endRef} />
      </div>

      <div className="bg-white border-t border-[#ebebeb] px-3 py-2.5 shrink-0 space-y-1.5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about stock, pricing, imports..."
            className="flex-1 bg-[#f7f7f7] border border-[#e5e5e5] focus:border-[#222222] rounded-full px-4 py-2.5 text-xs text-[#222222] placeholder:text-[#888] outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-40 text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={onTalkToHuman}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#222222] hover:text-[#DC2626] cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" />
            Talk to a human
          </button>
          <span className="inline-flex items-center gap-1 text-[10px] text-[#717171]">
            <MessageCircle className="w-3 h-3" /> Replies are instant
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AiAssistant;
