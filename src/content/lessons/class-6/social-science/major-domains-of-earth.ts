import type { Lesson } from '@/types';

export const majorDomainsOfEarthLesson: Lesson = {
  id: 'major-domains-of-earth',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 10: Major Domains of the Earth',
  topic: 'The Four Realms of Our Planet',
  syllabus: 'NCERT Class 6 Geography - The Earth: Our Habitat (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "Earth is unique — it has land, water, air, AND life! These form four interconnected 'spheres' or domains: LITHOSPHERE (land), HYDROSPHERE (water), ATMOSPHERE (air), and BIOSPHERE (life). Remove any one, and life as we know it would be impossible. Let's explore each realm of our incredible planet! 🌍💧💨🌿",
      visual: '🌏',
      type: 'hook',
      bgGradient: 'from-blue-200 to-green-200',
    },
    {
      text: "LITHOSPHERE: The solid outer layer of Earth — all the land we stand on! It includes CONTINENTS (7 major: Asia, Africa, North America, South America, Antarctica, Europe, Australia) and OCEAN FLOORS. Only 29% of Earth's surface is land. The lithosphere has mountains, plateaus, plains, valleys, and deserts. India is part of Asia, the largest continent! 🏔️",
      visual: '⛰️',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "HYDROSPHERE: All water on Earth — oceans, seas, rivers, lakes, ice caps, groundwater, and even water vapor! 71% of Earth is covered by water. The 5 oceans: Pacific (largest), Atlantic, Indian, Southern, Arctic. India has the Indian Ocean to its south, Bay of Bengal to the east, Arabian Sea to the west. Water shapes our climate and supports life! 🌊",
      visual: '💧',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "ATMOSPHERE: The blanket of air surrounding Earth — about 1,600 km thick! It has layers: TROPOSPHERE (where weather happens, where we live), STRATOSPHERE (ozone layer), and others above. Atmosphere gives us oxygen, protects from radiation, and creates weather. Without it, Earth would be lifeless like the Moon! 🌤️",
      visual: '💨',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "BIOSPHERE: The 'life zone' — where lithosphere, hydrosphere, and atmosphere interact to support living things! It's a narrow zone: from ocean depths to mountain tops, from underground caves to the lower atmosphere. ALL life exists here — plants, animals, bacteria, fungi, and YOU! The biosphere is where magic happens. 🌿🐘🦋",
      visual: '🌳',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "India has incredible diversity across all domains: from the Himalayan peaks (lithosphere) to the Indian Ocean (hydrosphere), the monsoon winds (atmosphere), and our rich biodiversity (biosphere). All four domains interact — mountains affect wind, which brings rain, which supports forests, which produce oxygen! Everything is connected! 🇮🇳🔗",
      visual: '🔄',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding Earth's domains helps us appreciate how our planet works as an interconnected system. It's essential for understanding climate change, environmental protection, natural disasters, and sustainability. Each domain affects the others — what we do to one, we do to all!",

  whereUsedInLife: [
    {
      example: 'Environmental Science',
      description:
        'Pollution in one sphere affects others — air pollution causes acid rain (atmosphere → hydrosphere), deforestation affects climate (biosphere → atmosphere).',
      icon: '🌿',
    },
    {
      example: 'Weather Forecasting',
      description:
        'Weather happens where atmosphere, hydrosphere, and lithosphere interact. Meteorologists study all domains!',
      icon: '🌧️',
    },
    {
      example: 'Agriculture',
      description:
        'Farming depends on all four: soil (lithosphere), water (hydrosphere), air and climate (atmosphere), living organisms (biosphere).',
      icon: '🚜',
    },
    {
      example: 'Climate Change',
      description:
        'Global warming shows domain interaction — burning fuels (lithosphere) changes atmosphere, which melts ice (hydrosphere) and harms species (biosphere).',
      icon: '🌡️',
    },
  ],

  value: {
    title: 'Everything is Connected',
    message:
      "The four domains aren't separate — they constantly interact. Pollution in one affects others. A volcanic eruption (lithosphere) puts ash in air (atmosphere), which affects weather (hydrosphere) and life (biosphere). Similarly, in life, everything is connected. Your actions ripple outward. Treat the environment — and other people — knowing that everything is linked.",
    action:
      'Trace a connection: How does the lithosphere (land) in your area affect the biosphere (living things)? Think about soil, plants, animals, and humans.',
  },

  practiceAtHome: {
    title: 'Explore Earth\'s Domains',
    materials: [
      'Paper and colors',
      'Atlas or world map',
      'A walk outdoors',
      'Observation skills!',
    ],
    steps: [
      'FOUR SPHERES DIAGRAM: Draw Earth\'s four domains interacting. Show how they overlap (biosphere exists where the others meet).',
      'CONTINENT CHALLENGE: Name all 7 continents and 5 oceans. Mark them on a blank map. Which continent is largest? Smallest? Which ocean touches India?',
      'DOMAIN WALK: Take a walk outside. Identify examples of each domain: lithosphere (soil, rocks), hydrosphere (puddles, taps), atmosphere (wind, clouds), biosphere (plants, animals, people).',
      'INTERACTION MAP: In your area, find 3 examples of domains interacting. Example: Trees (biosphere) growing in soil (lithosphere), using water (hydrosphere) and air (atmosphere).',
      'ATMOSPHERE LAYERS: Draw and label the layers of atmosphere. Which layer do airplanes fly in? Where is the ozone layer?',
      'INDIA\'S DOMAINS: List features of India in each domain: major mountains (lithosphere), rivers and seas (hydrosphere), monsoons (atmosphere), wildlife (biosphere).',
    ],
    thinkAboutThis:
      'If humans are part of the biosphere, and we\'re changing the atmosphere (pollution), hydrosphere (contamination), and lithosphere (deforestation, mining), what does this mean for the future? How can we live more harmoniously with all domains?',
  },

  quiz: [
    {
      question: 'Which domain includes all the water on Earth?',
      options: ['Lithosphere', 'Atmosphere', 'Hydrosphere', 'Biosphere'],
      correctIndex: 2,
      explanation:
        'The hydrosphere includes all water on Earth — oceans, seas, rivers, lakes, ice caps, groundwater, and water vapor. It covers about 71% of Earth\'s surface!',
    },
    {
      question: 'What percentage of Earth\'s surface is land?',
      options: ['71%', '50%', '29%', '10%'],
      correctIndex: 2,
      explanation:
        'Only 29% of Earth\'s surface is land (lithosphere). The remaining 71% is water (hydrosphere). That\'s why Earth is called the "Blue Planet"!',
    },
    {
      question: 'The biosphere is special because it:',
      options: [
        'Contains the highest mountains',
        'Is where all life exists — at the interaction of other domains',
        'Has the deepest oceans',
        'Is the thickest layer of atmosphere',
      ],
      correctIndex: 1,
      explanation:
        'The biosphere is the "life zone" where lithosphere, hydrosphere, and atmosphere interact to support all living organisms. It\'s not a separate layer but exists where the other three overlap!',
    },
  ],

  relatedTopics: [
    { name: 'Motions of Earth', emoji: '🔄', lessonId: 'motions-of-earth' },
    { name: 'Nature\'s Treasures (Science)', emoji: '🌿', lessonId: 'natures-treasures' },
    { name: 'Understanding Diversity', emoji: '🤝', lessonId: 'understanding-diversity' },
  ],
};

export default majorDomainsOfEarthLesson;
