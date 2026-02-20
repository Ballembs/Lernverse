import type { Lesson } from '@/types';

export const livingCreaturesLesson: Lesson = {
  id: 'living-creatures',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 10: Living Creatures — Exploring Their Characteristics',
  topic: 'What Makes Alive, Alive?',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Here's a puzzle: A car moves, needs fuel, makes noise, and can break down. Is a car ALIVE? 🚗 A rock doesn't move on its own, doesn't eat, doesn't grow. Is it alive? What's the REAL difference between living and non-living things? Let's find out! 🤔",
      visual: '🚗',
      type: 'hook',
      bgGradient: 'from-gray-100 to-slate-200',
    },
    {
      text: "Living things share special characteristics that non-living things don't have. These are: GROWTH, MOVEMENT, RESPIRATION (breathing), RESPONSE to surroundings, NUTRITION (eating), EXCRETION (removing waste), and REPRODUCTION. Remember it as: 'Good Men Respect Nature Every Rainy Season!' 🌱",
      visual: '✨',
      type: 'reveal',
      bgGradient: 'from-green-100 to-emerald-100',
    },
    {
      text: "GROWTH: Living things grow from within — a seed becomes a tree, a baby becomes an adult. Non-living things may get bigger (like a snowball rolling) but not by growing from inside. MOVEMENT: Animals move from place to place, plants move too — sunflowers turn towards the sun, touch-me-not leaves fold when touched! 🌻",
      visual: '📈',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "RESPIRATION: All living things breathe — animals breathe oxygen, plants do too (at night!). NUTRITION: Living things need food — animals eat plants/other animals, plants make their own food through photosynthesis. EXCRETION: Living things remove waste — we sweat and urinate, plants release oxygen and drop leaves! 🍃",
      visual: '🌬️',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "RESPONSE: Touch a snail — it goes into its shell. Shine light on a plant — it bends toward it. Living things react to their environment! REPRODUCTION: The most important one — living things create copies of themselves. Dogs have puppies, mango trees grow from mango seeds, even bacteria divide to make more bacteria! 🐕🌳",
      visual: '🔄',
      type: 'explain',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "So back to our puzzle: A car moves but doesn't grow, reproduce, or respond like living things. It's non-living! A seed may look dead, but plant it — it grows, responds to light, reproduces. It's alive! Even things we can't see — bacteria, viruses (debated!) — follow these rules. Life is everywhere, in incredible variety! 🌍💚",
      visual: '🧬',
      type: 'connection',
      bgGradient: 'from-teal-100 to-green-100',
    },
  ],

  whyLearnThis:
    "Understanding what makes things alive helps in medicine (targeting living bacteria), agriculture (knowing what plants need), ecology (understanding ecosystems), and even space exploration (searching for life on other planets!). These characteristics define life itself.",

  whereUsedInLife: [
    {
      example: 'Agriculture',
      description:
        'Farmers understand that plants need water, sunlight, and nutrients (nutrition), and that they can reproduce from seeds.',
      icon: '🌾',
    },
    {
      example: 'Medicine',
      description:
        'Doctors know bacteria are living (they reproduce), so antibiotics target their life processes to kill them.',
      icon: '💊',
    },
    {
      example: 'Conservation',
      description:
        'Wildlife reserves ensure animals have food (nutrition), space (movement), and mates (reproduction) to survive.',
      icon: '🦁',
    },
    {
      example: 'Space Exploration',
      description:
        'Scientists searching for alien life look for signs of these characteristics — movement, growth, reproduction on other planets!',
      icon: '🚀',
    },
  ],

  value: {
    title: 'Respect All Life',
    message:
      "Everything alive — from the smallest ant to the largest elephant, from tiny bacteria to giant trees — shares these life characteristics with you. We're all part of the same living world, connected and interdependent. This understanding should fill us with respect for all creatures.",
    action:
      'Observe a living thing (pet, plant, or insect) for 10 minutes. List which life characteristics you can actually SEE it showing. Can you spot growth, movement, response?',
  },

  practiceAtHome: {
    title: 'Living or Non-Living Detective',
    materials: [
      'Paper and pen',
      '10 things from around your home (mix of living, once-living, and non-living)',
      'Examples: a leaf, stone, seed, piece of wood, insect, water, plastic toy, cotton cloth, bread, candle',
    ],
    steps: [
      'Make a table with columns: Object, Living, Once-Living, Non-Living.',
      'For each object, check the characteristics: Does it grow? Move? Breathe? Need food? Reproduce? Respond?',
      'LIVING: Shows all/most characteristics (leaf on plant, insect).',
      'ONCE-LIVING: Came from something alive but is now dead (wood, cotton, bread).',
      'NON-LIVING: Never was alive (stone, water, plastic).',
      'Classify all 10 objects. Discuss with family — do they agree?',
    ],
    thinkAboutThis:
      'A seed looks completely still and non-living. But plant it and water it — it grows! Is a dry seed alive? How would you prove it?',
  },

  quiz: [
    {
      question: 'Which of these is NOT a characteristic of living things?',
      options: [
        'Growth',
        'Reproduction',
        'Rusting',
        'Respiration',
      ],
      correctIndex: 2,
      explanation:
        'Rusting is a chemical change that happens to iron, not a life process. Living things grow, reproduce, and respire (breathe). Rusting happens to non-living metals when exposed to air and water.',
    },
    {
      question: 'A touch-me-not plant folds its leaves when you touch it. Which characteristic of living things does this show?',
      options: [
        'Reproduction',
        'Excretion',
        'Response to stimulus',
        'Growth',
      ],
      correctIndex: 2,
      explanation:
        'This is response to stimulus — the plant reacts to touch (a stimulus) by folding its leaves. Living things respond to changes in their environment, like light, touch, temperature, and sound.',
    },
    {
      question: 'Which of the following is a living thing?',
      options: [
        'A robot that moves and responds to commands',
        'A wooden table',
        'A seed that can grow into a plant',
        'A crystal that "grows" in a solution',
      ],
      correctIndex: 2,
      explanation:
        'A seed is alive — it can grow, respond to water and light, respire, and eventually reproduce. Robots and crystals may show some life-like behaviors, but they don\'t have all the characteristics of life. A wooden table came from a living tree but is now dead.',
    },
  ],

  relatedTopics: [
    { name: 'Diversity in Living World', emoji: '🦋', lessonId: 'diversity-in-living-world' },
    { name: 'Photosynthesis', emoji: '🌿', lessonId: 'photosynthesis' },
    { name: 'Habitats', emoji: '🏔️', lessonId: 'habitats-adaptation' },
  ],
};

export default livingCreaturesLesson;
