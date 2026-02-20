import type { Lesson } from '@/types';

export const huntingToFarmingLesson: Lesson = {
  id: 'hunting-to-farming',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 2: From Hunting-Gathering to Growing Food',
  topic: 'The Revolution That Changed Everything',
  syllabus: 'NCERT Class 6 History - Our Pasts I (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Imagine waking up not knowing if you'll find food today. You roam forests, hunting animals, gathering berries, always moving. This was human life for MILLIONS of years! Then, about 10,000 years ago, someone had a revolutionary idea: instead of FINDING food, why not GROW it? This changed EVERYTHING — and it happened right here in India! 🌾🇮🇳",
      visual: '🏃',
      type: 'hook',
      bgGradient: 'from-green-200 to-emerald-200',
    },
    {
      text: "Early humans were HUNTER-GATHERERS. They hunted animals and gathered plants, fruits, nuts, and roots. They used stone tools — axes, scrapers, choppers. The earliest evidence in India? 2 MILLION years old, found in places like the Narmada valley! They were nomads, moving with the seasons and following animal herds. 🪨🦌",
      visual: '🏹',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Then came the MESOLITHIC age (Middle Stone Age). Tools became smaller and sharper — microliths! People started living in rock shelters. The Bhimbetka caves near Bhopal have 30,000-year-old paintings showing hunting scenes, dancing, animals. It's like an ancient Instagram — people recorded their lives on rock walls! 🎨",
      visual: '🖼️',
      type: 'explain',
      bgGradient: 'from-orange-100 to-red-100',
    },
    {
      text: "Around 10,000 BCE, the NEOLITHIC revolution began! People noticed: seeds dropped near camps grew into plants! They started FARMING — wheat and barley in the northwest (Mehrgarh), rice in the Ganga valley. They domesticated animals — dogs, sheep, goats, cattle. For the first time, people could STAY in one place! 🏠",
      visual: '🌱',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "Farming changed EVERYTHING: 1) People built permanent houses 2) Food surplus meant not everyone had to farm — some became potters, weavers, priests 3) Property and inequality emerged 4) Villages formed 5) Population grew! Mehrgarh (in present-day Pakistan) shows this entire transition — from 7000 BCE! 🏘️",
      visual: '🔄',
      type: 'explain',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "India was one of the EARLIEST places where farming began independently. We domesticated rice, chickpeas, sesame, and cotton! The zebu cattle we still see today were domesticated here. From naked apes hunting with stone tools to building civilizations — this journey took millions of years. And it happened on the land you stand on today! 🌍✨",
      visual: '🇮🇳',
      type: 'connection',
      bgGradient: 'from-purple-100 to-pink-100',
    },
  ],

  whyLearnThis:
    "Understanding this transition helps us appreciate agriculture, which still employs nearly half of India's workers. It also shows how innovations change society — relevant in our current technological revolution. The problems of settled life (inequality, ownership, conflict) are still with us today.",

  whereUsedInLife: [
    {
      example: 'Agriculture Today',
      description:
        'Indian farming methods, crops like rice and wheat, and cattle breeding all trace back to Neolithic innovations. Farmers continue an 8,000-year tradition!',
      icon: '🚜',
    },
    {
      example: 'Food Culture',
      description:
        'Why do Indians eat rice in the south and wheat in the north? Because different regions domesticated different crops thousands of years ago!',
      icon: '🍚',
    },
    {
      example: 'Heritage Sites',
      description:
        'Bhimbetka caves are a UNESCO World Heritage Site. Understanding prehistory helps us protect and appreciate such treasures.',
      icon: '🏛️',
    },
    {
      example: 'Innovation & Change',
      description:
        'The agricultural revolution shows how one innovation (farming) transforms entire societies. Today\'s digital revolution is similar!',
      icon: '💡',
    },
  ],

  value: {
    title: 'Small Ideas, Big Changes',
    message:
      "Someone once noticed that dropped seeds grew into plants. This simple observation changed human history forever. Never underestimate the power of curiosity and observation. The next world-changing idea could come from noticing something everyone else overlooks.",
    action:
      'This week, really observe something ordinary — a plant, an insect, a process at home. What questions can you ask about it? Great discoveries start with simple observations.',
  },

  practiceAtHome: {
    title: 'Stone Age to Farming Age Simulation',
    materials: [
      'A few seeds (wheat, rice, or any grain)',
      'Small pot with soil',
      'Paper and colors for cave art',
      'Stones of different sizes',
    ],
    steps: [
      'STONE TOOLS: Examine different stones. Early humans chose specific shapes for cutting, scraping, chopping. Can you identify which stone shape would work for each task?',
      'CAVE ART: Create your own "cave painting" on paper using natural colors (turmeric for yellow, beetroot for red). Draw scenes from YOUR daily life!',
      'FARMING EXPERIMENT: Plant a few seeds in a pot. This is what early farmers discovered — seeds grow into food! Observe daily.',
      'HUNTER-GATHERER GAME: In a park or garden, try to identify 5 things that could be eaten (don\'t actually eat wild plants!). Early humans needed this knowledge.',
      'COMPARE LIFESTYLES: Make a chart comparing hunter-gatherers vs farmers: food source, home type, tools, daily activities.',
      'TIMELINE: Create a timeline from 2 million years ago to today. Mark major events: first stone tools, cave paintings, farming, first cities.',
    ],
    thinkAboutThis:
      'Hunter-gatherers worked fewer hours than farmers and had more varied diets. So why did people switch to farming? What did they gain? What did they lose?',
  },

  quiz: [
    {
      question: 'Where in India have 30,000-year-old cave paintings been found?',
      options: ['Ajanta', 'Bhimbetka', 'Ellora', 'Konark'],
      correctIndex: 1,
      explanation:
        'The Bhimbetka rock shelters near Bhopal, Madhya Pradesh, contain some of the oldest cave paintings in India — over 30,000 years old! They show hunting scenes, animals, and daily life of prehistoric people.',
    },
    {
      question: 'What was the most important change during the Neolithic Revolution?',
      options: [
        'People learned to make fire',
        'People started making stone tools',
        'People began growing crops and domesticating animals',
        'People learned to paint',
      ],
      correctIndex: 2,
      explanation:
        'The Neolithic Revolution was the shift from hunting-gathering to farming. Growing food and keeping animals meant people could settle permanently, leading to villages, specialization, and eventually civilizations.',
    },
    {
      question: 'Mehrgarh is an important archaeological site because it shows:',
      options: [
        'The oldest cave paintings',
        'The first use of iron',
        'The transition from hunting to farming in the Indian subcontinent',
        'The capital of the Mauryan Empire',
      ],
      correctIndex: 2,
      explanation:
        'Mehrgarh (in present-day Pakistan) is one of the most important Neolithic sites. It shows continuous occupation from 7000 BCE, with evidence of the gradual shift from hunting-gathering to farming and animal domestication.',
    },
  ],

  relatedTopics: [
    { name: 'What, Where, How & When', emoji: '🔍', lessonId: 'what-where-how-when' },
    { name: 'Earliest Cities', emoji: '🏙️', lessonId: 'earliest-cities' },
    { name: 'Major Domains of Earth', emoji: '🌍', lessonId: 'major-domains-of-earth' },
  ],
};

export default huntingToFarmingLesson;
