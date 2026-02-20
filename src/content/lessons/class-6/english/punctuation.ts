import type { Lesson } from '@/types';

export const punctuationLesson: Lesson = {
  id: 'punctuation',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 4: Punctuation',
  topic: 'The Traffic Signals of Writing',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "\"Let's eat grandma!\" vs \"Let's eat, grandma!\" — One comma is the difference between dinner plans and cannibalism! 😱 Punctuation marks are tiny but POWERFUL. They're like traffic signals for readers — telling them when to stop, pause, get excited, or ask a question. Without them, writing becomes a dangerous highway! 🚦",
      visual: '❗',
      type: 'hook',
      bgGradient: 'from-red-200 to-orange-200',
    },
    {
      text: "The PERIOD (.) is a full stop — use it at the end of statements and commands. The QUESTION MARK (?) ends questions. The EXCLAMATION MARK (!) shows strong emotion, surprise, or commands. 'I love ice cream.' 'Do you love ice cream?' 'I LOVE ice cream!' — Same words, different meanings! 🛑❓❗",
      visual: '⏹️',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "The COMMA (,) is the most used — and most misused — punctuation. Use it to: separate items in a list (apples, oranges, and bananas), after introductory words (However, we tried), before conjunctions joining sentences (I came, but he left), and around extra information (My friend, who lives nearby, came). 📋",
      visual: ',',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "The APOSTROPHE (') shows: possession (Ram's book = the book of Ram) or contraction (don't = do not, it's = it is). Be careful: 'its' (no apostrophe) means 'belonging to it', while 'it's' means 'it is'. QUOTATION MARKS (\" \") enclose exact words someone said: She said, \"I'll come tomorrow.\" 📣",
      visual: '\"',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "COLON (:) introduces lists or explanations: I need three things: pen, paper, and patience. SEMICOLON (;) joins related sentences: I love reading; my brother prefers games. HYPHEN (-) joins words: well-known, six-year-old. These are less common but important for advanced writing! ➡️",
      visual: ':',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Remember: punctuation isn't decoration — it's essential for meaning! Famous example: 'A woman, without her man, is nothing' vs 'A woman: without her, man is nothing.' Same words, opposite meanings! Master punctuation, master meaning. Your readers will thank you! ✨📝",
      visual: '💡',
      type: 'connection',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
  ],

  whyLearnThis:
    "Correct punctuation prevents misunderstandings, makes your writing professional, and helps readers follow your thoughts. In exams, social media, and professional settings, good punctuation shows attention to detail and respect for your readers.",

  whereUsedInLife: [
    {
      example: 'Text Messages & Social Media',
      description:
        'Even in casual writing, punctuation changes tone. "Thanks." feels different from "Thanks!" or "Thanks..."',
      icon: '📱',
    },
    {
      example: 'Formal Writing',
      description:
        'Emails, applications, and official documents require proper punctuation. Errors look unprofessional.',
      icon: '📧',
    },
    {
      example: 'Legal Documents',
      description:
        'One misplaced comma in a contract can change legal meaning — costing millions! Punctuation matters in law.',
      icon: '⚖️',
    },
    {
      example: 'Creative Writing',
      description:
        'Writers use punctuation for effect: short sentences. Impact! Long flowing sentences create a different rhythm...',
      icon: '✍️',
    },
  ],

  value: {
    title: 'Small Things Matter',
    message:
      "A tiny comma can change the entire meaning of a sentence. In life too, small actions create big impacts. A small kindness, a brief 'thank you', a moment of attention — these 'punctuation marks' of life make our communication with others clear and meaningful. Never underestimate the power of small things.",
    action:
      'Today, pay attention to small courtesies — saying please, thank you, excuse me. Notice how these small \"punctuation marks\" change interactions.',
  },

  practiceAtHome: {
    title: 'Punctuation Police Academy',
    materials: [
      'Newspaper or book excerpt',
      'Red pen for corrections',
      'Paper for practice',
      'Text messages or emails to analyze',
    ],
    steps: [
      'PUNCTUATION HUNT: In a paragraph, identify and list every punctuation mark. How many periods? Commas? Why each one?',
      'COMMA DRILL: Write 5 sentences, each using commas differently: list, conjunction, introductory phrase, extra information.',
      'APOSTROPHE PRACTICE: Write possessives for: the book belonging to Priya, the toys of the children, the car of my parents.',
      'QUOTATION EXERCISE: Write a short dialogue between two friends. Use quotation marks correctly.',
      'FIX THE MESS: Take a paragraph with removed punctuation. Add it back correctly.',
      'MEANING CHANGE: Find or create 3 pairs of sentences where punctuation changes the meaning.',
    ],
    thinkAboutThis:
      'Texting often drops punctuation. Is this a problem? When does punctuation matter most? When can it be relaxed?',
  },

  quiz: [
    {
      question: 'Which sentence uses the apostrophe CORRECTLY?',
      options: [
        "The dog wagged it's tail.",
        'Its a beautiful day.',
        "The children's toys were scattered.",
        "The tree's are tall.",
      ],
      correctIndex: 2,
      explanation:
        "\"The children's toys\" correctly shows possession — the toys belonging to the children. \"It's\" means \"it is\" (not possession), and \"trees\" doesn't need an apostrophe for plural.",
    },
    {
      question: 'Where should the comma go in this sentence? "After eating the dog took a nap."',
      options: [
        'After eating the dog, took a nap.',
        'After eating, the dog took a nap.',
        'After, eating the dog took a nap.',
        'No comma needed.',
      ],
      correctIndex: 1,
      explanation:
        '"After eating, the dog took a nap" is correct. The comma after the introductory phrase "After eating" prevents the confusing reading that someone ate the dog!',
    },
    {
      question: 'What is the correct punctuation for a question?',
      options: [
        'Where are you going.',
        'Where are you going!',
        'Where are you going?',
        'Where, are you going',
      ],
      correctIndex: 2,
      explanation:
        'Questions always end with a question mark (?). "Where are you going?" asks for information. The question mark signals to the reader that this is an interrogative sentence.',
    },
  ],

  relatedTopics: [
    { name: 'Sentence Structure', emoji: '🏗️', lessonId: 'sentence-structure' },
    { name: 'Paragraph Writing', emoji: '📝', lessonId: 'paragraph-writing' },
    { name: 'Letter Writing', emoji: '✉️', lessonId: 'letter-writing' },
  ],
};

export default punctuationLesson;
