import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react';
import logoIcon from '../../assets/images/logo-icon.png';
import { useLanguage } from '../../context/LanguageContext';
import { matchIntent, fallback, welcome, suggestions, placeholders } from '../../data/chatKnowledge';
import italicize from '../ui/italicize';

const MAX_LEN = 300;

function ActionButton({ action, lang }) {
  const label = action.label[lang] || action.label.id;
  const cls =
    'ui-btn ui-btn--secondary ui-btn--sm !h-8 !px-3 !text-xs !gap-1.5';
  if (action.to) {
    return (
      <Link to={typeof action.to === 'string' ? action.to : action.to[lang]} className={cls}>
        {italicize(label, lang)}
        <ArrowUpRight className="w-3 h-3" />
      </Link>
    );
  }
  const external = action.href.startsWith('http');
  return (
    <a href={action.href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {italicize(label, lang)}
      <ArrowUpRight className="w-3 h-3" />
    </a>
  );
}

export default function HeroChat() {
  const { lang } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const timerRef = useRef(null);

  // Scroll the chat panel (not the page) to the newest message.
  useEffect(() => {
    const el = listRef.current;
    if (el && messages.length) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const send = (raw) => {
    const text = raw.trim().slice(0, MAX_LEN);
    if (!text || typing) return;

    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);

    const intent = matchIntent(text);
    const reply = intent
      ? { role: 'bot', answer: intent.answer, actions: intent.actions || [] }
      : { role: 'bot', answer: fallback.answer, actions: fallback.actions };

    // Small delay so it feels like a conversation.
    timerRef.current = setTimeout(() => {
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 550 + Math.random() * 350);
  };

  const reset = () => {
    clearTimeout(timerRef.current);
    setTyping(false);
    setMessages([]);
    setInput('');
  };

  // Rotate example questions in the placeholder while the input is empty.
  const [phIndex, setPhIndex] = useState(0);
  const examples = placeholders[lang] || placeholders.id;
  useEffect(() => {
    if (input) return undefined;
    const id = setInterval(() => setPhIndex((i) => (i + 1) % examples.length), 3200);
    return () => clearInterval(id);
  }, [input, examples.length]);

  const isEmpty = messages.length === 0;
  const placeholder = examples[phIndex % examples.length];

  return (
    <div className="w-full rounded-[14px] bg-white border border-zinc-200/80 shadow-[0_24px_60px_-24px_rgba(15,15,17,0.18)] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
        <div className="flex items-center gap-2.5">
          <span className="relative flex w-8 h-8 shrink-0">
            <img src={logoIcon} alt="Sumara Labs" className="w-8 h-8 rounded-[6px]" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-[#0f0f11]">{lang === 'en' ? 'Ask Sumara' : 'Tanya Sumara'}</p>
            <p className="text-[11px] text-zinc-500">{lang === 'en' ? 'Instant answers about our site' : 'Jawaban instan seputar layanan kami'}</p>
          </div>
        </div>
        {!isEmpty && (
          <button
            type="button"
            onClick={reset}
            className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-[#0f0f11] hover:bg-zinc-100 transition-colors"
            aria-label={lang === 'en' ? 'New chat' : 'Chat baru'}
            title={lang === 'en' ? 'New chat' : 'Chat baru'}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div
        ref={listRef}
        data-lenis-prevent="true"
        className="h-[240px] sm:h-[260px] overflow-y-auto overscroll-contain px-5 py-4 space-y-3"
        aria-live="polite"
      >
        {/* Welcome */}
        <div className="max-w-[88%] rounded-[10px] rounded-tl-md bg-zinc-100 px-4 py-3 text-sm text-[#0f0f11] leading-relaxed">
          {italicize(welcome[lang] || welcome.id, lang)}
        </div>

        {isEmpty && (
          <div className="flex flex-wrap gap-2 pt-1">
            {(suggestions[lang] || suggestions.id).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-[6px] border border-zinc-200 bg-white px-3.5 py-2 text-xs sm:text-[13px] text-zinc-700 hover:border-zinc-400 hover:text-[#0f0f11] transition-colors text-left"
              >
                {italicize(s, lang)}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((m, i) =>
            m.role === 'user' ? (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] rounded-[10px] rounded-tr-md bg-[#0f0f11] px-4 py-2.5 text-sm text-white leading-relaxed break-words">
                  {m.text}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2.5"
              >
                <div className="max-w-[92%] rounded-[10px] rounded-tl-md bg-zinc-100 px-4 py-3 text-sm text-[#0f0f11] leading-relaxed whitespace-pre-line">
                  {italicize(m.answer[lang] || m.answer.id, lang)}
                </div>
                {m.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                      <ActionButton key={a.label.en} action={a} lang={lang} />
                    ))}
                  </div>
                )}
              </motion.div>
            )
          )}
        </AnimatePresence>

        {typing && (
          <div className="inline-flex items-center gap-1 rounded-[10px] rounded-tl-md bg-zinc-100 px-4 py-3.5" aria-label="typing">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="w-1.5 h-1.5 rounded-full bg-zinc-400"
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="p-3 sm:p-4 border-t border-zinc-100"
      >
        <div className="flex items-center gap-2 rounded-[8px] border border-zinc-200 bg-zinc-50 pl-4 pr-1.5 py-1.5 focus-within:border-zinc-400 focus-within:bg-white transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={MAX_LEN}
            placeholder={placeholder}
            aria-label={lang === 'en' ? 'Ask a question' : 'Tulis pertanyaan'}
            className="flex-1 min-w-0 bg-transparent text-sm text-[#0f0f11] placeholder:text-zinc-400 outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label={lang === 'en' ? 'Send' : 'Kirim'}
            className="bg-[#1649FF] hover:bg-[#0b35d6] text-white w-9 h-9 shrink-0 rounded-[6px] flex items-center justify-center transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed enabled:hover:-translate-y-0.5"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
