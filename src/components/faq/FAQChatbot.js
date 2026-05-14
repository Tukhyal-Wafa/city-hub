import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import './FAQChatbot.css';

const QUICK_PROMPTS = [
  'Book a hotel',
  'Historical places?',
  'Emergency contacts',
  'How do I cancel a booking?',
  'Become a provider',
];

/** Rule-based replies — lightweight “FAQ bot” without external APIs */
const FAQ_RULES = [
  {
    patterns: [/book/, /hotel/, /stay/, /room/],
    reply:
      'Use **Stay & Travel** in the sidebar to browse hotels with filters. Open a listing to see amenities and simulated booking flows in CityHub demos.',
  },
  {
    patterns: [/cancel/, /booking/],
    reply:
      'Go to **Bookings** → open your booking → use cancel where available (demo uses local demo data). Payments here are illustrative only.',
  },
  {
    patterns: [/histor/, /places/, /visit/, /discover/, /lahore/, /mosque/, /fort/],
    reply:
      'Open **Discover Lahore** in the sidebar for maps, curated visiting & historical spots, and the **Lucky Spin** day-trip picker.',
  },
  {
    patterns: [/map/, /where is/, /location/],
    reply:
      'On **Discover Lahore → Map**, you get a Lahore-area OpenStreetMap view plus pinned spots with **Open map** links.',
  },
  {
    patterns: [/spin/, /lucky/, /random/, /what to visit/],
    reply:
      'Try **Discover Lahore → Lucky Spin** — it picks a Lahore outing from curated spots.',
  },
  {
    patterns: [/emergency/, /1122/, /rescue/, /police/, /fire/],
    reply:
      'Visit **Emergency** for demo helplines. For real crises use **1122 Rescue** and national emergency channels.',
  },
  {
    patterns: [/provider/, /business/, /list/],
    reply:
      'Use **Become a Provider** on the top bar or register choose provider where allowed (demo flows).',
  },
  {
    patterns: [/login/, /password/, /account/],
    reply:
      'Demo users: **user@cityhub.pk** / **user123** or **provider@cityhub.pk** / **provider123**. Change later for production.',
  },
  {
    patterns: [/job/, /work/, /hire/],
    reply:
      'Browse **Jobs** for mock listings tied to Lahore-centric demo data.',
  },
  {
    patterns: [/food/, /eat/, /restaurant/],
    reply:
      'Check **Food** for restaurant cards; **Explore** merges multiple categories.',
  },
];

function matchReply(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return null;
  for (const rule of FAQ_RULES) {
    if (rule.patterns.some((re) => re.test(q))) {
      return rule.reply.replace(/\*\*(.+?)\*\*/g, '$1');
    }
  }
  return (
    'I match simple keywords only. Try: bookings, Discover Lahore, map, spinner, emergency, jobs, food, login, provider — or tap a shortcut below.'
  );
}

export default function FAQChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi — I am CityHub’s quick FAQ bot. Ask about stays, Lahore sights, spinner, emergencies, jobs, or account demos.' },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendText = (text) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMessages((m) => [...m, { role: 'user', text: t }]);
    const answer = matchReply(t);
    setMessages((m) => [...m, { role: 'bot', text: answer }]);
    setInput('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    sendText();
  };

  return (
    <>
      <button
        type="button"
        className="faq-bot-launcher"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="faq-chat-panel"
        title="CityHub FAQ"
      >
        {open ? <X size={22} aria-hidden /> : <MessageCircle size={22} aria-hidden />}
      </button>

      {open && (
        <div className="faq-chat-panel-wrap" aria-live="polite">
          <div id="faq-chat-panel" className="faq-chat-panel" role="dialog" aria-labelledby="faq-chat-title">
            <div className="faq-chat-head">
              <Sparkles size={18} aria-hidden />
              <span id="faq-chat-title">Quick FAQ</span>
              <button type="button" className="faq-chat-close" onClick={() => setOpen(false)} aria-label="Close FAQ">
                <X size={18} />
              </button>
            </div>
            <div className="faq-chat-quick">
              {QUICK_PROMPTS.map((p) => (
                <button key={p} type="button" className="faq-chip" onClick={() => sendText(p)}>
                  {p}
                </button>
              ))}
            </div>
            <div className="faq-chat-messages">
              {messages.map((msg, i) => (
                <div key={`${msg.role}-${i}`} className={`faq-msg faq-msg-${msg.role}`}>
                  {msg.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <form className="faq-chat-form" onSubmit={onSubmit}>
              <label htmlFor="faq-input" className="faq-sr-only">Your question</label>
              <input
                id="faq-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a question..."
                autoComplete="off"
              />
              <button type="submit" className="faq-send" aria-label="Send">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
