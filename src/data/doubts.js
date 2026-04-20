export const INITIAL_MESSAGES = [
  {
    role: 'user',
    text: "I don't understand how to solve linear equations",
  },
  {
    role: 'ai',
    text: "No worries! Let's break it down step by step 😊 A linear equation looks like: 2x + 3 = 7. Step 1: Move the number → 2x = 4. Step 2: Divide by 2 → x = 2. Try substituting x=2 back to verify both sides are equal!",
  },
  {
    role: 'user',
    text: 'What about when there are negative numbers?',
  },
  {
    role: 'ai',
    text: "Great question! Negative numbers work the same way. Example: -3x + 6 = 0 → -3x = -6 → x = 2. Key rule: dividing by a negative flips nothing in linear equations — unlike inequalities. You're getting it! 🎉",
  },
];

export const CANNED_RESPONSES = [
  'Nice effort. Try isolating one variable at a time, and check your final answer by substitution.',
  'Let us solve this together in small steps. Tell me which step feels confusing and I will slow down there.',
  'A quick trick is to rewrite the question in your own words before solving. It often makes the method obvious.',
  'You are close. Start with the operation that removes constants first, then simplify signs carefully.',
];

export const QUICK_CHIPS = [
  'Explain with an example',
  "I still don't get it",
  'Give me a practice question',
  'Summarize this topic',
];
