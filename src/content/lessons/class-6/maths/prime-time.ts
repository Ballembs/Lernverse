import type { Lesson } from '@/types';

export const primeTimeLesson: Lesson = {
  id: 'prime-time',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 5: Prime Time',
  topic: 'The Atoms of Numbers',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Your phone, your bank account, every online password — all protected by PRIME NUMBERS! 🔐 Primes are so hard to crack that the world's best computers would take millions of years to break prime-based encryption. These simple numbers that you're about to learn are the guardians of the digital world! What makes them so special? Let's find out!",
      visual: '🛡️',
      type: 'hook',
      bgGradient: 'from-indigo-200 to-purple-200',
    },
    {
      text: "A PRIME NUMBER is a number greater than 1 that has ONLY two factors: 1 and itself. 7 is prime (1×7 only). 12 is NOT prime (1×12, 2×6, 3×4). Primes are like the ATOMS of mathematics — you can't break them down further, but you can build all other numbers from them! ⚛️",
      visual: '🔢',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "FACTORS are numbers that divide evenly into another. Factors of 12: 1, 2, 3, 4, 6, 12. MULTIPLES are what you get when multiplying: Multiples of 3: 3, 6, 9, 12, 15... Every number (except 1) is either PRIME (only 2 factors) or COMPOSITE (more than 2 factors). 1 is special — it's neither prime nor composite! 🎯",
      visual: '✖️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "The SIEVE OF ERATOSTHENES is an ancient Greek method to find primes: Write 1-100. Cross out 1. Circle 2, cross out all multiples of 2. Circle 3, cross out all multiples of 3. Continue... What remains are primes! The primes under 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. Just 25 of them! 🔍",
      visual: '📜',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Every composite number can be written as a product of primes: 60 = 2 × 2 × 3 × 5. This is called PRIME FACTORIZATION. It's UNIQUE — 60 can't be made from any other combination of primes! This is the Fundamental Theorem of Arithmetic. Finding LCM and HCF becomes easy once you know prime factors! 🧩",
      visual: '🌳',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Indian mathematician Brahmagupta (7th century) worked with primes and factors. Today, primes secure UPI payments, Aadhaar data, and government secrets! The largest known prime has over 24 MILLION digits — finding it earned researchers fame. Primes seem random but follow mysterious patterns mathematicians still study! 🇮🇳💳",
      visual: '🔐',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Prime numbers are fundamental to mathematics and modern technology. Understanding factors and multiples helps with fractions, ratios, and algebra. In the digital age, prime numbers literally protect your money, messages, and identity. They're essential for anyone interested in mathematics, computer science, or cryptography!",

  whereUsedInLife: [
    {
      example: 'Online Security',
      description:
        'When you see the 🔒 in your browser, prime numbers are working! RSA encryption uses the fact that multiplying two large primes is easy, but factoring the result is nearly impossible.',
      icon: '🔒',
    },
    {
      example: 'Simplifying Fractions',
      description:
        'To simplify 48/60, find common factors: 48 = 2⁴×3, 60 = 2²×3×5. Common: 2²×3 = 12. So 48/60 = 4/5. Prime factorization makes this easy!',
      icon: '🥧',
    },
    {
      example: 'Scheduling & Planning',
      description:
        'LCM helps find common schedules. If Bus A comes every 12 minutes and Bus B every 15 minutes, LCM(12,15) = 60 — they arrive together every hour!',
      icon: '🚌',
    },
    {
      example: 'Music & Art',
      description:
        'Musical intervals that sound pleasing often have frequencies in simple ratios (2:1, 3:2). Prime numbers underlie the mathematics of harmony!',
      icon: '🎵',
    },
  ],

  value: {
    title: 'Build from Strong Foundations',
    message:
      "Just as all numbers can be built from primes, all achievements are built from fundamental skills and values. Master the basics — honesty, hard work, curiosity — and you can construct anything. Skipping fundamentals is like trying to build without atoms. It doesn't work!",
    action:
      'Identify 3 "prime skills" in something you want to be good at — the fundamental building blocks everything else depends on. How can you strengthen these?',
  },

  practiceAtHome: {
    title: 'Prime Number Laboratory',
    materials: [
      'Paper and pencil',
      'A 10×10 grid (numbers 1-100)',
      'Colored pencils or markers',
    ],
    steps: [
      'SIEVE OF ERATOSTHENES: Print or draw a 1-100 grid. Cross out 1. Circle 2, cross out all multiples (4,6,8...). Circle 3, cross out multiples. Continue with 5, 7. The circled numbers are primes!',
      'PRIME FACTORIZATION: Break down these numbers into prime factors: 36, 48, 72, 100. Draw factor trees!',
      'FACTOR PAIRS: Find ALL factor pairs of 60 (1×60, 2×30, 3×20...). How many pairs can you find?',
      'TWIN PRIMES: Twin primes are primes that differ by 2 (like 11,13 or 17,19). Find all twin prime pairs under 100.',
      'HCF PRACTICE: Find the HCF of 48 and 60 using prime factorization.',
      'LCM PRACTICE: Find the LCM of 12 and 18 using prime factorization.',
    ],
    thinkAboutThis:
      'Why is 2 the only even prime number? Why can no other even number be prime? Also, is there a largest prime number? (Hint: Euclid proved something amazing about this 2,300 years ago!)',
  },

  quiz: [
    {
      question: 'Which of the following is a prime number?',
      options: ['21', '27', '29', '33'],
      correctIndex: 2,
      explanation:
        '29 is prime — its only factors are 1 and 29. 21 = 3×7, 27 = 3×9, and 33 = 3×11, so they all have more than two factors and are composite.',
    },
    {
      question: 'What is the prime factorization of 36?',
      options: ['2 × 18', '4 × 9', '2² × 3²', '6 × 6'],
      correctIndex: 2,
      explanation:
        '36 = 2 × 2 × 3 × 3 = 2² × 3². Prime factorization breaks a number down into a product of only prime numbers. 2 and 3 are both prime, while 18, 4, 9, and 6 are not.',
    },
    {
      question: 'What is the HCF (Highest Common Factor) of 24 and 36?',
      options: ['6', '12', '4', '8'],
      correctIndex: 1,
      explanation:
        '24 = 2³ × 3 and 36 = 2² × 3². The HCF takes the lowest power of common primes: 2² × 3 = 4 × 3 = 12. 12 is the largest number that divides both 24 and 36.',
    },
  ],

  relatedTopics: [
    { name: 'Number Play', emoji: '🎲', lessonId: 'number-play' },
    { name: 'Fractions', emoji: '🥧', lessonId: 'fractions' },
    { name: 'Patterns in Mathematics', emoji: '🔢', lessonId: 'patterns-in-mathematics' },
  ],
};

export default primeTimeLesson;
