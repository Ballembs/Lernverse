import type { Lesson } from '@/types';

export const vocabularyBuildingLesson: Lesson = {
  id: 'vocabulary-building',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 8: Vocabulary Building',
  topic: 'Words Are Power',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "A person who knows 5,000 words can express 5,000 ideas. A person who knows 50,000 words? 50,000 ideas — and can combine them infinitely! Words are like tools: the more you have, the more you can build. Want to be smarter, more persuasive, more successful? Build your vocabulary! 🧠📚",
      visual: '🔤',
      type: 'hook',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
    {
      text: "English has over 170,000 words — but you only need about 3,000-5,000 for fluent daily use, and 10,000-20,000 for advanced academics. The good news? You already know thousands! The key is to learn ACTIVELY: don't just see words — USE them, CONNECT them, REMEMBER them. 📈",
      visual: '📊',
      type: 'reveal',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "ROOTS, PREFIXES, and SUFFIXES are your secret weapons! 'Tele' means far (telephone, television, telescope). 'Un-' means not (unhappy, unable, unfair). '-tion' makes nouns (education, creation, nation). Learn 50 roots and prefixes, and you can decode thousands of words! 🔓",
      visual: '🔑',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "SYNONYMS are words with similar meanings (happy, joyful, elated, ecstatic — each slightly different!). ANTONYMS are opposites (happy/sad, big/small). Knowing these relationships creates a web of connected words in your brain. When you learn one word, learn its family! 👨‍👩‍👧‍👦",
      visual: '🔗',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "CONTEXT CLUES help you guess unknown words: 'The ARID desert had no water for miles.' 'Arid' must mean dry! Read widely, and you'll absorb words naturally. But also ACTIVELY learn: keep a vocabulary notebook, learn a new word daily, use new words in conversation. Active beats passive! 📖✍️",
      visual: '🕵️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "Indians have an advantage: we're multilingual! Hindi, regional languages, Sanskrit roots — many English words connect to Indian languages ('jungle', 'bungalow', 'karma', 'guru' are FROM Indian languages!). Your brain already knows how to handle multiple vocabularies. Keep expanding! 🇮🇳🌍",
      visual: '💪',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Vocabulary size is one of the strongest predictors of academic success and professional achievement. Better vocabulary means better reading, writing, speaking, and thinking. It's tested in every competitive exam and valued in every career.",

  whereUsedInLife: [
    {
      example: 'Academic Excellence',
      description:
        'Students with larger vocabularies understand textbooks better, write better essays, and score higher on tests.',
      icon: '🎓',
    },
    {
      example: 'Competitive Exams',
      description:
        'GRE, CAT, UPSC — all test vocabulary heavily. A strong vocabulary is essential for success in competitive exams.',
      icon: '📝',
    },
    {
      example: 'Professional Communication',
      description:
        'In meetings, emails, and presentations, precise vocabulary makes you sound knowledgeable and professional.',
      icon: '💼',
    },
    {
      example: 'Reading Pleasure',
      description:
        'The more words you know, the more books you can enjoy without struggling. Reading becomes pleasure, not work!',
      icon: '📚',
    },
  ],

  value: {
    title: 'Investing in Yourself',
    message:
      "Every new word you learn is a permanent investment in yourself. Unlike money that can be lost, knowledge stays forever. Warren Buffett reads 500 pages a day, saying the best investment is in yourself. Learning words is one of the highest-return investments you can make — and it's free!",
    action:
      "Commit to learning ONE new word every day. In one year, that is 365 new words! Start today. What is today's word?",
  },

  practiceAtHome: {
    title: 'Vocabulary Power-Up',
    materials: [
      'A vocabulary notebook',
      'Dictionary (physical or app)',
      'Reading material (books, articles)',
      'Flashcards or index cards',
    ],
    steps: [
      'ROOT HUNT: Learn 5 common prefixes (un-, re-, pre-, dis-, mis-) and find 3 words using each.',
      'WORD OF THE DAY: Start a vocabulary notebook. Each day, write: word, meaning, example sentence, synonyms, antonyms.',
      'SYNONYM CHAIN: Start with "happy." Find a synonym, then a synonym of that, and so on: happy → joyful → elated → ecstatic...',
      'CONTEXT GUESSING: In your reading, underline unknown words. Guess meaning from context BEFORE looking them up.',
      'USAGE CHALLENGE: Take 5 new words you learned recently. Use each in a sentence today — in writing or conversation.',
      'WORD FAMILY: Pick one root (like "spect" = to see). List all words you know using it (spectacle, inspect, respect, spectator).',
    ],
    thinkAboutThis:
      'Which is better: learning 10 words perfectly (meaning, synonyms, antonyms, usage) or skimming through 100 words? Quality or quantity?',
  },

  quiz: [
    {
      question: 'The prefix "un-" in "unhappy" means:',
      options: ['again', 'not', 'before', 'together'],
      correctIndex: 1,
      explanation:
        '"Un-" means "not" or "opposite of." Unhappy = not happy. Unfair = not fair. Unable = not able. Knowing this prefix helps you understand hundreds of words!',
    },
    {
      question: 'Which word is a SYNONYM for "beautiful"?',
      options: ['ugly', 'gorgeous', 'horrible', 'plain'],
      correctIndex: 1,
      explanation:
        '"Gorgeous" is a synonym for "beautiful" — both mean very pleasing in appearance. The others are antonyms (ugly, horrible) or neutral/opposite (plain).',
    },
    {
      question: 'Using context, guess the meaning: "The PARCHED travelers desperately searched for water."',
      options: [
        'Wealthy travelers',
        'Very thirsty/dried out travelers',
        'Angry travelers',
        'Lost travelers',
      ],
      correctIndex: 1,
      explanation:
        'Context clue: "desperately searched for water" suggests extreme thirst. "Parched" means extremely thirsty or dried out. Good readers use such clues to decode unknown words!',
    },
  ],

  relatedTopics: [
    { name: 'Reading Comprehension', emoji: '📖', lessonId: 'reading-comprehension' },
    { name: 'Parts of Speech', emoji: '🏷️', lessonId: 'parts-of-speech' },
    { name: 'Paragraph Writing', emoji: '📝', lessonId: 'paragraph-writing' },
  ],
};

export default vocabularyBuildingLesson;
