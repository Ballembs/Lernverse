import type { Lesson } from '@/types';

export const whatWhereHowWhenLesson: Lesson = {
  id: 'what-where-how-when',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 1: What, Where, How and When?',
  topic: 'Becoming a History Detective',
  syllabus: 'NCERT Class 6 History - Our Pasts I (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Imagine finding an old coin in your backyard. It has strange writing and a king's face you don't recognize. Who was this king? When did he rule? How did his coin end up in YOUR backyard? Congratulations — you're now thinking like a HISTORIAN! History is detective work, and India's past is the most fascinating mystery of all! 🔍👑",
      visual: '🪙',
      type: 'hook',
      bgGradient: 'from-amber-200 to-yellow-200',
    },
    {
      text: "History asks four key questions: WHAT happened? WHERE did it happen? HOW do we know? WHEN did it occur? The 'when' uses dates — but whose calendar? Indians used different systems! We often use BCE (Before Common Era) and CE (Common Era). 500 BCE means 500 years before year 1. The bigger the BCE number, the OLDER it is! 📅",
      visual: '❓',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "WHERE did Indian history happen? Along rivers! The Indus (Sindhu) gave India its name. The Ganga was sacred. The Narmada saw early humans. People settled near rivers for water, fertile soil, and transport. The Himalayas protected the north, while seas connected us to the world. Geography SHAPED history! 🏞️",
      visual: '🗺️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "HOW do we know about the past? Through SOURCES! ARCHAEOLOGICAL sources: things people made — tools, pots, buildings, coins. LITERARY sources: things people wrote — manuscripts on palm leaves, birch bark, and later paper. INSCRIPTIONS: words carved on stone or metal that survive thousands of years! Each source is a piece of the puzzle. 📜🏺",
      visual: '🔎',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "MANUSCRIPTS were hand-written, copied generation after generation. Sometimes copyists made mistakes or changes! That's why historians compare multiple copies. INSCRIPTIONS are more reliable — once carved in stone, they can't be changed! Ashoka's edicts, carved 2,300 years ago, still stand today, telling us about his ideas. 🪨",
      visual: '📖',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "India has one of the world's longest continuous histories — from stone-age cave paintings in Bhimbetka (30,000 years old!) to ancient cities like Harappa, to empires like Maurya and Gupta, to medieval kingdoms, to the freedom struggle, to YOU today. You're part of this incredible story. Understanding the past helps us build a better future! 🇮🇳✨",
      visual: '🏛️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding history helps us learn from past mistakes, appreciate our heritage, and understand why things are the way they are today. The skills of a historian — analyzing evidence, questioning sources, understanding context — are valuable in any field!",

  whereUsedInLife: [
    {
      example: 'Museums & Heritage Sites',
      description:
        'When you visit the National Museum or Qutub Minar, you\'re seeing historical sources! Now you can "read" them like a historian.',
      icon: '🏛️',
    },
    {
      example: 'Family History',
      description:
        'Old photos, letters, and stories from grandparents are YOUR historical sources. Every family has a history waiting to be documented!',
      icon: '👨‍👩‍👧‍👦',
    },
    {
      example: 'News & Media',
      description:
        'Historians question sources for bias and accuracy. These same skills help you evaluate news and information today!',
      icon: '📰',
    },
    {
      example: 'Law & Justice',
      description:
        'Courts examine evidence much like historians — looking at documents, physical evidence, and testimony to establish truth.',
      icon: '⚖️',
    },
  ],

  value: {
    title: 'Question Everything',
    message:
      "Historians don't just accept stories — they ask: Who wrote this? Why? What's the evidence? Is there another perspective? This questioning mindset protects you from believing everything you hear. In an age of misinformation, thinking like a historian is a superpower.",
    action:
      'Ask an elder about something that happened in your family before you were born. What\'s the "source" of their knowledge? Did they see it themselves or hear it from someone else?',
  },

  practiceAtHome: {
    title: 'Be a Family Historian',
    materials: [
      'Old family photos',
      'Documents (birth certificates, school report cards)',
      'An elder to interview',
      'Notebook and pen',
    ],
    steps: [
      'COLLECT SOURCES: Gather old photos, letters, documents from your family. These are your "archaeological" sources!',
      'INTERVIEW ELDERS: Ask grandparents about their childhood. This is your "oral history" — like ancient stories passed down.',
      'CREATE A TIMELINE: Mark important events — births, weddings, moves, achievements. Use years like historians do.',
      'ANALYZE A PHOTO: Pick an old photo. What does it tell you? Clothing styles? Location? Technology of that time?',
      'COMPARE SOURCES: Does what the photo shows match what elders remember? Sources sometimes disagree!',
      'WRITE HISTORY: Write a short "history" of your family going back two generations. You\'re now a historian!',
    ],
    thinkAboutThis:
      'What if your family had no photos or documents? How would a historian 500 years from now learn about your family? What "sources" would survive?',
  },

  quiz: [
    {
      question: 'What does BCE stand for, and what does a larger BCE number mean?',
      options: [
        'Before Current Era — larger means more recent',
        'Before Common Era — larger means older',
        'Before Christian Era — larger means more recent',
        'Before Calendar Era — larger means older',
      ],
      correctIndex: 1,
      explanation:
        'BCE stands for Before Common Era. The larger the BCE number, the older the event. So 3000 BCE is older than 500 BCE. Think of it as counting backwards from year 1!',
    },
    {
      question: 'Which of these is an archaeological source?',
      options: [
        'A story told by your grandmother',
        'An ancient manuscript written on palm leaves',
        'A pottery piece from an ancient city',
        'A song passed down through generations',
      ],
      correctIndex: 2,
      explanation:
        'Archaeological sources are physical objects made by people — tools, pottery, buildings, coins. Manuscripts are literary sources. Stories and songs are oral traditions.',
    },
    {
      question: 'Why are inscriptions often more reliable than manuscripts?',
      options: [
        'Inscriptions are always in English',
        'Manuscripts are always false',
        'Inscriptions on stone cannot be easily altered once carved',
        'Only kings made inscriptions',
      ],
      correctIndex: 2,
      explanation:
        'Inscriptions carved in stone or metal are permanent — they can\'t be accidentally changed by copyists. Manuscripts were copied by hand over centuries, and sometimes errors or changes were introduced.',
    },
  ],

  relatedTopics: [
    { name: 'Hunting-Gathering to Farming', emoji: '🌾', lessonId: 'hunting-to-farming' },
    { name: 'Earliest Cities', emoji: '🏙️', lessonId: 'earliest-cities' },
    { name: 'Understanding Diversity', emoji: '🤝', lessonId: 'understanding-diversity' },
  ],
};

export default whatWhereHowWhenLesson;
