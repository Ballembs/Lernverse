import type { Lesson } from '@/types';

export const waterCycleLesson: Lesson = {
  id: 'water-cycle',
  subject: 'science',
  grade: '5',
  chapter: 'Chapter 3: Water',
  topic: 'The Journey of Water (Water Cycle)',
  syllabus: 'NCERT Class 5 EVS - Water, Water Everywhere',
  duration: '15 mins',

  story: [
    {
      text: "It's a hot May afternoon. Amma hangs wet clothes on the clothesline. You go to play. When you come back 2 hours later — the clothes are dry! But where did all that water go? 🤔",
      visual: '👕',
      type: 'hook',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "The water didn't disappear — it went on a journey! It turned into tiny invisible droplets called water vapour and floated up into the sky. This is called EVAPORATION! ☁️",
      visual: '💨',
      type: 'reveal',
      bgGradient: 'from-cyan-100 to-sky-100',
    },
    {
      text: "High up in the sky, it's very cold. The water vapour cools down and turns back into tiny water droplets. Millions of these droplets join together to form clouds! This is called CONDENSATION. ☁️",
      visual: '☁️',
      type: 'explain',
      bgGradient: 'from-sky-100 to-blue-100',
    },
    {
      text: 'When clouds get heavy with too many water droplets, they release the water as rain! In June, the monsoon winds bring clouds from the sea, and we get the rainy season. This is called PRECIPITATION. 🌧️',
      visual: '🌧️',
      type: 'explain',
      bgGradient: 'from-blue-200 to-indigo-100',
    },
    {
      text: 'The rain falls on mountains, forests, fields, and cities. It flows into rivers, lakes, and soaks into the ground. Rivers carry water to the sea. And then? The sun heats it up, and the journey starts again! 🔄',
      visual: '🏞️',
      type: 'explain',
      bgGradient: 'from-green-100 to-blue-100',
    },
    {
      text: "This never-ending journey of water — from sea to sky to land and back — is called the WATER CYCLE. The same water that dinosaurs drank millions of years ago is the water you drink today! 🦕💧",
      visual: '🌍',
      type: 'connection',
      bgGradient: 'from-blue-200 to-teal-200',
    },
  ],

  whyLearnThis:
    'The water cycle gives us rain for farming, fills our rivers and wells, and keeps all life going. Understanding it helps us respect water and not waste it — because all water on Earth is recycled!',

  whereUsedInLife: [
    {
      example: 'Monsoon Farming',
      description:
        'Indian farmers wait for monsoon rains to plant rice, wheat, and vegetables. The water cycle controls our food!',
      icon: '🌾',
    },
    {
      example: 'Drying Clothes & Papad',
      description:
        'We dry clothes in the sun using evaporation. Amma makes papad and dries them on the terrace the same way!',
      icon: '👕',
    },
    {
      example: 'Fog in Winter',
      description:
        'Morning fog in Delhi and Punjab is condensation — water vapour in the air turning into tiny droplets when it gets cold at night.',
      icon: '🌫️',
    },
    {
      example: 'Wells & Borewells',
      description:
        'Rain soaks into the ground and fills underground water. This is where our wells and borewells get water from!',
      icon: '🚰',
    },
  ],

  value: {
    title: 'Save Water, Save Life',
    message:
      "Water travels thousands of kilometres to reach your tap. Rivers, clouds, and rain all work together. When we waste water, we break this beautiful cycle. Every drop saved is a gift to nature.",
    action:
      'Challenge: Turn off the tap while brushing your teeth for one whole week. Calculate how many buckets of water you save!',
  },

  practiceAtHome: {
    title: 'Make Your Own Water Cycle',
    materials: [
      'A large steel bowl or plate',
      'A small glass or katori',
      'Hot water (ask an adult for help)',
      'Ice cubes',
      'Plastic wrap or a plate to cover',
    ],
    steps: [
      'Pour some hot water into the large bowl (about 2 inches deep).',
      'Place the small empty glass in the center of the bowl.',
      'Cover the bowl with plastic wrap or a plate.',
      'Put ice cubes on top of the cover.',
      'Wait for 10-15 minutes and watch what happens!',
      'You will see water droplets forming under the cover and dripping into the small glass — just like rain!',
    ],
    thinkAboutThis:
      'The hot water is like the sea (evaporation). The cold cover is like the cold sky (condensation). The drops falling are like rain (precipitation). You created a mini water cycle!',
  },

  quiz: [
    {
      question:
        'What happens to water when it evaporates?',
      options: [
        'It turns into ice',
        'It turns into invisible water vapour and rises up',
        'It becomes dirty',
        'It disappears forever',
      ],
      correctIndex: 1,
      explanation:
        "When water evaporates, it changes from liquid to gas (water vapour) and rises into the air. It doesn't disappear — it just changes form!",
    },
    {
      question: 'Why do clouds form in the sky?',
      options: [
        'Because the sky is painted white',
        'Because smoke from factories rises up',
        'Because water vapour cools and condenses into tiny droplets',
        'Because birds carry water up',
      ],
      correctIndex: 2,
      explanation:
        'Clouds form when water vapour rises high into the cold sky and condenses (turns back into liquid) forming millions of tiny water droplets.',
    },
    {
      question:
        'The water cycle is important because:',
      options: [
        'It makes rivers look pretty',
        'It gives us rain, fills rivers, and provides fresh water for all living things',
        'It helps us make ice cream',
        'It keeps the sky blue',
      ],
      correctIndex: 1,
      explanation:
        "The water cycle continuously recycles Earth's water, giving us rain for farming, filling our rivers and wells, and keeping all plants and animals alive.",
    },
  ],

  relatedTopics: [
    { name: 'States of Matter', emoji: '🧊', lessonId: 'states-of-matter' },
    { name: 'Weather & Climate', emoji: '🌤️', lessonId: 'weather' },
    { name: 'Save Water', emoji: '💧', lessonId: 'water-conservation' },
  ],
};

export default waterCycleLesson;
