import type { Lesson } from '@/types';

export const digestionLesson: Lesson = {
  id: 'digestion',
  subject: 'science',
  grade: '5',
  chapter: 'Chapter 4: Human Body',
  topic: 'The Food Factory Inside You (Digestion)',
  syllabus: 'NCERT Class 5 EVS - Food & Digestion',
  duration: '15 mins',

  story: [
    {
      text: "You bite into a hot samosa — crispy outside, spicy potato inside. Yum! But wait... how does that samosa become part of YOUR body? How does potato turn into your muscles and energy? 🤔",
      visual: '🥟',
      type: 'hook',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "Inside your body is an amazing FOOD FACTORY called the digestive system! It's like a long, winding assembly line — about 9 meters long — that breaks food into tiny pieces your body can use. Let's follow that samosa! 🏭",
      visual: '🎢',
      type: 'reveal',
      bgGradient: 'from-pink-100 to-rose-100',
    },
    {
      text: 'MOUTH: Digestion starts here! Your teeth crush the samosa into smaller pieces. Saliva (the watery stuff in your mouth) mixes in and starts breaking down the food. That\'s why you should chew properly — 32 times ideally! 🦷',
      visual: '👄',
      type: 'explain',
      bgGradient: 'from-red-100 to-pink-100',
    },
    {
      text: 'STOMACH: The chewed food slides down a pipe (food pipe) into your stomach — a muscular bag that churns and mixes food with digestive juices. It\'s like a mixer-grinder! Food stays here for 2-4 hours. ⚗️',
      visual: '🫙',
      type: 'explain',
      bgGradient: 'from-orange-100 to-yellow-100',
    },
    {
      text: 'SMALL INTESTINE: This 6-meter long, coiled tube is where the magic happens! Nutrients from the samosa — proteins, vitamins, energy — pass through the walls into your blood. Blood carries them to every part of your body! 🩸',
      visual: '🌀',
      type: 'explain',
      bgGradient: 'from-purple-100 to-indigo-100',
    },
    {
      text: 'LARGE INTESTINE: Whatever your body can\'t use (fibre, waste) moves here. Water is absorbed, and the rest becomes solid waste that leaves your body when you go to the toilet. Nothing is wasted! 🚽',
      visual: '♻️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "So that samosa you ate at 4 PM? By tomorrow morning, it has become your energy to play, your growing bones, and your thinking brain! Your body is the most amazing machine ever made. 🧠💪",
      visual: '✨',
      type: 'connection',
      bgGradient: 'from-yellow-100 to-amber-100',
    },
  ],

  whyLearnThis:
    'Understanding digestion helps you make better food choices. When you know how your body processes food, you understand why chewing well, drinking water, eating fibre, and avoiding junk food matters!',

  whereUsedInLife: [
    {
      example: 'Eating Habits',
      description:
        'Chewing food 32 times helps digestion start properly in the mouth. This is why elders say "don\'t gulp your food!"',
      icon: '🍽️',
    },
    {
      example: 'Drinking Water',
      description:
        'Water helps food move smoothly through the digestive system and helps absorb nutrients. Drink 6-8 glasses daily!',
      icon: '💧',
    },
    {
      example: 'Eating Fibre',
      description:
        'Fruits, vegetables, and whole grains have fibre that helps waste move through the intestines and keeps you healthy.',
      icon: '🥗',
    },
    {
      example: 'Why We Feel Hungry',
      description:
        'When your stomach is empty and blood sugar drops, your body signals "time to eat!" by making you feel hungry.',
      icon: '🍴',
    },
  ],

  value: {
    title: 'Respect Your Body',
    message:
      'Your body works 24/7 to keep you healthy — even while you sleep! Eating good food, chewing properly, and not overeating are ways to thank your body for its hard work.',
    action:
      'This week, try to chew each bite 20 times before swallowing. Notice how the food tastes different and how satisfied you feel!',
  },

  practiceAtHome: {
    title: 'See Digestion in Action',
    materials: [
      'Two small pieces of roti or bread',
      'Two clear glasses of water',
      'A spoon',
    ],
    steps: [
      'Take one piece of roti and put it directly into a glass of water.',
      'Take the other piece, chew it well (but don\'t swallow!), and spit it into the second glass of water.',
      'Stir both glasses with a spoon.',
      'Wait for 10 minutes and observe.',
      'The chewed roti mixes with water much better and breaks down faster!',
      'This shows how chewing and saliva help start digestion.',
    ],
    thinkAboutThis:
      'Imagine what happens in your stomach if you swallow big chunks without chewing! Your stomach has to work extra hard. That\'s why chewing well is so important.',
  },

  quiz: [
    {
      question: 'Where does digestion of food begin?',
      options: [
        'In the stomach',
        'In the mouth',
        'In the small intestine',
        'In the large intestine',
      ],
      correctIndex: 1,
      explanation:
        'Digestion begins in the mouth where teeth crush food and saliva starts breaking down starches. That\'s why chewing properly is important!',
    },
    {
      question:
        'What is the main job of the small intestine?',
      options: [
        'To store food',
        'To chew food',
        'To absorb nutrients from food into the blood',
        'To make waste solid',
      ],
      correctIndex: 2,
      explanation:
        'The small intestine is where nutrients (vitamins, proteins, energy) pass through the intestine walls into the blood, which carries them to all body parts.',
    },
    {
      question:
        'Why should we eat fruits and vegetables with fibre?',
      options: [
        'Because they taste better',
        'Because fibre helps waste move through intestines and keeps digestion healthy',
        'Because they are expensive',
        'Because they have more water',
      ],
      correctIndex: 1,
      explanation:
        'Fibre cannot be digested, but it helps push waste through the large intestine smoothly. It keeps your digestive system clean and healthy!',
    },
  ],

  relatedTopics: [
    { name: 'Healthy Food', emoji: '🥗', lessonId: 'nutrition' },
    { name: 'Teeth & Care', emoji: '🦷', lessonId: 'teeth-care' },
    { name: 'Blood & Heart', emoji: '❤️', lessonId: 'circulatory-system' },
  ],
};

export default digestionLesson;
