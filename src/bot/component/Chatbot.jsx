// src/components/Chatbot.jsx
import React, { useEffect, useRef, useState } from "react";
import { findIntent } from "../bot/match";
import { FALLBACK } from "../bot/rules";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! 👋 Ask me about cutoffs, colleges, scholarships, or careers." }
  ]);
  const [input, setInput] = useState("");

  // simple multi-turn context
  const [context, setContext] = useState({ intent: null, slots: {} });

  const endRef = useRef(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  function push(from, text) {
    setMessages((m) => [...m, { from, text }]);
  }

  function resetContext() {
    setContext({ intent: null, slots: {} });
  }

  function handleCutoffFlow(userText) {
    // fill slots: stream, state
    const lower = userText.toLowerCase();

    // stream detection (very basic)
    if (!context.slots.stream) {
      const stream =
        /science|pcm|pcb/.test(lower) ? "Science" :
        /commerce/.test(lower) ? "Commerce" :
        /arts|humanities/.test(lower) ? "Arts" : null;

      if (stream) {
        const next = { ...context, slots: { ...context.slots, stream } };
        setContext(next);
        push("bot", `Got it — stream: ${stream}. Which state?`);
        return;
      } else {
        push("bot", "Which stream are you in? (Science / Commerce / Arts)");
        return;
      }
    }

    if (!context.slots.state) {
      // crude state grab: first capitalized word or any word after 'state'
      const stateMatch = lower.match(/(jammu|kashmir|jk|j&k|bihar|maharashtra|delhi|karnataka|tamil|uttar|west bengal|gujarat)/);
      if (stateMatch) {
        const state = stateMatch[0];
        const next = { ...context, slots: { ...context.slots, state } };
        setContext(next);
        // final reply (template)
        push(
          "bot",
          `Typical ${context.slots.stream || "target"} cutoffs in ${state.toUpperCase()} vary by category & college. ` +
          `Check last year’s merit lists on the state counselling portal. Want me to list top government colleges for ${context.slots.stream}?`
        );
        resetContext();
        return;
      } else {
        push("bot", "Which state are you targeting?");
        return;
      }
    }
  }

  function reply(userText) {
    const intent = findIntent(userText);

    // Handle multi-turn if we're already in a flow
    if (context.intent === "cutoff") {
      handleCutoffFlow(userText);
      return;
    }

    if (!intent) {
      push("bot", FALLBACK);
      return;
    }

    // start flows or direct reply
    if (intent.id === "cutoff") {
      setContext({ intent: "cutoff", slots: {} });
      push("bot", "Sure! Tell me your stream (Science / Commerce / Arts).");
      return;
    }

    // static replies
    push("bot", intent.reply);
  }

  function onSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    push("user", text);
    setInput("");
    setTimeout(() => reply(text), 300); // tiny delay for “typing” feel
  }

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition flex items-center justify-center text-xl"
        aria-label="Open chat"
      >
        💬
      </button>

      {/* Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-blue-600 text-white font-semibold">
            Career Helper Bot
          </div>

          <div className="p-3 h-80 overflow-y-auto space-y-2 bg-gray-50">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "user"
                    ? "ml-auto max-w-[75%] rounded-lg px-3 py-2 bg-blue-500 text-white"
                    : "mr-auto max-w-[85%] rounded-lg px-3 py-2 bg-white border"
                }
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form onSubmit={onSend} className="p-3 border-t bg-white flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Send
            </button>
          </form>

          {/* Quick replies */}
          <div className="px-3 pb-3 bg-white flex flex-wrap gap-2">
            {["Cutoff", "Scholarship", "College", "Career"].map((q) => (
              <button
                key={q}
                onClick={() => {
                  const t = q.toLowerCase();
                  const demo =
                    t === "cutoff"
                      ? "cutoff for btech"
                      : t === "scholarship"
                      ? "scholarship for obc"
                      : t === "college"
                      ? "government college with hostel"
                      : "career after 12th";
                  setMessages((m) => [...m, { from: "user", text: demo }]);
                  setTimeout(() => reply(demo), 200);
                }}
                className="text-xs border px-2 py-1 rounded-full hover:bg-gray-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
