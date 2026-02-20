import type { Lesson } from '@/types';

export const readingComprehensionLesson: Lesson = {
  id: 'reading-comprehension',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 5: Reading Comprehension',
  topic: 'Becoming a Reading Detective',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "Reading isn't just seeing words — it's solving a mystery! Every text hides clues about its meaning, the author's purpose, and ideas between the lines. A good reader is like Sherlock Holmes 🔍 — observing details others miss, connecting dots, and drawing conclusions. Let's train you to become a Reading Detective! 📖🕵️",
      visual: '🔎',
      type: 'hook',
      bgGradient: 'from-amber-200 to-yellow-200',
    },
    {
      text: "Reading has LEVELS: LITERAL (what's directly stated), INFERENTIAL (what's implied but not said), and EVALUATIVE (judging the text). 'The boy was crying' is literal. 'The boy was sad' is an inference. 'This is a touching scene' is evaluation. Most comprehension questions test inference — reading between the lines! 📚",
      visual: '📊',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "BEFORE reading: Preview! Check the title, headings, pictures, first and last paragraphs. Ask yourself: What might this be about? What do I already know? DURING reading: Underline key points, note questions, connect to what you know. AFTER reading: Summarize, reflect, answer questions. This is ACTIVE reading! 🧠",
      visual: '👀',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "KEY SKILLS: Finding MAIN IDEA (what's the central message?), identifying SUPPORTING DETAILS (what proves the main idea?), understanding VOCABULARY from context (guess unknown words from surrounding text), and recognizing AUTHOR'S PURPOSE (to inform, persuade, entertain, or express?). 🎯",
      visual: '🎓',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "INFERENCE is the superpower! The text says: 'Ravi looked at the dark clouds and hurried home.' We INFER: It might rain, Ravi doesn't want to get wet, the weather is changing. None of this is stated — we figured it out! Authors expect readers to make inferences. It makes reading interactive! 💭",
      visual: '💡',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "India has a rich tradition of storytelling — Panchatantra, Jataka tales, and regional folk stories. These stories often require inference to understand their morals. When you read any text — exam passages, news articles, or novels — use these detective skills. Reading well opens every door: education, career, and lifelong learning! 🇮🇳📖",
      visual: '🚪',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Reading comprehension is tested in every exam, from school tests to competitive exams like UPSC! It's also essential for learning any subject, understanding news, and succeeding in any career. Strong readers become strong learners.",

  whereUsedInLife: [
    {
      example: 'Academic Success',
      description:
        'Every subject requires reading textbooks, understanding questions, and extracting information. Better reading = better grades!',
      icon: '🎓',
    },
    {
      example: 'Competitive Exams',
      description:
        'UPSC, CAT, banking exams — all have comprehension passages. This skill is heavily tested in every major exam.',
      icon: '📝',
    },
    {
      example: 'Daily Life',
      description:
        'Reading contracts, medicine labels, instruction manuals, news articles — comprehension is needed everywhere!',
      icon: '📄',
    },
    {
      example: 'Professional Work',
      description:
        'Emails, reports, legal documents — professionals must quickly comprehend written information.',
      icon: '💼',
    },
  ],

  value: {
    title: 'Understanding Before Reacting',
    message:
      "A good reader doesn't just skim and react — they understand deeply before forming opinions. In life too, understanding before judging leads to wisdom. Whether reading a text or 'reading' a situation, take time to comprehend fully. Misunderstanding causes most conflicts.",
    action:
      "Next time you read something that triggers a strong reaction, pause. Re-read it. Are you understanding what's actually said, or what you assume is said?",
  },

  practiceAtHome: {
    title: 'Reading Detective Training',
    materials: [
      'A newspaper article',
      'Your English textbook',
      'Pencil for annotation',
      'A short story or passage',
    ],
    steps: [
      'PREVIEW: Before reading a passage, look at title, headings, first/last lines. Write 3 predictions about content.',
      'MAIN IDEA: Read a paragraph. Write ONE sentence capturing the main idea. Check: Does every other sentence support this?',
      'INFERENCE PRACTICE: Read: "The room was dark. The cake had candles. Everyone hid behind the sofa." What event is happening? How do you know?',
      'VOCABULARY IN CONTEXT: Find 5 unfamiliar words in any text. Before using dictionary, guess meanings from context.',
      'QUESTION CREATION: After reading a passage, write 5 questions — some literal, some inferential.',
      'SUMMARY CHALLENGE: Read a page-long text. Summarize it in exactly 3 sentences.',
    ],
    thinkAboutThis:
      'Why do different people interpret the same text differently? Is there always one "correct" meaning, or can texts have multiple valid interpretations?',
  },

  quiz: [
    {
      question: 'Read: "Sunita stared at the clock, tapping her foot. The platform was getting crowded." What can you INFER?',
      options: [
        'Sunita is at a train/metro station waiting for something delayed',
        'Sunita is in a clock shop',
        'Sunita is late for school',
        'Sunita enjoys watching clocks',
      ],
      correctIndex: 0,
      explanation:
        "The details \"platform\" and \"crowded\" suggest a station. Staring at the clock and tapping feet suggest impatient waiting. We INFER she's waiting for a delayed train/metro. This isn't stated directly — we figured it out!",
    },
    {
      question: 'What is the MAIN IDEA of a paragraph?',
      options: [
        'The first sentence always',
        'The central message that all other sentences support',
        'The longest sentence',
        'Any interesting detail',
      ],
      correctIndex: 1,
      explanation:
        "The main idea is the central point — the one message the paragraph is about. All other sentences (supporting details) explain, prove, or develop this main idea. It's not always the first sentence!",
    },
    {
      question: 'If a text says "The chef slammed the pot down and stormed out", what is the author\'s purpose?',
      options: [
        'To inform about cooking techniques',
        'To suggest the chef is angry or frustrated',
        'To persuade you to buy pots',
        'To explain how to store pots',
      ],
      correctIndex: 1,
      explanation:
        "The words \"slammed\" and \"stormed out\" suggest strong negative emotion — anger or frustration. The author is showing (not telling) the chef's feelings through actions. This is inferential reading!",
    },
  ],

  relatedTopics: [
    { name: 'Vocabulary Building', emoji: '📖', lessonId: 'vocabulary-building' },
    { name: 'Story Elements', emoji: '📚', lessonId: 'story-elements' },
    { name: 'Poetry Appreciation', emoji: '🎭', lessonId: 'poetry-appreciation' },
  ],
};

export default readingComprehensionLesson;
