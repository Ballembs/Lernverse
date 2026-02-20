import type { Lesson } from '@/types';

export const patternsInMathematicsLesson: Lesson = {
  id: 'patterns-in-mathematics',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 1: Patterns in Mathematics',
  topic: 'The Secret Code of the Universe',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Look at this: 1, 1, 2, 3, 5, 8, 13... Can you guess the next number? 🤔 Here's a clue: add the last two numbers to get the next one! This is the FIBONACCI sequence, and it appears everywhere — in sunflower seeds, pinecones, seashells, even the spiral of galaxies! Mathematics isn't just numbers — it's the secret code of the universe! 🌻🐚",
      visual: '🔢',
      type: 'hook',
      bgGradient: 'from-purple-200 to-indigo-200',
    },
    {
      text: "A PATTERN is something that repeats in a predictable way. In maths, patterns help us predict what comes next WITHOUT counting everything! Ancient Indian mathematicians like Pingala (300 BCE) discovered patterns in poetry metres — the same patterns we now call Fibonacci numbers! Patterns are everywhere once you learn to see them. 👁️✨",
      visual: '🎯',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "NUMBER PATTERNS: Look at these sequences — 2, 4, 6, 8... (add 2 each time), or 1, 4, 9, 16... (square numbers: 1², 2², 3², 4²). The RULE tells you how to get from one number to the next. Finding the rule is like cracking a code! Try this: 3, 6, 12, 24... What's the rule? (Multiply by 2!) 🔓",
      visual: '📊',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "SHAPE PATTERNS: Patterns aren't just numbers! Look at rangoli designs — shapes repeat and rotate. A triangle, then a square, then a pentagon... the number of sides increases by 1! The kolam patterns your grandmother draws every morning? Pure mathematical symmetry passed down for generations! 🔺🔷",
      visual: '🎨',
      type: 'explain',
      bgGradient: 'from-pink-100 to-rose-100',
    },
    {
      text: "VISUALIZING PATTERNS: Stack 1 dot, then 3 dots (triangle), then 6 dots (bigger triangle), then 10 dots... These are TRIANGULAR NUMBERS! Draw squares with 1, 4, 9, 16 dots — these are SQUARE NUMBERS! You can literally SEE why they're called that. Mathematics is visual, not just symbolic! 📐",
      visual: '🔲',
      type: 'explain',
      bgGradient: 'from-green-100 to-emerald-100',
    },
    {
      text: "Patterns help scientists predict earthquakes, help musicians compose ragas, help architects design temples like Konark and Khajuraho. The stock market, cricket scores, weather — all follow patterns! Learning to spot patterns makes you a better problem solver in EVERYTHING. You're training your brain to see order in chaos! 🧠🇮🇳",
      visual: '🏛️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Pattern recognition is the foundation of all mathematics and problem-solving. It helps you predict outcomes, find shortcuts, and understand complex systems. From cracking codes to composing music, from predicting weather to designing algorithms — patterns are everywhere!",

  whereUsedInLife: [
    {
      example: 'Rangoli & Kolam Art',
      description:
        'Traditional Indian floor art uses mathematical patterns — rotational symmetry, tessellations, and geometric progressions passed down for centuries.',
      icon: '🎨',
    },
    {
      example: 'Music & Rhythm',
      description:
        'Taal in Indian classical music follows mathematical patterns. A teentaal has 16 beats in a specific pattern. Patterns make music predictable yet beautiful!',
      icon: '🎵',
    },
    {
      example: 'Nature',
      description:
        'Sunflowers have 34 or 55 spirals (Fibonacci numbers), honeycombs are hexagonal (most efficient shape), and tree branches follow fractal patterns.',
      icon: '🌻',
    },
    {
      example: 'Computer Programming',
      description:
        'Every app and game uses patterns called algorithms. Instagram\'s feed, Google\'s search results — all follow mathematical patterns!',
      icon: '💻',
    },
  ],

  value: {
    title: 'Order in Chaos',
    message:
      "Life can feel random and confusing, but there are patterns everywhere — in seasons, in relationships, in how things work. Learning to find patterns helps you make sense of the world. When things seem chaotic, look deeper — there's usually an underlying order waiting to be discovered.",
    action:
      'This week, find 3 patterns in your daily life that you never noticed before — in floor tiles, in nature, in daily routines. Sketch or describe each one.',
  },

  practiceAtHome: {
    title: 'Pattern Detective Challenge',
    materials: [
      'Paper and colored pencils',
      'A notebook for recording',
      'Objects from around your house (coins, buttons, etc.)',
    ],
    steps: [
      'NUMBER HUNT: Write the sequence 1, 3, 6, 10, 15... (add 1 more each time). These are triangular numbers. Can you find the 10th triangular number?',
      'SHAPE PATTERNS: Using coins or buttons, arrange them in square patterns (1, 4, 9, 16...). How many for a 5×5 square?',
      'FIBONACCI FINDER: Go outside and count petals on 5 different flowers. How many have 3, 5, 8, or 13 petals?',
      'CREATE YOUR OWN: Design a number pattern with a secret rule. Challenge a family member to guess the rule!',
      'RANGOLI MATH: Draw a simple rangoli. Count the dots — do they follow a pattern?',
    ],
    thinkAboutThis:
      'The ancient Indian mathematician Pingala discovered what we now call Fibonacci numbers while studying Sanskrit poetry metres, 1000 years before Fibonacci! Why do you think patterns appear in both poetry and nature?',
  },

  quiz: [
    {
      question: 'What comes next in the sequence: 2, 6, 18, 54, ___?',
      options: ['108', '162', '72', '60'],
      correctIndex: 1,
      explanation:
        'Each number is multiplied by 3 to get the next: 2×3=6, 6×3=18, 18×3=54, so 54×3=162. Finding the rule (×3) lets you predict any term in the sequence!',
    },
    {
      question: 'Which of these is a triangular number?',
      options: ['8', '9', '10', '11'],
      correctIndex: 2,
      explanation:
        'Triangular numbers are 1, 3, 6, 10, 15, 21... (add 1, then 2, then 3, then 4...). 10 is the 4th triangular number (1+2+3+4=10). You can arrange 10 dots in a perfect triangle!',
    },
    {
      question:
        'The Fibonacci sequence starts 1, 1, 2, 3, 5, 8... What is special about this sequence?',
      options: [
        'Each number is double the previous',
        'Each number is the sum of the two numbers before it',
        'Each number is a prime number',
        'Each number is a square number',
      ],
      correctIndex: 1,
      explanation:
        'In the Fibonacci sequence, each number is the sum of the two preceding numbers: 1+1=2, 1+2=3, 2+3=5, 3+5=8. This pattern appears throughout nature!',
    },
  ],

  relatedTopics: [
    { name: 'Number Play', emoji: '🔢', lessonId: 'number-play' },
    { name: 'Symmetry', emoji: '🦋', lessonId: 'symmetry' },
    { name: 'Data Patterns', emoji: '📊', lessonId: 'data-handling' },
  ],
};

export default patternsInMathematicsLesson;
