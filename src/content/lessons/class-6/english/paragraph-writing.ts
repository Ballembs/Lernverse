import type { Lesson } from '@/types';

export const paragraphWritingLesson: Lesson = {
  id: 'paragraph-writing',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 9: Paragraph Writing',
  topic: 'Building Blocks of Ideas',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "If sentences are bricks, paragraphs are ROOMS! Each room has ONE purpose — bedroom for sleeping, kitchen for cooking. A paragraph has ONE main idea, fully developed. Master paragraphs, and you can build anything — essays, stories, reports, even books! Let's become architects of ideas! 🏗️📝",
      visual: '🧱',
      type: 'hook',
      bgGradient: 'from-amber-200 to-orange-200',
    },
    {
      text: "A paragraph has three parts: TOPIC SENTENCE (tells the main idea — usually first), BODY SENTENCES (explain, support, give examples), and CONCLUDING SENTENCE (wraps up). Think of it as a sandwich: topic sentence is the top bread, supporting details are the filling, conclusion is the bottom bread! 🥪",
      visual: '📊',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "UNITY means all sentences support ONE main idea. If your paragraph is about 'benefits of exercise', don't suddenly discuss your favorite food! COHERENCE means sentences flow smoothly using transition words: First, Next, However, Therefore, Finally. These are the glue that holds ideas together! 🔗",
      visual: '🎯',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "DEVELOPMENT is making your paragraph rich and complete. Don't just say 'Exercise is good.' Tell HOW (improves heart health), give EXAMPLES (morning walks, yoga), add DETAILS (even 30 minutes daily helps). Thin paragraphs feel incomplete — develop your ideas fully! 📈",
      visual: '💪',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Types of paragraphs: DESCRIPTIVE (paints a picture — 'The old banyan tree stood...'), NARRATIVE (tells a story — 'One day, I found...'), EXPOSITORY (explains — 'Photosynthesis is...'), PERSUASIVE (convinces — 'We should protect tigers because...'). Each exam question hints at which type it wants! ✍️",
      visual: '📚',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "Indian students often write long, wandering paragraphs. Remember: one paragraph = one idea. If you have three points, write three paragraphs! In exams, clear paragraphs score better than rambling ones. Practice the PEEL method: Point, Evidence, Explain, Link. Your writing will transform! 🇮🇳✨",
      visual: '⭐',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Paragraph writing is the foundation of all academic writing — essays, answers, reports. Every exam tests your ability to express ideas clearly in paragraphs. Good paragraphs also help in professional life: emails, proposals, and reports all require well-structured paragraphs.",

  whereUsedInLife: [
    {
      example: 'Exam Answers',
      description:
        'Long answer questions require multiple well-organized paragraphs. Better paragraphs mean better marks!',
      icon: '📝',
    },
    {
      example: 'Essays & Reports',
      description:
        'School projects, college applications, work reports — all are built from paragraphs.',
      icon: '📄',
    },
    {
      example: 'Professional Emails',
      description:
        'Clear, well-organized paragraphs make professional communication effective.',
      icon: '📧',
    },
    {
      example: 'Blog & Social Posts',
      description:
        'Even online content uses paragraph principles — chunked information is easier to read.',
      icon: '💻',
    },
  ],

  value: {
    title: 'Organizing Your Thoughts',
    message:
      "Writing organized paragraphs isn't just about writing — it's about THINKING clearly. When you structure ideas on paper, you're training your mind to think logically. Clear writers are clear thinkers. This skill transfers to problem-solving, explaining concepts, and communicating in any field.",
    action:
      'Take any topic (your hobby, favorite festival). Write about it with NO structure. Then rewrite using proper paragraph structure. See the difference!',
  },

  practiceAtHome: {
    title: 'Paragraph Building Workshop',
    materials: [
      'Notebook for practice',
      'Sample paragraphs to analyze',
      'Timer for timed writing',
      'Checklist for self-review',
    ],
    steps: [
      'TOPIC SENTENCE PRACTICE: Given these topics — Morning Routine, My Best Friend, Benefits of Reading — write just the topic sentence for each.',
      'SANDWICH METHOD: Pick one topic. Write topic sentence, 3 supporting sentences, and concluding sentence. Check: Does every sentence support the main idea?',
      'TRANSITION WORDS: Rewrite this choppy paragraph using transitions: "I wake up. I brush my teeth. I eat breakfast. I go to school."',
      'PEEL METHOD: Write a paragraph using PEEL — Point (topic sentence), Evidence (fact/example), Explain (why it matters), Link (connect back to main idea).',
      'PARAGRAPH TYPES: Write 4 short paragraphs on "Trees" — one descriptive, one narrative, one expository, one persuasive.',
      'TIMED PRACTICE: Set 10 minutes. Write a complete paragraph on any topic. Review for unity, coherence, and development.',
    ],
    thinkAboutThis:
      'Why do we organize ideas into paragraphs rather than writing everything in one long block? How does chunking help readers?',
  },

  quiz: [
    {
      question: 'What should a topic sentence do?',
      options: [
        'Give all the details of the paragraph',
        'State the main idea of the paragraph',
        'Conclude the paragraph',
        'List examples',
      ],
      correctIndex: 1,
      explanation:
        'The topic sentence states the main idea — it tells the reader what the paragraph will be about. Supporting sentences then develop this idea with details, examples, and explanations.',
    },
    {
      question: 'Which word is a TRANSITION word that shows contrast?',
      options: ['Therefore', 'However', 'Also', 'First'],
      correctIndex: 1,
      explanation:
        '"However" shows contrast — it signals that the next idea is different from or opposite to the previous one. "Therefore" shows result, "Also" shows addition, "First" shows sequence.',
    },
    {
      question:
        'A paragraph about "My Summer Vacation" suddenly discusses "How Planes Fly." This breaks:',
      options: ['Coherence', 'Unity', 'Development', 'Grammar'],
      correctIndex: 1,
      explanation:
        'This breaks UNITY — all sentences should support ONE main idea. How planes fly is unrelated to describing your vacation experience. Stick to one topic per paragraph!',
    },
  ],

  relatedTopics: [
    { name: 'Sentence Structure', emoji: '🏗️', lessonId: 'sentence-structure' },
    { name: 'Letter Writing', emoji: '✉️', lessonId: 'letter-writing' },
    { name: 'Creative Writing', emoji: '✍️', lessonId: 'creative-writing' },
  ],
};

export default paragraphWritingLesson;
