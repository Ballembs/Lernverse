import type { Lesson } from '@/types';

export const temperatureMeasurementLesson: Lesson = {
  id: 'temperature-measurement',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 7: Temperature and its Measurement',
  topic: "Hot and Cold: What Your Skin Can't Tell You",
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Try this experiment: Touch a steel spoon and a wooden spoon that have been lying on the same table. The steel feels COLDER, right? But here's the surprise — they're actually the SAME temperature! Your skin lied to you! 🥄🤯",
      visual: '🤔',
      type: 'hook',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Your skin senses heat FLOW, not actual temperature. Steel conducts heat away from your warm hand faster than wood, so it FEELS colder. But to know the TRUE temperature, we need a THERMOMETER — a device that doesn't get fooled like our skin does! 🌡️",
      visual: '✨',
      type: 'reveal',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "A thermometer works on a simple principle: most materials EXPAND when heated and CONTRACT when cooled. The liquid inside (mercury or alcohol) rises when it gets warmer and falls when it gets cooler. We mark a scale on the side, and voilà — we can read the exact temperature! 📏",
      visual: '🌡️',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "Temperature is measured in DEGREES CELSIUS (°C). Some key temperatures to remember: Ice melts at 0°C, water boils at 100°C, your body is about 37°C, a hot summer day in Delhi might be 45°C, and the coldest place in India (Dras, Ladakh) has reached -45°C! 🥶🥵",
      visual: '🔢',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "There are different thermometers for different jobs. CLINICAL thermometers measure body temperature (35°C to 42°C range, with a kink that prevents the liquid from falling back). LABORATORY thermometers measure higher ranges for experiments. DIGITAL thermometers use electronic sensors and display numbers! 💉🔬",
      visual: '⚗️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "In India, we experience extreme temperatures — from the scorching Thar desert to the frozen Siachen glacier. Farmers need to know soil temperature for planting, doctors check body temperature for fever, and weather scientists track temperature for monsoon predictions. Temperature affects almost everything in life! 🌾🏥🌧️",
      visual: '🇮🇳',
      type: 'connection',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
  ],

  whyLearnThis:
    "Temperature affects everything — what you wear, what crops grow, how food is preserved, whether you're healthy. Doctors use temperature to detect fever, cooks need correct temperatures for recipes, and engineers design machines to work within temperature limits. It's a fundamental measurement in science and daily life!",

  whereUsedInLife: [
    {
      example: 'Checking for Fever',
      description:
        'Normal body temperature is about 37°C. If your thermometer shows 39°C, you have a fever and might need rest or medicine.',
      icon: '🤒',
    },
    {
      example: 'Cooking',
      description:
        'Oil for frying needs to be around 180°C. Bread bakes at 200°C. Wrong temperature = burnt or undercooked food!',
      icon: '🍳',
    },
    {
      example: 'Weather Forecasts',
      description:
        "When the weather app says 'High of 42°C tomorrow', you know to drink more water and stay in shade!",
      icon: '📱',
    },
    {
      example: 'Refrigerators',
      description:
        'Fridges keep food at about 4°C to slow down bacterial growth. Freezers go below 0°C to freeze food.',
      icon: '🧊',
    },
  ],

  value: {
    title: "Don't Trust First Impressions",
    message:
      "Just like the steel and wooden spoon tricked your skin, many things in life aren't what they first appear to be. Before judging a person, situation, or information, take time to 'measure' carefully — look at facts, not just feelings. Truth requires careful observation.",
    action:
      'This week, when you feel strongly about something, pause and ask: "Am I sensing the truth, or am I being tricked by first impressions?" Write down one instance where looking deeper changed your understanding.',
  },

  practiceAtHome: {
    title: 'The Hot and Cold Water Trick',
    materials: [
      'Three bowls or buckets',
      'Cold water (from fridge or add ice)',
      'Room temperature water',
      'Warm water (comfortable to touch, not hot!)',
      'A thermometer (optional, for verification)',
    ],
    steps: [
      'Fill one bowl with cold water, one with warm water, and one with room temperature water.',
      'Put your left hand in the cold water and right hand in the warm water. Keep them there for 30 seconds.',
      'Now put BOTH hands in the room temperature water at the same time.',
      'What do you feel? Your left hand (from cold) will feel the room temperature water as WARM. Your right hand (from warm) will feel the SAME water as COLD!',
      'This proves our skin senses temperature CHANGE, not actual temperature.',
      'If you have a thermometer, check all three bowls — notice how the numbers tell the truth!',
    ],
    thinkAboutThis:
      'If a doctor relied only on touching your forehead to check fever, could they be wrong? Why do we use thermometers in hospitals?',
  },

  quiz: [
    {
      question: 'Why does a steel spoon feel colder than a wooden spoon at the same room temperature?',
      options: [
        'Steel is actually colder than wood',
        'Wood heats up faster than steel',
        'Steel conducts heat away from your hand faster, making it feel colder',
        'Your hand is allergic to steel',
      ],
      correctIndex: 2,
      explanation:
        'Steel is a better conductor of heat than wood. It draws heat away from your warm hand quickly, making it FEEL cold. But both are actually at room temperature! This is why thermometers, not hands, give accurate readings.',
    },
    {
      question: 'What is the normal body temperature of a healthy human?',
      options: [
        '0°C',
        '25°C',
        '37°C',
        '100°C',
      ],
      correctIndex: 2,
      explanation:
        'Normal human body temperature is about 37°C (can vary slightly from 36.1°C to 37.2°C). If your temperature is significantly higher (like 39°C), you likely have a fever!',
    },
    {
      question: 'How does a liquid thermometer measure temperature?',
      options: [
        'By changing color',
        'The liquid expands when heated and contracts when cooled, moving up or down the scale',
        'By making a sound',
        'By becoming lighter or heavier',
      ],
      correctIndex: 1,
      explanation:
        'The liquid inside a thermometer (mercury or alcohol) expands when heated and rises up the tube, and contracts when cooled and falls. The scale on the side tells you the exact temperature!',
    },
  ],

  relatedTopics: [
    { name: 'States of Water', emoji: '💧', lessonId: 'states-of-water' },
    { name: 'Heat & Energy', emoji: '🔥', lessonId: 'heat-energy' },
    { name: 'Weather', emoji: '🌤️', lessonId: 'weather-climate' },
  ],
};

export default temperatureMeasurementLesson;
