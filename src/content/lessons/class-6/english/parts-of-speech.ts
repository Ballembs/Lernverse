import type { Lesson } from '@/types';

export const partsOfSpeechLesson: Lesson = {
  id: 'parts-of-speech',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 1: Parts of Speech',
  topic: 'The Building Blocks of Language',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Imagine building a house with only bricks — no cement, no doors, no windows. Impossible! Language works the same way. We need different types of words that do different jobs. These types are called PARTS OF SPEECH, and there are 8 of them! Master these building blocks, and you can construct any sentence you imagine! 🏗️📝",
      visual: '🧱',
      type: 'hook',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
    {
      text: "NOUNS are naming words — they identify people, places, things, or ideas. 'Sachin', 'Mumbai', 'bat', 'happiness' are all nouns. PRONOUNS replace nouns to avoid repetition — 'he', 'she', 'it', 'they'. Instead of saying 'Priya took Priya\\'s book', we say 'Priya took her book'. Pronouns make language smoother! 👤📍",
      visual: '🏷️',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "VERBS are action words — they tell what someone or something DOES. 'Run', 'think', 'is', 'become' are verbs. Every sentence needs at least one verb! ADVERBS describe how, when, where, or how much the action happens — 'quickly', 'yesterday', 'here', 'very'. Adverbs often end in '-ly'! 🏃‍♂️💨",
      visual: '⚡',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "ADJECTIVES describe nouns — they tell us what kind, how many, or which one. 'Beautiful flower', 'five books', 'this pen'. Adjectives make writing vivid! ARTICLES (a, an, the) are special adjectives. 'A' before consonant sounds, 'an' before vowel sounds, 'the' for specific things. 🎨",
      visual: '🌈',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "PREPOSITIONS show relationships — usually of place or time. 'In the box', 'on the table', 'before lunch', 'after school'. They connect nouns to other words. CONJUNCTIONS join words, phrases, or sentences — 'and', 'but', 'or', 'because'. They're the glue of language! 🔗",
      visual: '🔗',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "INTERJECTIONS express sudden emotions — 'Wow!', 'Ouch!', 'Hurray!', 'Alas!'. They're the spice of language! Now you know all 8: Noun, Pronoun, Verb, Adverb, Adjective, Preposition, Conjunction, Interjection. Remember: 'Never Put Vinegar And Apples Past Certain Insects!' Every word you speak fits into one of these! 🎉",
      visual: '🎯',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding parts of speech helps you construct correct sentences, understand grammar rules, and become a better writer and speaker. It's the foundation for learning any language — including English, Hindi, and foreign languages!",

  whereUsedInLife: [
    {
      example: 'Writing Clearly',
      description:
        'Knowing parts of speech helps you write better essays, emails, and messages. You can fix errors by understanding what each word should do.',
      icon: '✍️',
    },
    {
      example: 'Learning New Languages',
      description:
        'Grammar concepts transfer across languages. Understanding English parts of speech makes learning Hindi, French, or Spanish easier!',
      icon: '🌍',
    },
    {
      example: 'Speaking Confidently',
      description:
        'When you understand sentence structure, you can speak more fluently and confidently in interviews, presentations, and conversations.',
      icon: '🎤',
    },
    {
      example: 'Reading Comprehension',
      description:
        'Identifying parts of speech helps you understand complex sentences in textbooks, newspapers, and literature.',
      icon: '📚',
    },
  ],

  value: {
    title: 'Every Part Has a Purpose',
    message:
      "In a sentence, every word has a job — just like in a team. The noun is the main character, the verb is the action hero, adjectives add color, and conjunctions connect everyone. In life too, everyone has a role. Understanding and respecting each part — whether in language or in teams — creates something beautiful.",
    action:
      "Pick a sentence from your favorite book. Identify each word's part of speech. Notice how they work together to create meaning.",
  },

  practiceAtHome: {
    title: 'Parts of Speech Detective',
    materials: [
      'A newspaper or magazine article',
      'Colored pencils (8 colors)',
      'Your favorite storybook',
      'Paper and pen',
    ],
    steps: [
      'COLOR CODE: Assign a color to each part of speech. Underline words in a paragraph using your color code.',
      'NOUN HUNT: In 2 minutes, list as many nouns as you can see around you right now.',
      'ADJECTIVE CHALLENGE: Pick 5 common nouns (book, tree, house). Add 3 different adjectives to each.',
      'VERB COLLECTION: Write 10 action verbs, then add adverbs to each (run → ran quickly).',
      'SENTENCE BUILDING: Build sentences using all 8 parts of speech. Can you do it in one sentence?',
      'STORY ANALYSIS: Take a paragraph from your favorite book. Count how many of each part of speech appear.',
    ],
    thinkAboutThis:
      'Which part of speech appears most frequently in writing? Why do you think that is? What would happen if we removed all the verbs from a story?',
  },

  quiz: [
    {
      question: 'In the sentence "The clever fox jumped quickly over the lazy dog", which word is an adverb?',
      options: ['clever', 'jumped', 'quickly', 'lazy'],
      correctIndex: 2,
      explanation:
        'Quickly is an adverb because it describes HOW the fox jumped (the verb). Adverbs modify verbs, adjectives, or other adverbs. Clever and lazy are adjectives (describing nouns), and jumped is a verb.',
    },
    {
      question: 'Which of the following is a conjunction?',
      options: ['beautiful', 'because', 'quickly', 'happiness'],
      correctIndex: 1,
      explanation:
        'Because is a conjunction — it joins clauses together (e.g., "I stayed home because it was raining"). Beautiful is an adjective, quickly is an adverb, and happiness is a noun.',
    },
    {
      question: 'What is the function of a preposition?',
      options: [
        'To name a person, place, or thing',
        'To describe an action',
        'To show the relationship between a noun and another word',
        'To express sudden emotion',
      ],
      correctIndex: 2,
      explanation:
        'Prepositions show relationships — usually of place, time, or direction — between a noun and other words. Examples: "in the box", "on the table", "after lunch". They connect nouns to the rest of the sentence.',
    },
  ],

  relatedTopics: [
    { name: 'Tenses', emoji: '⏰', lessonId: 'tenses' },
    { name: 'Sentence Structure', emoji: '🏗️', lessonId: 'sentence-structure' },
    { name: 'Vocabulary Building', emoji: '📖', lessonId: 'vocabulary-building' },
  ],
};

export default partsOfSpeechLesson;
