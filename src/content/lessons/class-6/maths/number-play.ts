import type { Lesson } from '@/types';

export const numberPlayLesson: Lesson = {
  id: 'number-play',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 3: Number Play',
  topic: 'Numbers Have Personalities!',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Did you know that 142857 is a MAGICAL number? Multiply it by 2, 3, 4, 5, or 6 — you get the SAME digits, just rearranged! (142857 × 2 = 285714, × 3 = 428571...) Numbers aren't just for counting — they have secrets, patterns, and personalities waiting to be discovered! 🎩✨",
      visual: '🔮',
      type: 'hook',
      bgGradient: 'from-purple-200 to-pink-200',
    },
    {
      text: "Let's explore the NUMBER SYSTEM: Units, Tens, Hundreds, Thousands... This PLACE VALUE system was invented in ancient India! The number 5,678 means 5 thousands + 6 hundreds + 7 tens + 8 units. Each position is worth 10 times more than the one to its right. Simple idea, revolutionary impact! 🇮🇳",
      visual: '🔢',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "EVEN numbers (2, 4, 6, 8...) can be split into two equal groups. ODD numbers (1, 3, 5, 7...) always have one left over. Add two evens? Always even! Add two odds? Always even! Add one even and one odd? Always odd! These patterns NEVER fail — that's the beauty of mathematics! ⚖️",
      visual: '🎲',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "PALINDROME numbers read the same forwards and backwards: 121, 1331, 12321. Take any number, reverse it, add them — keep doing this and you'll often get a palindrome! Try 56: 56 + 65 = 121 — palindrome in one step! Some numbers take many steps. It's like a number adventure! 🔄",
      visual: '🪞',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Here's a magic trick: Think of a 3-digit number where all digits are the same (like 444). Divide by the sum of its digits (4+4+4=12). You ALWAYS get 37! Try 777 ÷ 21 = 37! This works because 111 ÷ 3 = 37, and all such numbers are multiples of 111. Math explains the magic! 🎪",
      visual: '🎭',
      type: 'explain',
      bgGradient: 'from-rose-100 to-pink-100',
    },
    {
      text: "Ancient Indian mathematicians like Aryabhata and Brahmagupta played with numbers to discover zero, negative numbers, and algebra! Ramanujan found incredible number patterns that still amaze mathematicians today. When you explore numbers, you're following in the footsteps of these great minds! 🧮",
      visual: '📜',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding how numbers work makes all math easier — from quick mental calculations to solving complex problems. Number sense helps in everyday situations like managing money, understanding data, and making smart decisions. Plus, playing with numbers is genuinely fun!",

  whereUsedInLife: [
    {
      example: 'Shopping & Money',
      description:
        'Quick mental math for discounts: 25% off ₹400 = ₹100 off. Understanding place value helps you handle lakhs and crores confidently.',
      icon: '🛒',
    },
    {
      example: 'Phone Numbers & PINs',
      description:
        'We remember phone numbers in groups (98765-43210) because of place value. Palindrome numbers like 1234321 are easier to remember!',
      icon: '📱',
    },
    {
      example: 'Coding & Computers',
      description:
        'Computers use binary (base-2) numbers: just 0s and 1s! Understanding place value in base-10 helps you understand other number systems.',
      icon: '💻',
    },
    {
      example: 'Games & Puzzles',
      description:
        'Sudoku, KenKen, and many puzzle games are all about number properties and patterns. Math makes you a better puzzle solver!',
      icon: '🧩',
    },
  ],

  value: {
    title: 'Curiosity Unlocks Secrets',
    message:
      "Numbers have been around for thousands of years, yet new patterns are still being discovered. The great mathematician Ramanujan said numbers were his friends — he saw personalities in them. When you approach anything with genuine curiosity (not just to pass exams), secrets reveal themselves.",
    action:
      'Pick your favourite number. Find out everything interesting about it — is it prime? A perfect square? Part of a pattern? Write a "biography" of your number!',
  },

  practiceAtHome: {
    title: 'Number Magic Lab',
    materials: [
      'Paper and pencil',
      'A calculator (for checking your work)',
      'A curious mind!',
    ],
    steps: [
      "PALINDROME MAKER: Start with 48. Reverse it (84). Add: 48 + 84 = 132. Reverse and add: 132 + 231 = 363. Palindrome! Try with 59.",
      'MAGIC 1089: Pick any 3-digit number where first digit > last digit (like 521). Reverse it (125). Subtract smaller from larger (521-125=396). Reverse that (693). Add: 396+693 = 1089. ALWAYS!',
      'DIGIT SUM: Add all digits of your birth year until you get a single digit. (2012 → 2+0+1+2=5). This is called the digital root!',
      'DIVISIBILITY TEST: A number is divisible by 3 if its digit sum is divisible by 3. Test: Is 456 divisible by 3? (4+5+6=15, 1+5=6, yes!)',
      'KAPREKAR CONSTANT: Take 3124. Rearrange digits: largest (4321) - smallest (1234) = 3087. Repeat... you always reach 6174!',
    ],
    thinkAboutThis:
      "Why do you think the number tricks always work? Is it magic or is there a mathematical reason? What would happen if we used a different number system (like base-5)?",
  },

  quiz: [
    {
      question: 'Which of the following is a palindrome number?',
      options: ['12345', '12321', '12312', '12123'],
      correctIndex: 1,
      explanation:
        '12321 reads the same forwards and backwards (1-2-3-2-1). Palindrome numbers are symmetric around their center. Other examples: 11, 121, 1331, 14641.',
    },
    {
      question: 'In the number 84,567, what is the place value of 5?',
      options: ['5', '50', '500', '5000'],
      correctIndex: 2,
      explanation:
        'In 84,567, the 5 is in the hundreds place. So its place value is 5 × 100 = 500. Place value tells us what a digit is actually worth based on its position.',
    },
    {
      question: 'What is the result when you add two odd numbers?',
      options: [
        'Always odd',
        'Always even',
        'Sometimes odd, sometimes even',
        'Cannot determine',
      ],
      correctIndex: 1,
      explanation:
        'Two odd numbers always add up to an even number! Example: 3 + 5 = 8, 7 + 9 = 16. Each odd number is "one more" than an even, so two "one mores" make another even number.',
    },
  ],

  relatedTopics: [
    { name: 'Patterns in Mathematics', emoji: '🔢', lessonId: 'patterns-in-mathematics' },
    { name: 'Prime Time', emoji: '🔐', lessonId: 'prime-time' },
    { name: 'The Other Side of Zero', emoji: '➖', lessonId: 'other-side-of-zero' },
  ],
};

export default numberPlayLesson;
