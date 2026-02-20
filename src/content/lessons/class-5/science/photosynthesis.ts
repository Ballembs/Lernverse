import type { Lesson } from '@/types';

export const photosynthesisLesson: Lesson = {
  id: 'photosynthesis',
  subject: 'science',
  grade: '5',
  chapter: 'Chapter 1: Living Things',
  topic: 'How Plants Make Food (Photosynthesis)',
  syllabus: 'NCERT Class 5 EVS - Plants Around Us',
  duration: '15 mins',

  story: [
    {
      text: "Imagine you're really hungry after playing cricket all evening. You run to the kitchen and make yourself a paratha. But wait... plants can't go to the kitchen! So how do they eat? 🤔",
      visual: '🏏',
      type: 'hook',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "Here's the amazing secret: Plants are the only living things that can make their own food! They don't need a kitchen — they ARE the kitchen! 🌿✨",
      visual: '🌿',
      type: 'reveal',
      bgGradient: 'from-green-100 to-emerald-100',
    },
    {
      text: 'Plants use 3 simple ingredients: Sunlight from the sky ☀️, Water from the soil 💧, and Carbon dioxide from the air 🌬️. They mix these in their leaves to cook their food — a sugar called glucose!',
      visual: '🧪',
      type: 'explain',
      bgGradient: 'from-yellow-100 to-green-100',
    },
    {
      text: "This magical cooking process is called PHOTOSYNTHESIS. 'Photo' means light, and 'synthesis' means making something. So it literally means 'making with light'! 💡",
      visual: '✨',
      type: 'explain',
      bgGradient: 'from-emerald-100 to-teal-100',
    },
    {
      text: 'The green colour in leaves comes from chlorophyll — it captures sunlight like a tiny solar panel! And the best part? While making food, plants release oxygen — the air we breathe! 🌬️',
      visual: '🍃',
      type: 'explain',
      bgGradient: 'from-green-100 to-lime-100',
    },
    {
      text: "So every tree in your school, every tulsi plant at home, every rice field in the village — they're all busy cooking food and giving us fresh oxygen. Plants feed themselves AND help us breathe! 🙏",
      visual: '🌳',
      type: 'connection',
      bgGradient: 'from-green-200 to-emerald-200',
    },
  ],

  whyLearnThis:
    'Understanding photosynthesis helps you see why plants are so important. Without them, there would be no food and no oxygen on Earth! When you protect plants, you protect life itself.',

  whereUsedInLife: [
    {
      example: 'Farming & Agriculture',
      description:
        'Farmers ensure crops get enough sunlight and water so they can make food and grow well.',
      icon: '🌾',
    },
    {
      example: 'Indoor Plants',
      description:
        'People keep money plants and tulsi near windows so they get sunlight for photosynthesis.',
      icon: '🪴',
    },
    {
      example: 'Forests & Oxygen',
      description:
        'Large forests like the Amazon are called "lungs of the Earth" because they produce so much oxygen.',
      icon: '🌲',
    },
    {
      example: 'Food Chain',
      description:
        'All the food we eat — roti, rice, vegetables, even chicken — starts with plants making food through photosynthesis!',
      icon: '🍚',
    },
  ],

  value: {
    title: 'Respect for Nature',
    message:
      'Plants work silently every day to give us food and oxygen. They never ask for anything in return. We should protect trees and grow more plants to thank them for keeping us alive.',
    action:
      'This week, water a plant at home or school every day. Watch it grow and remember — you are helping it make food!',
  },

  practiceAtHome: {
    title: 'Leaf Starch Test',
    materials: [
      'A green leaf from any plant',
      'A piece of black paper or aluminium foil',
      'Tape',
      'Iodine solution (from a medical shop)',
    ],
    steps: [
      'Cover half of a leaf with black paper using tape (so sunlight cannot reach that part).',
      'Leave the plant in sunlight for 4-5 hours.',
      'Pluck the leaf and remove the paper.',
      'Ask an adult to help you boil the leaf in water, then put it in iodine solution.',
      'See the difference! The part that got sunlight turns blue-black (has starch/food), the covered part stays brown (no food made).',
    ],
    thinkAboutThis:
      'Why did the covered part not make food? What does this tell you about photosynthesis?',
  },

  quiz: [
    {
      question: 'What do plants need to make their food?',
      options: [
        'Sunlight, water, and carbon dioxide',
        'Soil, fertilizer, and water',
        'Oxygen, water, and sugar',
        'Moonlight, air, and soil',
      ],
      correctIndex: 0,
      explanation:
        'Plants use sunlight, water (from soil), and carbon dioxide (from air) to make glucose through photosynthesis.',
    },
    {
      question:
        'Why are leaves green in colour?',
      options: [
        'Because they have a lot of water',
        'Because they contain chlorophyll which captures sunlight',
        'Because they are made of green soil',
        'Because oxygen is green in colour',
      ],
      correctIndex: 1,
      explanation:
        'Leaves contain chlorophyll, a green substance that captures sunlight energy for photosynthesis.',
    },
    {
      question:
        'What useful gas do plants release during photosynthesis?',
      options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
      correctIndex: 2,
      explanation:
        'During photosynthesis, plants take in carbon dioxide and release oxygen — the gas we need to breathe!',
    },
  ],

  relatedTopics: [
    { name: 'Plant Parts', emoji: '🌱', lessonId: 'plant-parts' },
    { name: 'Food Chain', emoji: '🔗', lessonId: 'food-chain' },
    { name: 'Air & Breathing', emoji: '💨', lessonId: 'respiration' },
  ],
};

export default photosynthesisLesson;
