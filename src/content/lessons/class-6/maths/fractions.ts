import type { Lesson } from '@/types';

export const fractionsLesson: Lesson = {
  id: 'fractions',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 7: Fractions',
  topic: 'When Whole Numbers Aren\'t Enough',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "You have ONE roti and THREE hungry people. How do you share fairly? You can't use whole numbers — 1 ÷ 3 isn't a whole number! This is where FRACTIONS come to the rescue. ⅓ means 'one part out of three equal parts.' Fractions let us be PRECISE about sharing, measuring, and calculating when whole numbers fall short! 🫓",
      visual: '🥧',
      type: 'hook',
      bgGradient: 'from-amber-200 to-orange-200',
    },
    {
      text: "A fraction has two parts: the NUMERATOR (top) tells how many parts you have, the DENOMINATOR (bottom) tells how many equal parts the whole is divided into. In ¾, the whole is cut into 4 equal pieces, and we have 3 of them. The denominator names the fraction (fourths), the numerator counts them! 🔢",
      visual: '📊',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "EQUIVALENT FRACTIONS look different but have the same value: ½ = 2/4 = 3/6 = 4/8. Multiply (or divide) both numerator and denominator by the same number, and the value stays the same! It's like cutting a pizza into more slices — more pieces, but the same amount of pizza. 🍕",
      visual: '⚖️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "COMPARING FRACTIONS: Which is bigger, ⅔ or ¾? Make denominators the same! ⅔ = 8/12, ¾ = 9/12. Now it's clear: 9/12 > 8/12, so ¾ > ⅔. To ADD or SUBTRACT fractions, also make denominators equal first: ½ + ⅓ = 3/6 + 2/6 = 5/6. Same denominator = same-sized pieces! ➕",
      visual: '🧮',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "IMPROPER FRACTIONS have numerators bigger than denominators: 7/4 means more than one whole. Convert to MIXED NUMBERS: 7/4 = 1¾ (one whole and three-fourths). To multiply: (⅔) × (¾) = (2×3)/(3×4) = 6/12 = ½. To divide: flip the second fraction and multiply! 📐",
      visual: '✖️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "Ancient Indians used fractions in the Vedas for precise ritual measurements. Today, recipes use ½ cup, ¼ teaspoon. Doctors prescribe ½ tablet. Engineers work with fractions of millimeters. Even cricket uses fractions — a run rate of 7.5 means 7½ runs per over! Fractions are everywhere once you look! 🇮🇳🏏",
      visual: '🌍',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Fractions are essential for precision in everyday life — cooking, construction, science, finance. Understanding fractions builds the foundation for decimals, percentages, ratios, and algebra. They're unavoidable in any technical or scientific field!",

  whereUsedInLife: [
    {
      example: 'Cooking & Recipes',
      description:
        'Recipes use fractions constantly: ½ cup sugar, ¼ teaspoon salt, ⅔ cup milk. Doubling or halving recipes requires fraction skills!',
      icon: '🍳',
    },
    {
      example: 'Time & Music',
      description:
        'Half an hour, quarter past three — time uses fractions! In music, notes have fractional lengths: whole notes, half notes, quarter notes.',
      icon: '🎵',
    },
    {
      example: 'Shopping & Discounts',
      description:
        '½ price sale, ⅓ off — understanding fractions helps you calculate deals. Is ⅓ off better than 30% off? (Yes, ⅓ = 33.33%!)',
      icon: '🛒',
    },
    {
      example: 'Construction & DIY',
      description:
        'Carpenters measure in fractions of inches. A board might be 5¾ inches wide. Precision with fractions prevents costly mistakes!',
      icon: '🔨',
    },
  ],

  value: {
    title: 'Parts Make the Whole',
    message:
      "Life rarely deals in whole numbers. Relationships, success, happiness — they all involve partial progress, shared responsibilities, and fractional contributions. Don't be discouraged by partial progress. ⅓ of the way there is better than not starting. Every fraction contributes to the whole!",
    action:
      'Think of a goal you\'re working toward. What fraction of the way are you? Celebrate that progress, even if it\'s ⅛ or 1/10!',
  },

  practiceAtHome: {
    title: 'Fraction Kitchen Lab',
    materials: [
      'Measuring cups (with fraction markings if possible)',
      'Paper and pencil',
      'Something to divide: roti, apple, paper',
      'Optional: ingredients for a simple recipe',
    ],
    steps: [
      'FAIR SHARING: Take a roti (or draw a circle). Divide it equally among 4 people. Each person gets ¼. Now divide another among 3 people (⅓ each). Which pieces are bigger?',
      'EQUIVALENT FRACTIONS: Fold a paper in half and shade ½. Fold another into 4 parts and shade 2 parts (2/4). Unfold both. Are the shaded areas the same?',
      'FRACTION WALL: Draw bars of the same length. Divide: one into 2 parts, one into 3, one into 4, one into 6. This shows equivalences visually!',
      'RECIPE MATH: Find a recipe. If it serves 4 and you need to serve 6, what fraction do you multiply each ingredient by? (Answer: 6/4 = 3/2 = 1½)',
      'ADDITION PRACTICE: Add ¼ + ½. First, convert to same denominator: ¼ + 2/4 = ¾. Verify by shading!',
      'COMPARING: Which is more pizza: ⅝ of a large or ¾ of a medium (same size)? Convert to same denominator to compare!',
    ],
    thinkAboutThis:
      'Why is ½ the same as 2/4, 3/6, 50/100? If fractions represent the same amount, why do we have different ways to write them? When would you prefer one over another?',
  },

  quiz: [
    {
      question: 'Which of the following is equivalent to ⅔?',
      options: ['3/4', '4/6', '2/4', '6/8'],
      correctIndex: 1,
      explanation:
        '⅔ = 4/6 because 2×2 = 4 and 3×2 = 6. We multiplied both numerator and denominator by 2, keeping the value the same. You can verify: both represent the same portion of a whole!',
    },
    {
      question: 'What is ¾ + ½?',
      options: ['4/6', '5/4', '5/6', '1'],
      correctIndex: 1,
      explanation:
        'First, find common denominator: ¾ + ½ = ¾ + 2/4 = 5/4. This is an improper fraction equal to 1¼. When the numerator exceeds the denominator, you have more than one whole!',
    },
    {
      question: 'Which fraction is the largest?',
      options: ['½', '⅓', '¼', '⅕'],
      correctIndex: 0,
      explanation:
        'When numerators are the same (all 1), the fraction with the SMALLEST denominator is largest. Dividing into fewer pieces means each piece is bigger! ½ > ⅓ > ¼ > ⅕.',
    },
  ],

  relatedTopics: [
    { name: 'Data Handling', emoji: '📊', lessonId: 'data-handling' },
    { name: 'Prime Time', emoji: '🔐', lessonId: 'prime-time' },
    { name: 'Perimeter and Area', emoji: '📏', lessonId: 'perimeter-and-area' },
  ],
};

export default fractionsLesson;
