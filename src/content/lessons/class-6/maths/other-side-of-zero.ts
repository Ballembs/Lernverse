import type { Lesson } from '@/types';

export const otherSideOfZeroLesson: Lesson = {
  id: 'other-side-of-zero',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 10: The Other Side of Zero',
  topic: 'Numbers Below Nothing?!',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "It's December in Shimla. The temperature is 5°C. Tomorrow it drops by 8 degrees. What's the temperature? 5 - 8 = ??? You can't have -3 apples, but you CAN have -3°C! Welcome to NEGATIVE NUMBERS — numbers that exist on 'the other side of zero.' India gave the world zero AND negative numbers. Let's explore this mind-bending concept! 🌡️❄️",
      visual: '🥶',
      type: 'hook',
      bgGradient: 'from-blue-200 to-cyan-200',
    },
    {
      text: "INTEGERS include all whole numbers (positive AND negative) plus zero: ..., -3, -2, -1, 0, 1, 2, 3, ... Zero is neither positive nor negative — it's the boundary! On a number line, positive numbers go RIGHT, negative numbers go LEFT. Negative means 'opposite direction' or 'less than zero.' 📏",
      visual: '↔️',
      type: 'reveal',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
    {
      text: "REAL-WORLD NEGATIVES: Temperature below freezing (-10°C). Depth below sea level (Dead Sea is at -430m). Money you OWE (debt: -₹500). Years BCE (-500 means 500 BC). Elevator floors below ground (basement = -1). Losing points in a game. Negative numbers describe going OPPOSITE to the usual direction! 📉",
      visual: '🌍',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "COMPARING: On a number line, right is always greater. So 3 > -5 (3 is right of -5). But -2 > -7 (because -2 is right of -7, or 'less negative'). Think of temperature: -2°C is warmer than -7°C! The 'larger' negative number is actually SMALLER in value. Tricky, but logical! 🤔",
      visual: '⚖️',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "OPERATIONS: Adding a negative is like subtracting: 5 + (-3) = 5 - 3 = 2. Subtracting a negative is like adding: 5 - (-3) = 5 + 3 = 8 (two negatives make positive!). Think of it as direction: moving left, then moving left again = more left. Moving left, then moving right = less left (or more right)! ➡️⬅️",
      visual: '🔄',
      type: 'explain',
      bgGradient: 'from-rose-100 to-pink-100',
    },
    {
      text: "Brahmagupta (628 CE) was the first mathematician to clearly explain operations with negative numbers — 1,400 years ago in India! He called positive numbers 'fortunes' and negative numbers 'debts.' Today, negative numbers are essential in banking, science, engineering, and computing. Another Indian gift to the world! 🇮🇳🎁",
      visual: '📜',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Negative numbers are essential for measuring temperature, altitude, finances, and countless scientific applications. They're fundamental to algebra and advanced mathematics. Understanding integers opens the door to deeper mathematical thinking and real-world problem-solving.",

  whereUsedInLife: [
    {
      example: 'Temperature',
      description:
        'Weather reports use negative temperatures for cold places. Ladakh can reach -20°C in winter! Freezers operate at -18°C.',
      icon: '🌡️',
    },
    {
      example: 'Banking & Finance',
      description:
        "Debt is negative money. If your bank balance is -₹500, you owe the bank. Profit/loss statements use positive/negative numbers.",
      icon: '🏦',
    },
    {
      example: 'Elevators',
      description:
        'Basement floors are labeled B1, B2 or -1, -2. Underground parking, metro stations — all use negative floor numbers.',
      icon: '🛗',
    },
    {
      example: 'Altitude & Depth',
      description:
        'Sea level is 0. Mountains are positive (Everest: +8,849m). Valleys and sea depths are negative (Dead Sea: -430m).',
      icon: '🏔️',
    },
  ],

  value: {
    title: 'Every Setback Has Meaning',
    message:
      "Negative numbers aren't 'bad' — they just measure in the opposite direction. Similarly, life's setbacks aren't meaningless. A loss of -10 points today might motivate you to gain +50 tomorrow. Debt can teach financial wisdom. Going 'below zero' in any area is often the start of growth.",
    action:
      'Think of a recent setback or "negative" in your life. How can you turn it into a lesson or motivation for something positive?',
  },

  practiceAtHome: {
    title: 'Integer Adventures',
    materials: [
      'Paper and pencil',
      'A long strip of paper (for number line)',
      'Small token or coin',
    ],
    steps: [
      'NUMBER LINE: Draw a number line from -10 to +10. Mark zero in the middle. Practice placing numbers: Where is -7? Where is +4?',
      'TEMPERATURE GAME: Starting temperature: 5°C. Roll a die. If 1-3: subtract that many degrees. If 4-6: add that many. Track your temperature for 10 rounds. Did you go negative?',
      'ELEVATOR STORY: You\'re on floor 2. Go down 5 floors. Where are you? (Answer: -3 or B3). Now go up 7 floors. Where are you? (+4)',
      'MONEY TRACKER: Imagine you have ₹100. Spend ₹150 (now at -₹50). Earn ₹75 (now at +₹25). Track various transactions!',
      'COMPARISON PRACTICE: Which is greater? -3 or -7? -10 or 2? 0 or -1? Use the number line to verify.',
      'OPERATION PRACTICE: Calculate: (-5) + 3, 4 + (-9), (-3) - (-7), (-2) + (-6). Use number line jumps to verify!',
    ],
    thinkAboutThis:
      'Why do two negatives make a positive in multiplication? Think about it this way: if losing ₹5 is -5, then NOT losing ₹5 twice is -(-5) + -(-5) = +5 + +5 = +10. You GAINED by NOT losing!',
  },

  quiz: [
    {
      question: 'Which number is greater: -3 or -8?',
      options: ['-8', '-3', 'They are equal', 'Cannot compare negatives'],
      correctIndex: 1,
      explanation:
        '-3 is greater than -8. On a number line, -3 is to the RIGHT of -8. Think of temperature: -3°C is warmer than -8°C. The "less negative" number is greater!',
    },
    {
      question: 'What is 7 + (-10)?',
      options: ['17', '3', '-3', '-17'],
      correctIndex: 2,
      explanation:
        '7 + (-10) = 7 - 10 = -3. Adding a negative number is the same as subtracting. Starting at 7 and moving left 10 places lands you at -3.',
    },
    {
      question: 'What is (-5) - (-3)?',
      options: ['-8', '-2', '2', '8'],
      correctIndex: 1,
      explanation:
        '(-5) - (-3) = (-5) + 3 = -2. Subtracting a negative is the same as adding the positive! Start at -5, move RIGHT 3 places, you reach -2.',
    },
  ],

  relatedTopics: [
    { name: 'Number Play', emoji: '🎲', lessonId: 'number-play' },
    { name: 'Data Handling', emoji: '📊', lessonId: 'data-handling' },
    { name: 'Patterns in Mathematics', emoji: '🔢', lessonId: 'patterns-in-mathematics' },
  ],
};

export default otherSideOfZeroLesson;
