import type { Lesson } from '@/types';

export const tensesLesson: Lesson = {
  id: 'tenses',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 2: Tenses',
  topic: 'Time Travel Through Grammar',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "What if you could time travel through words? 'I eat' is NOW. 'I ate' is PAST. 'I will eat' is FUTURE. The same action, different times — all controlled by changing the verb! TENSES are like a time machine for language. Master them, and you can describe any moment in history or any dream of the future! ⏰🚀",
      visual: '⏳',
      type: 'hook',
      bgGradient: 'from-purple-200 to-indigo-200',
    },
    {
      text: "There are THREE main tenses: PAST (happened before now), PRESENT (happening now), and FUTURE (will happen later). But each of these has FOUR forms: Simple, Continuous, Perfect, and Perfect Continuous. That makes 12 tenses total! Don't worry — we'll break them down step by step. 📅",
      visual: '🗓️',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "SIMPLE tenses describe facts or habits: 'I play cricket' (present habit), 'I played yesterday' (past fact), 'I will play tomorrow' (future plan). CONTINUOUS tenses show ongoing action: 'I am playing' (now), 'I was playing' (then), 'I will be playing' (later). Notice the '-ing' form! 🏏",
      visual: '▶️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "PERFECT tenses show completed actions with present relevance: 'I have eaten' (done, affects now), 'I had eaten' (done before another past event), 'I will have eaten' (done by a future time). They use 'have/has/had' + past participle. PERFECT CONTINUOUS combines both: 'I have been playing for an hour.' ✅",
      visual: '✓',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Watch for IRREGULAR verbs — they don't follow the normal '-ed' pattern! Go → went → gone. Eat → ate → eaten. See → saw → seen. These must be memorized! Regular verbs are easier: play → played → played. Walk → walked → walked. Most verbs are regular! 📝",
      visual: '⚠️',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "Indians often mix up tenses in English because Hindi works differently. 'I am having two brothers' should be 'I have two brothers' (state, not action). 'I am knowing him' should be 'I know him'. Certain verbs (know, have, love, believe) usually don't take continuous form. Practice makes perfect! 🇮🇳✨",
      visual: '💡',
      type: 'connection',
      bgGradient: 'from-pink-100 to-rose-100',
    },
  ],

  whyLearnThis:
    "Correct tense usage is essential for clear communication. It helps you tell stories, describe experiences, make plans, and write accurately. Tense errors are common in Indian English, so mastering them gives you an advantage in exams, interviews, and professional settings.",

  whereUsedInLife: [
    {
      example: 'Telling Stories',
      description:
        'Stories use past tense: "Once upon a time, there lived a king..." Mixing tenses confuses readers!',
      icon: '📖',
    },
    {
      example: 'Job Interviews',
      description:
        '"I worked at..." (past), "I am currently..." (present), "I want to..." (future). Clear tenses show clarity of thought.',
      icon: '💼',
    },
    {
      example: 'Writing Reports',
      description:
        'News reports, science experiments, and formal reports require consistent, correct tense usage.',
      icon: '📰',
    },
    {
      example: 'Daily Conversation',
      description:
        'Describing your day, making plans, sharing memories — all require different tenses used correctly.',
      icon: '💬',
    },
  ],

  value: {
    title: 'Learn from the Past, Live in the Present, Plan for the Future',
    message:
      "Tenses remind us that time flows in one direction, but our minds can visit any time. We learn from what 'happened', deal with what 'is happening', and prepare for what 'will happen'. The wise person respects all three — not stuck in the past, not only dreaming of the future, but grounded in the present.",
    action:
      'Write three sentences about yourself: one about your past (childhood), one about your present (today), one about your future (dreams). Notice the verb changes!',
  },

  practiceAtHome: {
    title: 'Tense Time Machine',
    materials: [
      'Paper and pen',
      'A diary or journal',
      'Timer for games',
      'News article',
    ],
    steps: [
      'TRANSFORMATION: Take 5 sentences in present tense. Convert each to past and future. Example: "I eat rice" → "I ate rice" → "I will eat rice".',
      'STORY REWRITE: Take a fairy tale paragraph. Rewrite it in present tense as if it is happening right now.',
      "DIARY ENTRY: Write about your day using past tense correctly. Then write tomorrow's plan using future tense.",
      'IRREGULAR VERB DRILL: List 20 irregular verbs with their three forms (present, past, past participle). Test yourself!',
      'ERROR HUNT: Find a paragraph with tense errors (or create one). Correct all the mistakes.',
      'NEWS ANALYSIS: Read a news article. Identify which tenses are used for which purposes.',
    ],
    thinkAboutThis:
      'Why do stories usually use past tense? Why do recipes use present tense ("Add sugar, mix well")? Why do contracts use future tense ("The party shall pay...")?',
  },

  quiz: [
    {
      question: 'Which sentence is in the Present Perfect tense?',
      options: [
        'I am eating lunch.',
        'I ate lunch.',
        'I have eaten lunch.',
        'I will eat lunch.',
      ],
      correctIndex: 2,
      explanation:
        '"I have eaten lunch" is Present Perfect — it shows a past action with present relevance (I\'m not hungry now because I have eaten). "Have/has + past participle" forms the Present Perfect tense.',
    },
    {
      question: 'What is the past tense of "go"?',
      options: ['goed', 'went', 'gone', 'going'],
      correctIndex: 1,
      explanation:
        '"Go" is an irregular verb. Its past tense is "went" (not "goed"). The past participle is "gone" (used with have/has/had). Irregular verbs must be memorized!',
    },
    {
      question: 'Which sentence uses tense INCORRECTLY?',
      options: [
        'She is reading a book right now.',
        'I am knowing the answer.',
        'They will arrive tomorrow.',
        'We watched a movie yesterday.',
      ],
      correctIndex: 1,
      explanation:
        '"I am knowing" is incorrect. "Know" is a stative verb (describes a state, not an action) and doesn\'t usually take the continuous form. The correct form is "I know the answer."',
    },
  ],

  relatedTopics: [
    { name: 'Parts of Speech', emoji: '🏷️', lessonId: 'parts-of-speech' },
    { name: 'Sentence Structure', emoji: '🏗️', lessonId: 'sentence-structure' },
    { name: 'Paragraph Writing', emoji: '📝', lessonId: 'paragraph-writing' },
  ],
};

export default tensesLesson;
