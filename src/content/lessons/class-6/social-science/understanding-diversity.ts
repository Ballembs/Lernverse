import type { Lesson } from '@/types';

export const understandingDiversityLesson: Lesson = {
  id: 'understanding-diversity',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 11: Understanding Diversity',
  topic: 'Why Being Different Makes Us Stronger',
  syllabus: 'NCERT Class 6 Civics - Social and Political Life I (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Imagine a meal with ONLY rice. Or ONLY dal. Boring, right? But rice WITH dal, vegetables, pickle, papad — delicious! 🍛 That's DIVERSITY — different things coming together to create something better than any single part. India is like this grand thali — different languages, religions, customs, and traditions making one amazing nation! 🇮🇳",
      visual: '🍽️',
      type: 'hook',
      bgGradient: 'from-amber-200 to-orange-200',
    },
    {
      text: "DIVERSITY means variety — differences in how people live, what they believe, what they wear, eat, and celebrate. India has 22 official languages (but people speak over 19,500 languages and dialects!), multiple religions, countless festivals, and diverse food habits. A Punjabi farmer, a Kerala fisherman, and a Rajasthani artist are ALL equally Indian! 🎭",
      visual: '🌈',
      type: 'reveal',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Where does diversity come from? GEOGRAPHY: Mountains, deserts, coasts create different lifestyles. HISTORY: Different rulers, migrants, and traders brought new ideas. RELIGION: Multiple faiths developed and coexisted. OCCUPATION: Farmers, fishers, herders, craftsmen developed unique cultures. India's diversity is ancient, deep, and VALUABLE! 📜",
      visual: '🗺️',
      type: 'explain',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "What UNITES us despite diversity? Shared history — freedom struggle brought everyone together. Shared symbols — the flag, anthem, Constitution. Shared values — democracy, secularism, justice. We're like a garden with different flowers — each unique, but part of one beautiful garden. Unity in diversity isn't just a slogan; it's how India works! 🌺",
      visual: '🤝',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "Diversity makes us STRONGER: Different perspectives solve problems better. Varied foods create a rich cuisine. Multiple art forms enrich our culture. Many languages mean more ways to express ideas. Countries with diversity (like India, USA) are often more innovative because differences spark creativity! 💡",
      visual: '💪',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "But diversity requires RESPECT. When we mock someone's language, food, or customs, we hurt unity. When we celebrate differences — trying new foods, learning new words, respecting other festivals — we strengthen India. YOU can be a champion of diversity by being curious rather than judgmental about differences! 🇮🇳❤️",
      visual: '🙏',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "In a diverse country like India, understanding and respecting differences is essential for harmony. This skill helps in friendships, workplaces, and citizenship. Diversity appreciation also prevents discrimination and helps you succeed in our interconnected world.",

  whereUsedInLife: [
    {
      example: 'School & Friendships',
      description:
        'Your classmates may speak different languages at home, eat different foods, celebrate different festivals. Appreciating this makes friendships richer!',
      icon: '🏫',
    },
    {
      example: 'Workplace',
      description:
        'Offices have people from different regions and backgrounds. Companies value employees who work well with diverse colleagues.',
      icon: '💼',
    },
    {
      example: 'Travel',
      description:
        'When you travel across India, understanding diversity helps you appreciate local customs without judgment.',
      icon: '✈️',
    },
    {
      example: 'Citizenship',
      description:
        'India\'s Constitution guarantees rights to ALL citizens regardless of religion, language, or caste. Understanding diversity helps you uphold these values.',
      icon: '📜',
    },
  ],

  value: {
    title: 'Curiosity Over Judgment',
    message:
      "When you encounter something different — a new food, a strange custom, a different belief — you have a choice: be curious or be judgmental. Curiosity leads to learning and connection. Judgment leads to division. The person who ate 'weird' food at school might become your best friend if you ask about it with genuine interest!",
    action:
      'This week, learn one thing about a culture different from yours — a festival, a food, a tradition. Approach it with curiosity, not judgment.',
  },

  practiceAtHome: {
    title: 'Celebrate Diversity',
    materials: [
      'Paper and colors',
      'Family members to interview',
      'Internet for research',
      'A curious mindset!',
    ],
    steps: [
      'DIVERSITY MAP: Draw a map of India. Mark different states with their languages, foods, and festivals. How many can you find?',
      'FAMILY ROOTS: Interview grandparents about where your family originally came from. What customs have been passed down?',
      'SCHOOL SURVEY: Ask 5 classmates: What language do they speak at home? What\'s their favorite festival? What\'s a special food their family makes?',
      'DIVERSITY DIARY: For a week, note one "diverse" thing you encounter each day — a word in another language, a food from another region, a different custom.',
      'UNITY SYMBOLS: List 5 things that unite all Indians regardless of differences (flag, cricket, Constitution, freedom fighters...).',
      'COMPARE & APPRECIATE: Pick two Indian states and compare: languages, food, clothing, festivals. What\'s similar? What\'s different?',
    ],
    thinkAboutThis:
      'If everyone in India were exactly the same — same language, same food, same customs — would that be better or worse? What would we lose? What might we gain?',
  },

  quiz: [
    {
      question: 'What does "unity in diversity" mean in the Indian context?',
      options: [
        'Everyone should become the same',
        'Despite many differences, Indians are united as one nation',
        'Only one culture should survive',
        'Diversity should be reduced',
      ],
      correctIndex: 1,
      explanation:
        'Unity in diversity means that despite our many differences — languages, religions, customs — we are all united as Indians. Our diversity is a strength, not a weakness, and we celebrate it while remaining one nation.',
    },
    {
      question: 'What is one source of diversity in India?',
      options: [
        'Everyone speaking the same language',
        'Geography — different terrains creating different lifestyles',
        'Everyone following the same customs',
        'Having only one climate zone',
      ],
      correctIndex: 1,
      explanation:
        'India\'s diverse geography — mountains, plains, deserts, coasts — led to different lifestyles, foods, and occupations. A Kashmiri\'s life is different from a Kerala coastal dweller\'s because of geography!',
    },
    {
      question: 'How many languages are officially recognized in the Indian Constitution?',
      options: ['12', '22', '29', '100'],
      correctIndex: 1,
      explanation:
        'The Constitution recognizes 22 official languages in the Eighth Schedule. However, people speak over 19,500 languages and dialects across India! This linguistic diversity is one of our greatest treasures.',
    },
  ],

  relatedTopics: [
    { name: 'Diversity & Discrimination', emoji: '⚖️', lessonId: 'diversity-and-discrimination' },
    { name: 'What is Government?', emoji: '🏛️', lessonId: 'what-is-government' },
    { name: 'What, Where, How & When', emoji: '📜', lessonId: 'what-where-how-when' },
  ],
};

export default understandingDiversityLesson;
