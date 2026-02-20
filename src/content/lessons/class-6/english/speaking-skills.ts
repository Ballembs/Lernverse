import type { Lesson } from '@/types';

export const speakingSkillsLesson: Lesson = {
  id: 'speaking-skills',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 12: Speaking Skills',
  topic: 'Finding Your Voice',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "What do successful leaders, teachers, and influencers have in common? They can SPEAK powerfully! Speaking isn't just talking — it's connecting, convincing, inspiring. Many brilliant people fail not because of bad ideas but poor communication. The good news? Speaking is a SKILL. Like any skill, it can be learned! Let's find your voice! 🎤✨",
      visual: '🗣️',
      type: 'hook',
      bgGradient: 'from-orange-200 to-red-200',
    },
    {
      text: "Speaking skills include: PRONUNCIATION (saying words correctly), FLUENCY (speaking smoothly without too many pauses), VOCABULARY (using appropriate words), GRAMMAR (correct sentence structure), and CONFIDENCE (speaking without fear). You don't need to be perfect in all — start with confidence and build the rest! 📈",
      visual: '🎯',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "FEAR of speaking is normal — even famous speakers feel nervous! Overcome it: PREPARE (know what you'll say), PRACTICE (rehearse aloud), START SMALL (speak in class, then larger groups), BREATHE (deep breaths calm nerves), FOCUS ON MESSAGE (think about what you're saying, not how you look). Confidence comes from doing! 💪",
      visual: '😰',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "BODY LANGUAGE speaks louder than words! Stand straight, make eye contact (or look at foreheads if nervous), use natural hand gestures, don't fidget. Your voice matters too: speak LOUDLY enough to be heard, CLEARLY without mumbling, at a MODERATE pace (not too fast or slow). PAUSE for effect — silence is powerful! 🧍",
      visual: '👁️',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Types of speaking: FORMAL (presentations, speeches — prepared, structured), INFORMAL (conversations — natural, interactive), DISCUSSION (sharing and responding to ideas), DEBATE (arguing a position). Each needs different skills. In conversations, LISTEN as much as you speak. Ask questions, respond thoughtfully. Communication is two-way! 💬",
      visual: '🎙️',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "In India, we're often shy to speak English — fear of mistakes, accent consciousness. But the world's best speakers weren't born great. APJ Abdul Kalam, Sundar Pichai, Indra Nooyi — all Indian, all powerful speakers! Your accent is fine. Mistakes are learning. Speak MORE, not less. Every conversation is practice. Start today! 🇮🇳🌟",
      visual: '🚀',
      type: 'connection',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
  ],

  whyLearnThis:
    "Speaking skills are essential for academic success (presentations, vivas), career growth (interviews, meetings), and daily life (conversations, negotiations). In every field, those who communicate well rise faster. It's tested in exams and valued in every profession.",

  whereUsedInLife: [
    {
      example: 'Job Interviews',
      description:
        'Your first impression depends on how you speak. Clear, confident speaking wins jobs!',
      icon: '💼',
    },
    {
      example: 'Classroom Participation',
      description:
        'Answering questions, giving presentations, participating in discussions — all need speaking skills.',
      icon: '🏫',
    },
    {
      example: 'Leadership',
      description:
        'Leading a team, motivating others, sharing vision — leaders must speak well.',
      icon: '👑',
    },
    {
      example: 'Daily Conversations',
      description:
        'Making friends, resolving conflicts, expressing needs — everyday life needs good communication.',
      icon: '🤝',
    },
  ],

  value: {
    title: 'Courage to Speak',
    message:
      "Speaking up takes courage — courage to be wrong, to be judged, to be heard. But staying silent means your ideas die unheard. The world needs your thoughts, questions, and voice. Don't wait until you're 'good enough' — speak now and get good by speaking. Your voice matters!",
    action:
      'This week, speak up once in class when you normally wouldn\'t. Ask a question or share an answer. Notice how it feels!',
  },

  practiceAtHome: {
    title: 'Speaking Skills Bootcamp',
    materials: [
      'Mirror for practice',
      'Recording device (phone)',
      'Timer',
      'Topics list for impromptu speaking',
    ],
    steps: [
      'MIRROR PRACTICE: Stand before a mirror. Introduce yourself in 1 minute — name, class, hobbies, dream. Watch your body language.',
      'RECORD & REVIEW: Record yourself speaking for 2 minutes on any topic. Listen back. Note: pace, clarity, filler words (um, like, you know).',
      'READ ALOUD: Read a page from any book aloud daily. Focus on pronunciation, expression, and pauses at punctuation.',
      'IMPROMPTU SPEAKING: Pick a random topic (phone, trees, holidays). Speak for 1 minute without preparation. This builds thinking-while-speaking.',
      'STORYTELLING: Tell a family member about your day in detail. Practice describing events engagingly.',
      'DEBATE PRACTICE: Take a simple topic (School uniforms: good or bad?). Argue BOTH sides for 1 minute each.',
    ],
    thinkAboutThis:
      'Why do some people seem naturally confident when speaking? Is confidence something you\'re born with, or something you develop?',
  },

  quiz: [
    {
      question: 'What is the BEST way to overcome fear of public speaking?',
      options: [
        'Avoid speaking situations completely',
        'Wait until you feel completely confident',
        'Practice speaking in low-stakes situations and gradually increase',
        'Only speak when you know everything perfectly',
      ],
      correctIndex: 2,
      explanation:
        'Confidence comes from experience! Start small — speak in class, to friends, in small groups. Gradually increase stakes. Waiting for confidence before speaking is backwards — speaking creates confidence!',
    },
    {
      question: 'Which is a "filler word" that should be reduced in speaking?',
      options: ['Therefore', 'However', 'Um...', 'Finally'],
      correctIndex: 2,
      explanation:
        '"Um," "uh," "like," "you know," "basically" are filler words — sounds we make while thinking. They reduce clarity and confidence. It\'s better to PAUSE silently than fill space with fillers.',
    },
    {
      question: 'Good body language while speaking includes:',
      options: [
        'Looking down at the floor',
        'Crossing arms and standing stiff',
        'Making eye contact and using natural gestures',
        'Moving around constantly',
      ],
      correctIndex: 2,
      explanation:
        'Good body language: eye contact (shows confidence and connection), natural hand gestures (emphasize points), relaxed but upright posture. Avoid closed body language (crossed arms) or distracting movements.',
    },
  ],

  relatedTopics: [
    { name: 'Vocabulary Building', emoji: '📖', lessonId: 'vocabulary-building' },
    { name: 'Reading Comprehension', emoji: '📚', lessonId: 'reading-comprehension' },
    { name: 'Letter Writing', emoji: '✉️', lessonId: 'letter-writing' },
  ],
};

export default speakingSkillsLesson;
