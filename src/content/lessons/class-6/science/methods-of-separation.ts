import type { Lesson } from '@/types';

export const methodsOfSeparationLesson: Lesson = {
  id: 'methods-of-separation',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 9: Methods of Separation in Everyday Life',
  topic: 'How Your Grandmother Sorts the World',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Watch your grandmother or mother prepare rice for cooking. She picks out small stones, blows away the husk, and washes away the dirt. Without knowing it, she's using THREE different scientific methods of separation! Science isn't just in labs — it's in every Indian kitchen! 👵🍚",
      visual: '🫘',
      type: 'hook',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Separation is about splitting MIXTURES into their individual parts. A mixture is when two or more substances are combined but not chemically joined — like rice and stones, or salt and water. The method you use depends on the PROPERTIES of each substance! 🔬",
      visual: '✨',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "HANDPICKING: When pieces are big enough to see and few in number — like picking stones from rice or removing rotten vegetables. THRESHING: Beating harvested wheat to separate grains from stalks. WINNOWING: Using wind to separate lighter husk from heavier grains — farmers toss grain in the air and wind blows the husk away! 🌬️",
      visual: '🌾',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "SIEVING: Using a mesh to separate by SIZE — flour through a sieve catches lumps, sand through a sieve removes stones. FILTRATION: Separating solid particles from liquid — like making tea (straining leaves) or filtering muddy water through cloth. SEDIMENTATION & DECANTATION: Letting heavy particles settle, then pouring off clear water on top! 🫖",
      visual: '🔍',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "EVAPORATION: Heat water to turn it into vapour, leaving dissolved solids behind — this is how we get salt from sea water! CONDENSATION: Cool vapour to turn it back into liquid — water purifiers use this. MAGNETIC SEPARATION: Using magnets to pull iron pieces from mixtures — factories remove metal scraps this way! 🧲",
      visual: '⚗️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "India's salt farmers in Gujarat use evaporation, our textile dyers filter colors, our water treatment plants use sedimentation, and our flour mills use sieving. Traditional knowledge and modern science both use the same separation principles. Your kitchen is your first chemistry lab! 🇮🇳🧪",
      visual: '🏭',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Separation is everywhere — purifying water, refining oil, recycling waste, extracting metals from ores, even separating cream from milk for butter! Understanding these methods helps you solve practical problems and appreciate the science in everyday tasks.",

  whereUsedInLife: [
    {
      example: 'Making Tea',
      description:
        'We use filtration (strainer) to separate tea leaves from the liquid. Without it, you\'d drink tea leaves!',
      icon: '🫖',
    },
    {
      example: 'Salt Production',
      description:
        'Sea water flows into shallow pools. Sun evaporates the water, leaving pure salt crystals behind. Gujarat produces 70% of India\'s salt this way!',
      icon: '🧂',
    },
    {
      example: 'Water Treatment Plants',
      description:
        'City water is cleaned using sedimentation (settle mud), filtration (remove particles), and chemical treatment before reaching your tap.',
      icon: '🚰',
    },
    {
      example: 'Grain Harvesting',
      description:
        'After harvest, farmers use threshing to separate grain from stalks, and winnowing to separate grain from husk.',
      icon: '🌾',
    },
  ],

  value: {
    title: 'Wisdom in Traditional Knowledge',
    message:
      "Your grandmother's methods aren't 'old-fashioned' — they're based on the same scientific principles taught in textbooks. Traditional practices were developed through careful observation over generations. Respect this wisdom, even as you learn modern science. The best solutions often combine both!",
    action:
      'Ask an elder at home to show you one separation method they use (picking stones from dal, straining tea, settling water). Write down the scientific principle behind it.',
  },

  practiceAtHome: {
    title: 'Separate a Mixed-Up Mixture',
    materials: [
      'A mixture of: rice, dal, sand, salt (ask an adult to mix these)',
      'Two bowls of water',
      'A small sieve or strainer',
      'A piece of cloth',
      'A plate for evaporation',
    ],
    steps: [
      'STEP 1 - HANDPICKING: First, pick out the dal from the rice by hand. (Dal is bigger and different in shape)',
      'STEP 2 - SIEVING: Use a sieve to separate sand from the rice. Sand particles are smaller and fall through.',
      'STEP 3 - Now you have rice with salt. Add water and stir — the salt dissolves!',
      'STEP 4 - FILTRATION: Pour through cloth. The rice stays on the cloth, salt-water goes through.',
      'STEP 5 - EVAPORATION: Pour salt-water onto a plate and leave in sunlight. Water evaporates, salt crystals remain!',
      'COUNT: How many methods did you use? You should have recovered all 4 substances separately!',
    ],
    thinkAboutThis:
      'Each step used a different property: size (sieving), solubility (dissolving), and state change (evaporation). What would happen if you tried to evaporate FIRST before anything else?',
  },

  quiz: [
    {
      question: 'Which method would you use to separate husk from wheat grains?',
      options: [
        'Filtration',
        'Evaporation',
        'Winnowing',
        'Magnetic separation',
      ],
      correctIndex: 2,
      explanation:
        'Winnowing uses wind to separate lighter particles (husk) from heavier ones (grain). When farmers toss the mixture in the air, wind blows away the light husk while heavier grains fall back down.',
    },
    {
      question: 'How is salt obtained from sea water?',
      options: [
        'By filtering the water',
        'By evaporating the water and leaving salt behind',
        'By adding chemicals',
        'By freezing the water',
      ],
      correctIndex: 1,
      explanation:
        'Sea water is spread in shallow pools. The sun\'s heat evaporates the water (turns it to vapour), but salt cannot evaporate — it stays behind as crystals. This is how salt is produced!',
    },
    {
      question: 'Which property is used in sieving?',
      options: [
        'Color of particles',
        'Weight of particles',
        'Size of particles',
        'Taste of particles',
      ],
      correctIndex: 2,
      explanation:
        'Sieving separates particles based on SIZE. Smaller particles pass through the holes in the sieve, while larger particles are retained on top. That\'s why it works for separating fine flour from lumps!',
    },
  ],

  relatedTopics: [
    { name: 'Materials Around Us', emoji: '🧱', lessonId: 'materials-around-us' },
    { name: 'States of Water', emoji: '💧', lessonId: 'states-of-water' },
    { name: 'Water Purification', emoji: '🚰', lessonId: 'water-purification' },
  ],
};

export default methodsOfSeparationLesson;
