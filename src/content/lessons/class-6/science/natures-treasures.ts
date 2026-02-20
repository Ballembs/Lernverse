import type { Lesson } from '@/types';

export const naturesTreasuresLesson: Lesson = {
  id: 'natures-treasures',
  subject: 'science',
  grade: '6',
  chapter: "Chapter 11: Nature's Treasures",
  topic: "Earth's Gift Shop",
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Imagine Earth is a giant gift shop. 🎁 Some shelves get restocked automatically — like a magic shop that refills itself. But other shelves, once empty, stay empty FOREVER. The water you drink, the petrol in cars, the iron in buildings — all came from Earth's shelves. How long will they last? 🌍",
      visual: '🏪',
      type: 'hook',
      bgGradient: 'from-emerald-100 to-green-100',
    },
    {
      text: "Everything useful we get from nature is called a NATURAL RESOURCE. They're divided into two types: RENEWABLE resources can be replaced naturally in a short time (sunlight, wind, water, plants). NON-RENEWABLE resources take millions of years to form and will run out (coal, oil, natural gas, minerals). This difference is CRITICAL! ⚡🛢️",
      visual: '♻️',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "RENEWABLE treasures: The Sun gives us light and energy every day — free and endless! Wind turns turbines for electricity. Rivers flow and can generate hydropower. Trees can be replanted. Crops can be regrown every season. Nature keeps restocking these shelves! ☀️🌬️🌳",
      visual: '🌞',
      type: 'explain',
      bgGradient: 'from-yellow-100 to-amber-100',
    },
    {
      text: "NON-RENEWABLE treasures: Coal, petroleum (oil), and natural gas formed from dead plants and animals buried millions of years ago — that's why they're called FOSSIL FUELS. We're using them far faster than Earth can make more. Iron, copper, and other minerals were formed when Earth was born. Once we mine it all, it's gone! ⛏️",
      visual: '⛽',
      type: 'explain',
      bgGradient: 'from-gray-200 to-slate-200',
    },
    {
      text: "Here's the problem: Most of our energy today comes from fossil fuels. Cars run on petrol, power plants burn coal, homes use natural gas. Scientists say oil might last only 50 more years at current rates! That's why we need to switch to solar, wind, and other renewable sources before it's too late. 📉🔋",
      visual: '⚠️',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "India is leading the renewable revolution! We have one of the world's largest solar parks in Rajasthan, wind farms in Tamil Nadu and Gujarat, and hydropower in the Himalayas. By using more renewable energy, conserving water, and recycling materials, India is protecting Earth's treasures for future generations. 🇮🇳💚",
      visual: '🌱',
      type: 'connection',
      bgGradient: 'from-green-100 to-teal-100',
    },
  ],

  whyLearnThis:
    "The resources we use today decide what's left for tomorrow. Understanding renewable vs non-renewable helps us make smart choices — using LED bulbs (less electricity), taking public transport (less fuel), recycling (less mining). Your generation will solve the energy crisis!",

  whereUsedInLife: [
    {
      example: 'Solar Panels on Rooftops',
      description:
        'Many Indian homes and businesses now use solar panels. Sunlight is free and unlimited — a perfect renewable resource!',
      icon: '☀️',
    },
    {
      example: 'Vehicles & Fuel',
      description:
        'Petrol and diesel come from petroleum (non-renewable). Electric vehicles use batteries charged from renewable sources — the future!',
      icon: '🚗',
    },
    {
      example: 'Recycling Drives',
      description:
        'When we recycle paper, we save trees. Recycling metal means less mining. It extends the life of our resources!',
      icon: '♻️',
    },
    {
      example: 'Water Conservation',
      description:
        'Though water is renewable, clean freshwater is limited. Rainwater harvesting and fixing leaky taps save this precious resource.',
      icon: '💧',
    },
  ],

  value: {
    title: 'Borrow, Don\'t Own',
    message:
      "We don't really OWN Earth's resources — we're borrowing them from future generations. Imagine your great-grandchildren asking, 'Why did they use up all the oil and leave us nothing?' Use only what you need. Choose renewable when possible. Leave Earth's gift shop stocked for those who come after you.",
    action:
      'Calculate your family\'s monthly use of one non-renewable resource (electricity from coal, cooking gas, petrol). Discuss one way to reduce it by 10%. Try it for a month!',
  },

  practiceAtHome: {
    title: 'Resource Audit at Home',
    materials: [
      'Paper and pen',
      'A walk through your home',
      'Electricity bills (optional)',
    ],
    steps: [
      'Walk through your home and list 10 things you use daily (light, fan, stove, water, car, etc.).',
      'For each, identify the natural resource it uses: Light → Electricity → Coal/Solar? Stove → LPG gas (fossil fuel).',
      'Categorize: RENEWABLE (sunlight, wind, water) or NON-RENEWABLE (coal, gas, petrol, metals).',
      'Count: How many renewable vs non-renewable? Most homes rely heavily on non-renewable!',
      'CHALLENGE: For each non-renewable, find a renewable alternative (LED bulbs, solar water heater, cycling instead of car).',
      'Present your audit to your family. Which changes are easy to make?',
    ],
    thinkAboutThis:
      'If your family had to live for one week using ONLY renewable resources (no petrol, no LPG, no coal electricity), what would change? Is it possible today?',
  },

  quiz: [
    {
      question: 'Which of the following is a renewable natural resource?',
      options: [
        'Coal',
        'Petroleum',
        'Sunlight',
        'Natural gas',
      ],
      correctIndex: 2,
      explanation:
        'Sunlight is renewable — the Sun keeps shining every day and will continue for billions of years! Coal, petroleum, and natural gas are fossil fuels that take millions of years to form and will run out.',
    },
    {
      question: 'Why are coal, petroleum, and natural gas called "fossil fuels"?',
      options: [
        'Because they are used in fossil museums',
        'Because they were formed from remains of dead organisms millions of years ago',
        'Because they were discovered by fossils',
        'Because they look like fossils',
      ],
      correctIndex: 1,
      explanation:
        'Fossil fuels formed from the remains of plants and animals that died millions of years ago, were buried, and transformed by heat and pressure over time. They\'re like ancient energy stored underground!',
    },
    {
      question: 'What is the main problem with non-renewable resources?',
      options: [
        'They are too cheap',
        'They cannot be transported',
        'They will run out and cannot be replaced in our lifetime',
        'They are difficult to find',
      ],
      correctIndex: 2,
      explanation:
        'Non-renewable resources like oil and coal are being used much faster than they can be replaced (which takes millions of years). Once they\'re gone, future generations won\'t have them. That\'s why conservation and renewable alternatives are crucial!',
    },
  ],

  relatedTopics: [
    { name: 'Conservation', emoji: '🌿', lessonId: 'conservation' },
    { name: 'Solar Energy', emoji: '☀️', lessonId: 'solar-energy' },
    { name: 'Climate Change', emoji: '🌡️', lessonId: 'climate-change' },
  ],
};

export default naturesTreasuresLesson;
