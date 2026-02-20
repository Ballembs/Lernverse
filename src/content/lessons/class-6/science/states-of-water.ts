import type { Lesson } from '@/types';

export const statesOfWaterLesson: Lesson = {
  id: 'states-of-water',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 8: A Journey Through States of Water',
  topic: "Water's Three Avatars",
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "The water in your glass right now has had an incredible journey. It might have once been a snowflake on Mount Everest, a drop in the Ganga, part of a cloud over the Arabian Sea, or even inside a dinosaur 65 million years ago! Water keeps changing form and traveling — it's the ultimate shapeshifter. 💧🌨️☁️",
      visual: '🌊',
      type: 'hook',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Water exists in THREE forms called STATES — and it's the same water molecules, just behaving differently! LIQUID water flows and takes the shape of its container. SOLID ice is hard and keeps its shape. GASEOUS water vapour is invisible and floats in air. Same water, three avatars! 🧊💧☁️",
      visual: '✨',
      type: 'reveal',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
    {
      text: "What makes water change states? TEMPERATURE! When you heat water to 100°C, it boils and becomes steam (gas). When you cool water to 0°C, it freezes and becomes ice (solid). The magic temperatures are: 0°C = freezing point, 100°C = boiling point. These numbers are the same everywhere on Earth! 🌡️",
      visual: '🔥',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "Here's where it gets interesting! EVAPORATION happens even below boiling point — that's how wet clothes dry on a clothesline. The sun's heat gives water molecules enough energy to escape into the air, one by one. CONDENSATION is the reverse — when water vapour cools (like on a cold glass of lassi), it turns back to liquid droplets! 👕☀️",
      visual: '🌤️',
      type: 'explain',
      bgGradient: 'from-yellow-100 to-amber-100',
    },
    {
      text: "This endless cycle — evaporation from oceans, condensation into clouds, precipitation as rain, flowing back to oceans — is the WATER CYCLE. It's powered by the Sun and has been running for billions of years! The monsoon rains that water India's crops? That's the water cycle bringing ocean water to our fields. 🌧️🌾",
      visual: '🔄',
      type: 'explain',
      bgGradient: 'from-emerald-100 to-teal-100',
    },
    {
      text: "Every glass of water connects you to the entire planet. The tea you drink contains water that was once in the clouds over Mumbai, the rivers of Brazil, the ice caps of Antarctica. We all share the same water — there's no 'new' water being made. That's why keeping water clean isn't just for us, it's for everyone and everything that comes after. 🌍💙",
      visual: '🤝',
      type: 'connection',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
  ],

  whyLearnThis:
    "Understanding water's states explains weather (rain, snow, fog), climate, cooking (boiling, steaming), refrigeration, and even your own body (sweat evaporating to cool you). Water is essential for all life, and knowing how it behaves helps us use it wisely, predict weather, and understand why conservation matters.",

  whereUsedInLife: [
    {
      example: 'Cooking: Boiling & Steaming',
      description:
        'When Amma boils rice or steams idlis, she uses the transition from liquid to gas. The steam carries heat to cook food evenly!',
      icon: '🍚',
    },
    {
      example: 'Drying Clothes on Clothesline',
      description:
        "Wet clothes dry because water evaporates into the air — no boiling needed! Wind and sun speed up evaporation.",
      icon: '👕',
    },
    {
      example: 'Refrigerators & AC',
      description:
        "These appliances use evaporation to absorb heat and condensation to release it. That's how they cool your room and food!",
      icon: '❄️',
    },
    {
      example: 'Monsoon & Agriculture',
      description:
        "India's farming depends on the water cycle. Ocean water evaporates, forms monsoon clouds, and rains on our crops!",
      icon: '🌾',
    },
    {
      example: 'Morning Dew',
      description:
        'Those water drops on grass in the morning? Water vapour in night air condensed when it touched cold surfaces.',
      icon: '🌿',
    },
  ],

  value: {
    title: 'Water Connects Us All',
    message:
      "There's no 'my water' and 'your water' — the water cycle connects every person, animal, and plant on Earth. When we pollute water, we pollute it for everyone. When we save water, we save it for future generations. The water you waste today might have been someone's lifeline tomorrow.",
    action:
      'Track your water usage for one day — drinking, bathing, cooking, cleaning. Can you reduce it by even one bucket? That water will flow back into the cycle cleaner because of you!',
  },

  practiceAtHome: {
    title: 'Create Your Own Water Cycle',
    materials: [
      'A large steel bowl or pot',
      'A smaller glass or katori',
      'Hot water (with adult help)',
      'Ice cubes',
      'Plastic wrap or a plate lid',
    ],
    steps: [
      'Pour hot water into the large bowl (about 2 inches deep) — this is your "ocean"',
      'Place the small empty glass in the center of the bowl — this will "collect rain"',
      'Cover the bowl tightly with plastic wrap or a plate',
      'Put ice cubes on TOP of the cover — this creates a "cold sky"',
      'Wait 10-15 minutes and observe what happens underneath the cover',
      'You should see water droplets forming under the cover and dripping down — rain!',
    ],
    thinkAboutThis:
      'In your experiment, what acted as the Sun (providing heat for evaporation)? What acted as the cold upper atmosphere? Where did the "rain" collect? How is this like the real water cycle?',
  },

  quiz: [
    {
      question: 'At what temperature does water boil and turn into steam?',
      options: ['0°C', '50°C', '100°C', '200°C'],
      correctIndex: 2,
      explanation:
        'Water boils at 100°C at sea level. At this temperature, liquid water rapidly turns into water vapour (steam). This is called the boiling point!',
    },
    {
      question: 'How do wet clothes dry on a clothesline even without boiling?',
      options: [
        'The clothes absorb the water',
        'Water evaporates slowly even below boiling point when exposed to air and sun',
        'The water disappears forever',
        'Magic',
      ],
      correctIndex: 1,
      explanation:
        "Evaporation happens at any temperature! The sun's heat and wind give water molecules energy to escape one by one into the air, even though the water isn't boiling.",
    },
    {
      question: 'What is condensation?',
      options: [
        'Water turning into ice',
        'Water vapour cooling and turning back into liquid water droplets',
        'Water boiling',
        'Water getting dirty',
      ],
      correctIndex: 1,
      explanation:
        "Condensation is when water vapour (gas) cools down and changes back into liquid water. You see this when droplets form on a cold glass of water — that's water vapour from the air condensing!",
    },
  ],

  relatedTopics: [
    { name: 'Temperature & Measurement', emoji: '🌡️', lessonId: 'temperature-measurement' },
    { name: 'Weather & Climate', emoji: '🌤️', lessonId: 'weather-climate' },
    { name: 'Water Conservation', emoji: '💧', lessonId: 'water-conservation' },
  ],
};

export default statesOfWaterLesson;
