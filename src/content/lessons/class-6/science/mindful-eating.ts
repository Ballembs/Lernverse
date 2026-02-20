import type { Lesson } from '@/types';

export const mindfulEatingLesson: Lesson = {
  id: 'mindful-eating',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 3: Mindful Eating — A Path to a Healthy Body',
  topic: "Your Body's Shopping List",
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Imagine your body sends you a shopping list every single day. 📝 It says: 'I need energy to run and play. I need building blocks to grow taller. I need armor to fight germs. I need oil for smooth joints.' But the list is invisible — you can only read it by understanding what your body truly needs. Are you buying the right things? 🛒",
      visual: '📋',
      type: 'hook',
      bgGradient: 'from-green-100 to-emerald-100',
    },
    {
      text: "Everything on your body's shopping list has a name — they're called NUTRIENTS! There are six main nutrients: Carbohydrates (energy), Proteins (building blocks), Fats (stored energy + protection), Vitamins (special helpers), Minerals (strong bones + blood), and Water (life itself). A meal that has all of these in the right amounts is called a BALANCED DIET! 🥗",
      visual: '✨',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "CARBOHYDRATES are your body's fuel — like petrol for a car! Rice, roti, potatoes, bananas give you quick energy. PROTEINS are the builders — dal, eggs, paneer, milk help you grow muscles, hair, and nails. That's why Amma says 'finish your dal'! FATS in ghee, nuts, and oils give long-lasting energy and protect your organs like a cushion. 🍚🥛🥜",
      visual: '💪',
      type: 'explain',
      bgGradient: 'from-yellow-100 to-lime-100',
    },
    {
      text: "VITAMINS are like tiny superheroes — you need very little, but without them, things go wrong. Vitamin A (carrots, papaya) keeps your eyes sharp. Vitamin C (amla, oranges) fights colds. Vitamin D (sunlight + milk) makes bones strong. MINERALS like iron (spinach) make your blood healthy, and calcium (milk, ragi) builds strong bones and teeth! 🥕🍊🥬",
      visual: '🦸',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "And then there's WATER — the most important nutrient of all! Your body is 70% water. It carries nutrients to every cell, flushes out waste, and keeps you cool through sweat. Plus, ROUGHAGE (fiber from vegetables, fruits, whole grains) — it doesn't give nutrients but keeps your digestive system clean and working smoothly, like a broom for your insides! 🧹💧",
      visual: '💧',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Here's the beautiful truth: Indian food is naturally balanced! A traditional thali has roti (carbs), dal (protein), sabzi (vitamins + fiber), curd (protein + good bacteria), pickle (taste + some vitamins), and ghee (good fats). Our grandmothers didn't know the science words, but they knew the wisdom. Eat the rainbow, eat fresh, eat local! 🍽️🌈",
      visual: '🇮🇳',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "What you eat today decides how healthy, energetic, and strong you'll be tomorrow. Understanding nutrition helps you make smart food choices, avoid junk that harms your body, and appreciate the wisdom in traditional Indian meals. This knowledge is power over your own health!",

  whereUsedInLife: [
    {
      example: 'Athletes & Sports',
      description:
        'Cricket players eat specific foods before matches — carbs for energy, proteins for muscle recovery. Sachin Tendulkar followed a strict diet!',
      icon: '🏏',
    },
    {
      example: 'Growing Taller',
      description:
        'Your height depends on genetics AND nutrition. Protein, calcium, and vitamin D during childhood help you reach your full potential height!',
      icon: '📏',
    },
    {
      example: 'Fighting Sickness',
      description:
        'When you have a cold, Amma gives you turmeric milk and citrus fruits — Vitamin C and turmeric boost your immune system!',
      icon: '🤒',
    },
    {
      example: 'School Performance',
      description:
        'Your brain needs glucose (from carbs) to think! Students who skip breakfast often feel tired and can\'t concentrate in class.',
      icon: '📚',
    },
    {
      example: 'Traditional Indian Food',
      description:
        'Why do we eat dal-chawal together? Rice has carbs, dal has protein — together they give complete nutrition. Ancient wisdom!',
      icon: '🍛',
    },
  ],

  value: {
    title: 'Gratitude for Food',
    message:
      "Every meal on your plate took effort from many people — farmers who grew it, workers who transported it, family who cooked it. When we waste food, we waste their effort and the Earth's resources. Eat mindfully, eat gratefully, and never waste. Someone somewhere is hungry right now.",
    action:
      'For one week, try to finish everything on your plate without wasting. Take only what you can eat. Notice how much food your family usually throws away — can you help reduce it?',
  },

  practiceAtHome: {
    title: 'Design Your Perfect Thali',
    materials: [
      'Paper and colored pencils/crayons',
      'A plate from your kitchen (to trace)',
      'List of foods available in your home',
    ],
    steps: [
      'Draw a large circle (trace a plate) — this is your thali.',
      'Divide it into sections for different food groups.',
      'In each section, draw foods that provide: Carbs (rice/roti), Protein (dal/eggs/paneer), Vitamins (vegetables/fruits), Fats (ghee/nuts), Minerals (green leafy vegetables, milk)',
      "Don't forget a small circle for water/buttermilk!",
      'Color your thali to make it look appetizing.',
      'Show your thali to your family. Does your actual dinner look like this?',
    ],
    thinkAboutThis:
      'Look at your lunch/dinner for the next 3 days. Which nutrients are you getting enough of? Which ones might be missing? How could you add them?',
  },

  quiz: [
    {
      question: 'Which nutrient is called the "building block" of our body because it helps us grow?',
      options: [
        'Carbohydrates',
        'Proteins',
        'Fats',
        'Water',
      ],
      correctIndex: 1,
      explanation:
        'Proteins are the building blocks! They help build and repair muscles, hair, nails, skin, and organs. Foods like dal, eggs, milk, and paneer are rich in protein.',
    },
    {
      question: 'Why is roughage (fiber) important even though it doesn\'t give us energy?',
      options: [
        'It makes food taste better',
        'It helps clean our digestive system and prevents constipation',
        'It makes us feel more hungry',
        'It has no real use',
      ],
      correctIndex: 1,
      explanation:
        "Roughage (from vegetables, fruits, whole grains) doesn't get digested, but it acts like a broom — it helps move food through your digestive system and keeps everything clean and working smoothly!",
    },
    {
      question: 'Which vitamin do you get from sunlight, and why is it important?',
      options: [
        'Vitamin A — helps eyesight',
        'Vitamin C — fights colds',
        'Vitamin D — helps absorb calcium for strong bones',
        'Vitamin B — gives energy',
      ],
      correctIndex: 2,
      explanation:
        'Vitamin D is called the "sunshine vitamin" because your skin makes it when exposed to sunlight. It helps your body absorb calcium, which is essential for strong bones and teeth!',
    },
  ],

  relatedTopics: [
    { name: 'Digestive System', emoji: '🫃', lessonId: 'digestion' },
    { name: 'Traditional Indian Food', emoji: '🍛', lessonId: 'indian-food-wisdom' },
    { name: 'Health & Hygiene', emoji: '🧼', lessonId: 'health-hygiene' },
  ],
};

export default mindfulEatingLesson;
