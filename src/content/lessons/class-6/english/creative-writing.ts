import type { Lesson } from '@/types';

export const creativeWritingLesson: Lesson = {
  id: 'creative-writing',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 11: Creative Writing',
  topic: 'Unleashing Your Imagination',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "J.K. Rowling was a struggling single mother when she imagined a boy wizard on a train. R.K. Narayan created an entire town (Malgudi) from imagination. Every story, poem, and film began as words on paper. YOU have stories inside you too — waiting to be written! Creative writing is giving your imagination a voice. Let's unlock it! ✨📖",
      visual: '🪄',
      type: 'hook',
      bgGradient: 'from-purple-200 to-pink-200',
    },
    {
      text: "Creative writing includes: SHORT STORIES (fiction with characters, plot, conflict), POETRY (rhythmic, emotional expression), PERSONAL NARRATIVES (true stories from your life), DESCRIPTIVE PIECES (painting pictures with words). Unlike formal writing, creative writing lets you break rules, experiment, and express your unique voice! 🎨",
      visual: '📚',
      type: 'reveal',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
    {
      text: "START with ideas! Ideas come from: WHAT IF questions ('What if animals could talk?'), OBSERVATIONS (interesting people, places), MEMORIES (your experiences), EMOTIONS (feelings you want to express), PROMPTS (given starting points). Keep an IDEA NOTEBOOK — write down interesting thoughts, overheard conversations, dreams! 💡",
      visual: '🗒️',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "SHOW, DON'T TELL is the golden rule! Don't write 'Ravi was nervous.' SHOW it: 'Ravi's hands trembled. He kept glancing at the door, his foot tapping an anxious rhythm.' Use sensory details — what characters see, hear, smell, taste, touch. Make readers EXPERIENCE the story, not just read about it! 🎭",
      visual: '👁️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "DIALOGUE brings characters alive! Good dialogue: sounds natural ('I dunno' not always 'I do not know'), reveals character (how someone speaks shows who they are), moves plot forward. Use dialogue tags (said, asked, whispered) and actions ('No!' She slammed the book). Practice by listening to real conversations! 💬",
      visual: '🗣️',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "India has a tradition of storytelling — from grandmother's tales to Bollywood! Premchand, Ruskin Bond, Sudha Murty — all started by writing small pieces. The secret? WRITE REGULARLY. Even 10 minutes daily. Don't aim for perfection — aim for expression. Every published author has written pages of 'bad' writing. Start writing today! 🇮🇳✍️",
      visual: '⭐',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Creative writing develops imagination, emotional intelligence, and self-expression. It's tested in exams (story writing, essay writing) but more importantly, it helps you process experiences, understand others' perspectives, and communicate powerfully. Many successful people write regularly!",

  whereUsedInLife: [
    {
      example: 'School & Exams',
      description:
        'Story writing, essay writing, and picture-based writing are common exam questions.',
      icon: '📝',
    },
    {
      example: 'Personal Expression',
      description:
        'Journals, blogs, social media — creative writing helps express thoughts and feelings.',
      icon: '💭',
    },
    {
      example: 'Career Opportunities',
      description:
        'Content writing, journalism, advertising, screenwriting — many careers need creative writers.',
      icon: '💼',
    },
    {
      example: 'Communication Skills',
      description:
        'Storytelling ability helps in presentations, pitches, and making any communication engaging.',
      icon: '🎤',
    },
  ],

  value: {
    title: 'Finding Your Voice',
    message:
      "Everyone has a unique way of seeing the world — that's your 'voice.' Creative writing helps you discover and express it. Whether you become a professional writer or not, knowing how to tell your story is powerful. In job interviews, relationships, and life, those who can tell compelling stories connect better.",
    action:
      'Write for 10 minutes about a small moment from today — breakfast, a conversation, something you saw. Focus on details and feelings.',
  },

  practiceAtHome: {
    title: 'Creative Writing Lab',
    materials: [
      'A dedicated writing notebook',
      'Story starters/prompts',
      'Timer for timed writing',
      'Favorite books for inspiration',
    ],
    steps: [
      'FREEWRITING: Set timer for 10 minutes. Write continuously without stopping to think or correct. Just let words flow. Review later.',
      'SHOW DON\'T TELL: Rewrite these by SHOWING: "She was happy." "The room was messy." "He was old."',
      'DIALOGUE PRACTICE: Write a conversation between two friends arguing about which sport is best. Show their personalities through speech.',
      'STORY FROM PROMPT: "The old letter fell from the book..." — Continue this story for one page.',
      'DESCRIBE A PLACE: Describe your classroom using all five senses. Make readers feel they are there.',
      'CHARACTER SKETCH: Create a character — name, age, appearance, quirks, secret dream, biggest fear. Then write a short scene with them.',
    ],
    thinkAboutThis:
      'What makes some stories unforgettable while others are quickly forgotten? What do your favorite stories have in common?',
  },

  quiz: [
    {
      question: 'Which is an example of "SHOW, don\'t tell"?',
      options: [
        'Meera was very angry.',
        'Meera clenched her fists, her jaw tight, eyes blazing.',
        'Meera felt angry at her brother.',
        'Meera was the angriest she had ever been.',
      ],
      correctIndex: 1,
      explanation:
        '"Meera clenched her fists, her jaw tight, eyes blazing" SHOWS anger through physical actions and details. The reader SEES the anger rather than being told about it. This is more powerful and engaging!',
    },
    {
      question: 'What is the purpose of an "Idea Notebook"?',
      options: [
        'To write final drafts of stories',
        'To collect interesting observations, thoughts, and potential story ideas',
        'To practice handwriting',
        'To copy from other books',
      ],
      correctIndex: 1,
      explanation:
        'An Idea Notebook is for collecting raw material — interesting observations, overheard conversations, "what if" questions, dreams, emotions. These become seeds for future creative writing.',
    },
    {
      question: 'Good dialogue should:',
      options: [
        'Always use perfect grammar',
        'Be exactly like textbook English',
        'Sound natural and reveal character',
        'Be as long as possible',
      ],
      correctIndex: 2,
      explanation:
        'Good dialogue sounds like real people talking (with natural contractions, interruptions) and reveals character — showing personality through how someone speaks. It doesn\'t need perfect grammar if imperfect speech fits the character.',
    },
  ],

  relatedTopics: [
    { name: 'Story Elements', emoji: '📚', lessonId: 'story-elements' },
    { name: 'Poetry Appreciation', emoji: '🎭', lessonId: 'poetry-appreciation' },
    { name: 'Vocabulary Building', emoji: '📖', lessonId: 'vocabulary-building' },
  ],
};

export default creativeWritingLesson;
