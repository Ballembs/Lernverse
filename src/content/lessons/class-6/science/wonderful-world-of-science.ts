import type { Lesson } from '@/types';

export const wonderfulWorldOfScienceLesson: Lesson = {
  id: 'wonderful-world-of-science',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 1: The Wonderful World of Science',
  topic: 'The Detective Inside You',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '15 mins',

  story: [
    {
      text: "Close your eyes and think about yesterday. Did you wonder why the sky turned orange at sunset? Did you ask why your milk got a skin on top when Amma heated it? Did you notice the ants walking in a perfect line? Congratulations — you're already a scientist! 🔍",
      visual: '🤔',
      type: 'hook',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "Science isn't just about labs and white coats. Science is curiosity in action. Every time you ask 'Why?' or 'How?' or 'What if?' — you're doing what scientists do. The only difference? Scientists write down their questions and try to find answers! 📝",
      visual: '✨',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "Here's how a scientist thinks: OBSERVE something interesting → ASK a question about it → GUESS what the answer might be (this is called a hypothesis) → TEST your guess with an experiment → RECORD what happens → THINK about what it means. This is called the Scientific Method! 🧪",
      visual: '🔬',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Let's try it! OBSERVE: When you put sugar in water and stir, it disappears. ASK: Where did the sugar go? GUESS: Maybe it broke into tiny pieces we can't see. TEST: Taste the water — it's sweet! CONCLUDE: The sugar is still there, just dissolved! You just did science! 🎉",
      visual: '🧫',
      type: 'explain',
      bgGradient: 'from-emerald-100 to-teal-100',
    },
    {
      text: "Ancient Indian scientists used this same method thousands of years ago. Aryabhata observed the sky and calculated Earth's rotation. Sushruta observed the human body and wrote about surgery. Charaka observed plants and created Ayurveda. Curiosity has always been India's strength! 🇮🇳",
      visual: '📚',
      type: 'explain',
      bgGradient: 'from-orange-100 to-red-100',
    },
    {
      text: "So the next time someone asks 'What do you want to be when you grow up?' — know this: you're already a scientist. The wonder you feel when you see a rainbow, the questions you ask about thunderstorms, the experiments you accidentally do in the kitchen — that's science! Keep asking. Keep wondering. Keep discovering. 🌟",
      visual: '🚀',
      type: 'connection',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
  ],

  whyLearnThis:
    "The scientific method is how humans solve problems — from curing diseases to building rockets. When you learn to think like a scientist, you learn to separate fact from fiction, to test ideas instead of just believing them, and to find answers nobody has found before. This skill will help you in every subject and every job!",

  whereUsedInLife: [
    {
      example: 'Doctors Diagnosing Illness',
      description:
        'When you feel unwell, doctors observe your symptoms, hypothesize what might be wrong, and test with check-ups — just like the scientific method!',
      icon: '👨‍⚕️',
    },
    {
      example: 'Cooking in the Kitchen',
      description:
        'When Amma adjusts salt or spices, she observes, experiments, and concludes — cooking is everyday science!',
      icon: '🍳',
    },
    {
      example: 'Farmers and Weather',
      description:
        'Farmers observe clouds, wind, and bird behavior to predict rain. Traditional knowledge meets scientific thinking!',
      icon: '🌾',
    },
    {
      example: 'ISRO Scientists',
      description:
        'Chandrayaan missions to the Moon started with questions, hypotheses, experiments, and careful observations — the same method you just learned!',
      icon: '🛰️',
    },
  ],

  value: {
    title: 'The Courage to Question',
    message:
      "Being a good scientist means having the courage to ask questions — even questions that others think are silly. Many great discoveries came from simple questions that children asked. Never stop asking 'Why?' — your curiosity could change the world.",
    action:
      "This week, write down 3 'Why' questions about things you observe at home or school. Don't look up the answers — try to guess first, then investigate!",
  },

  practiceAtHome: {
    title: 'The Dissolving Detective',
    materials: [
      '3 glasses of water (same amount in each)',
      'Sugar (1 spoon)',
      'Salt (1 spoon)',
      'Sand or soil (1 spoon)',
      'A spoon for stirring',
    ],
    steps: [
      'OBSERVE: Look at the three substances — sugar, salt, and sand. What do you notice about them?',
      'ASK: Which of these will disappear (dissolve) when put in water?',
      'GUESS: Write down your hypothesis before testing!',
      'TEST: Put one substance in each glass. Stir each for 30 seconds.',
      'RECORD: Which ones dissolved? Which one did not?',
      'CONCLUDE: What do sugar and salt have in common that sand does not?',
    ],
    thinkAboutThis:
      "If sugar dissolves in water, is it gone? How could you prove the sugar is still there even though you can't see it?",
  },

  quiz: [
    {
      question: 'What is the first step of the scientific method?',
      options: [
        'Write down your conclusion',
        'Observe something interesting and ask a question',
        'Tell everyone your answer',
        'Read a textbook',
      ],
      correctIndex: 1,
      explanation:
        'Science always starts with observation and curiosity. You notice something interesting and ask a question about it — that\'s the first step!',
    },
    {
      question: 'What is a "hypothesis"?',
      options: [
        'The final answer to a question',
        'A wild guess with no thinking',
        "An educated guess that you can test",
        'A type of science equipment',
      ],
      correctIndex: 2,
      explanation:
        "A hypothesis is an educated guess — it's based on what you already know, and it's something you can test to see if it's right or wrong.",
    },
    {
      question: 'Why do scientists write down their observations?',
      options: [
        "Because their teachers tell them to",
        'To remember exactly what happened and share it with others',
        'Because writing is fun',
        'To fill up notebooks',
      ],
      correctIndex: 1,
      explanation:
        "Recording observations helps scientists remember exactly what happened, find patterns, and share their discoveries with others. It's how scientific knowledge grows!",
    },
  ],

  relatedTopics: [
    { name: 'Measurement', emoji: '📏', lessonId: 'measurement-of-length' },
    { name: 'Materials Around Us', emoji: '🧱', lessonId: 'materials-around-us' },
    { name: 'Ancient Indian Science', emoji: '🇮🇳', lessonId: 'indian-science-history' },
  ],
};

export default wonderfulWorldOfScienceLesson;
