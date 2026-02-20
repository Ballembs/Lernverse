import type { Lesson } from '@/types';

export const sentenceStructureLesson: Lesson = {
  id: 'sentence-structure',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 3: Sentence Structure',
  topic: 'Building Powerful Sentences',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "\"Dog the chased cat the.\" — Confused? Now try: \"The dog chased the cat.\" — Clear! WORD ORDER matters in English. Unlike Hindi, where you can shuffle words more freely, English has strict rules about sentence structure. Learn these rules, and you'll write sentences that are clear, powerful, and impossible to misunderstand! 🏗️📝",
      visual: '🔤',
      type: 'hook',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
    {
      text: "Every sentence has two essential parts: SUBJECT (who or what the sentence is about) and PREDICATE (what the subject does or is). In 'The tall boy runs fast', 'The tall boy' is the subject, 'runs fast' is the predicate. The predicate always contains the verb! 🎯",
      visual: '⚖️',
      type: 'reveal',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "English follows SVO order: Subject → Verb → Object. 'Priya (S) reads (V) books (O).' Hindi often follows SOV: 'Priya (S) kitab (O) padhti hai (V).' This is why Indians sometimes say 'I movie watched' instead of 'I watched a movie.' Always check your word order! 🔄",
      visual: '📊',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "TYPES OF SENTENCES by purpose: DECLARATIVE states a fact (ends with period). INTERROGATIVE asks a question (ends with ?). IMPERATIVE gives a command (ends with . or !). EXCLAMATORY expresses strong emotion (ends with !). 'You are smart.' 'Are you smart?' 'Be smart!' 'How smart you are!' 💬",
      visual: '❓❗',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "TYPES by structure: SIMPLE sentences have one subject-predicate pair. COMPOUND sentences join two simple sentences with conjunctions (and, but, or). COMPLEX sentences have a main clause and dependent clause. 'I came, I saw, I conquered' — three simple sentences joined! 🏛️",
      visual: '🔗',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "Great writers vary their sentence length: short sentences create impact. Longer sentences, with their flowing clauses and descriptive phrases, create rhythm and complexity. Mix them! One-word sentence? Powerful. A sentence that goes on and on without variation? Boring. Master structure, master writing! ✍️✨",
      visual: '📚',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Correct sentence structure is the foundation of clear communication. It prevents misunderstandings, makes your writing professional, and helps you score well in exams. Understanding structure also helps you learn other languages more easily.",

  whereUsedInLife: [
    {
      example: 'Clear Communication',
      description:
        'Properly structured sentences prevent confusion. "Let\'s eat, Grandma!" vs "Let\'s eat Grandma!" — structure saves lives!',
      icon: '💬',
    },
    {
      example: 'Academic Writing',
      description:
        'Essays, reports, and research papers require well-structured sentences to convey complex ideas clearly.',
      icon: '📝',
    },
    {
      example: 'Professional Emails',
      description:
        'In the workplace, clear sentence structure shows professionalism and ensures your message is understood.',
      icon: '📧',
    },
    {
      example: 'Storytelling',
      description:
        'Great stories use varied sentence structures to create rhythm, tension, and emotional impact.',
      icon: '📖',
    },
  ],

  value: {
    title: 'Structure Creates Freedom',
    message:
      "It might seem like rules limit creativity, but actually the opposite is true. Once you master sentence structure, you're free to express any idea clearly. A house needs a strong foundation before you can decorate it. Master the structure, then play with it — that's how great writers work.",
    action:
      'Read a paragraph from your favorite author. Notice how they vary sentence lengths. Count: how many short sentences? How many long ones? What effect does this create?',
  },

  practiceAtHome: {
    title: 'Sentence Construction Workshop',
    materials: [
      'Paper and pen',
      'Newspaper or magazine',
      'Colored pencils for marking',
      'Your favorite book',
    ],
    steps: [
      'IDENTIFY PARTS: In 5 sentences, mark the Subject in one color and Predicate in another. Find the verb in each predicate.',
      'SENTENCE TYPES: Write one example each of declarative, interrogative, imperative, and exclamatory sentences about your school.',
      'SIMPLE TO COMPOUND: Take 3 pairs of simple sentences. Join each pair with a conjunction (and, but, or, so).',
      'WORD ORDER FIX: Rearrange these jumbled words into correct sentences: "quickly / ran / the boy / home".',
      'LENGTH VARIATION: Write a 3-word sentence, a 10-word sentence, and a 20-word sentence about the same topic.',
      'ANALYZE WRITING: Take a paragraph from a newspaper. Count simple, compound, and complex sentences.',
    ],
    thinkAboutThis:
      'Why do advertisements often use short sentences? Why do legal documents use long, complex sentences? What does sentence structure communicate beyond the words themselves?',
  },

  quiz: [
    {
      question: 'What is the correct Subject-Verb-Object order for: "The ball kicked the boy"?',
      options: [
        'The sentence is already correct',
        'The boy kicked the ball',
        'Kicked the boy the ball',
        'The ball the boy kicked',
      ],
      correctIndex: 1,
      explanation:
        '"The ball kicked the boy" suggests the ball did the kicking! In English SVO order, the subject performs the action on the object. "The boy kicked the ball" makes the boy the subject (doer) and ball the object (receiver).',
    },
    {
      question: 'Which sentence is IMPERATIVE?',
      options: [
        'Where is the library?',
        'The library is closed.',
        'Please return the books.',
        'What a beautiful library!',
      ],
      correctIndex: 2,
      explanation:
        '"Please return the books" is imperative — it gives a command or request. The subject "you" is implied. Imperative sentences tell someone to do something.',
    },
    {
      question: 'In the sentence "The cat sat on the mat", what is the predicate?',
      options: [
        'The cat',
        'sat on the mat',
        'the mat',
        'on the mat',
      ],
      correctIndex: 1,
      explanation:
        'The predicate is everything that says something about the subject. "The cat" is the subject; "sat on the mat" (including the verb "sat") is the predicate — it tells what the cat did.',
    },
  ],

  relatedTopics: [
    { name: 'Parts of Speech', emoji: '🏷️', lessonId: 'parts-of-speech' },
    { name: 'Punctuation', emoji: '❗', lessonId: 'punctuation' },
    { name: 'Paragraph Writing', emoji: '📝', lessonId: 'paragraph-writing' },
  ],
};

export default sentenceStructureLesson;
