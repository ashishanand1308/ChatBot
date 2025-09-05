// src/bot/rules.js
export const INTENTS = [
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "namaste"],
    reply: "Hi! 👋 I can help with cutoffs, scholarships, colleges, and career paths."
  },
  {
    id: "scholarship",
    keywords: ["scholarship", "fee waiver", "stipend", "financial aid"],
    reply: "Scholarships vary by category and state. Want national or J&K-specific options?"
  },
  {
    id: "cutoff",
    keywords: ["cutoff", "cut off", "minimum marks", "rank required"],
    reply: "Cutoffs depend on stream & state. Tell me your stream (Science/Commerce/Arts) and state to refine. "
  },
  {
    id: "college_finder",
    keywords: ["college", "government college", "hostel", "fees", "admission"],
    reply: "I can suggest govt colleges by stream, fees, location, and hostel availability. What’s your stream and preferred state/city?"
  },
  {
    id: "career_guidance",
    keywords: ["career", "profession", "what should I choose", "after 12th", "after 10th"],
    reply: "I’ll guide you! Share your stream and interests (e.g., coding, medicine, design, law)."
  }
];

// simple fallback
export const FALLBACK =
  "Sorry, I didn’t catch that. Try asking about cutoffs, colleges, scholarships, or careers. 🙂";
