// src/bot/match.js
import { INTENTS } from "./rules";

const normalize = (text) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").trim();

export function findIntent(userText) {
  const text = normalize(userText);
  let best = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (text.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return bestScore > 0 ? best : null;
}
