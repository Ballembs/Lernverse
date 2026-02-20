import type { Lesson } from '@/types';

export const mapsLesson: Lesson = {
  id: 'maps',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 9: Maps',
  topic: 'The Art of Shrinking the World',
  syllabus: 'NCERT Class 6 Geography - The Earth: Our Habitat (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "How do you fit the entire Earth on a piece of paper? Or show someone the way to a treasure? For thousands of years, humans have drawn MAPS — flat representations of our round world. Maps are one of humanity's greatest inventions, helping us navigate, plan, and understand our planet. Let's learn to read these powerful tools! 🗺️🧭",
      visual: '📜',
      type: 'hook',
      bgGradient: 'from-amber-200 to-yellow-200',
    },
    {
      text: "A MAP is a flat drawing of Earth's surface (or part of it). While a GLOBE is accurate (3D), maps are more practical — you can fold them, show details, and cover a wall with a world map! But there's a problem: you can't flatten a ball without DISTORTION. That's why Greenland looks huge on many maps but is actually smaller than India! 🌐➡️📄",
      visual: '🗺️',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "Every map needs three things: 1) SCALE — the ratio between map distance and real distance. If 1 cm = 100 km, that's the scale. 2) DIRECTION — usually north at top. A compass rose shows N, S, E, W. 3) SYMBOLS — small pictures representing things like roads, temples, forests. The KEY/LEGEND explains all symbols! 🔑",
      visual: '📐',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "TYPES OF MAPS: PHYSICAL maps show natural features — mountains, rivers, plains (brown for highlands, green for lowlands, blue for water). POLITICAL maps show boundaries, capitals, cities. THEMATIC maps show specific info — rainfall, population, roads. Each type serves a different purpose! 🏔️🏛️📊",
      visual: '📍',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "MAP READING SKILLS: To find distance, measure on map and multiply by scale. To find direction, use the compass rose or assume north is up. Colors and contour lines show elevation. Modern maps include GPS coordinates! With practice, you can 'see' the landscape from a flat map. 🔍",
      visual: '👁️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "India has the Survey of India making official maps since 1767! Traditional Indian mapmaking goes back further — Ain-i-Akbari described regions in detail. Today, ISRO's satellites create accurate maps of India. Google Maps, Uber, Zomato — all use digital mapping. Whether ancient palm-leaf scrolls or smartphone apps, maps guide humanity! 🇮🇳📱",
      visual: '🛰️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Map reading is a fundamental skill for travel, understanding news about places, studying geography and history, urban planning, disaster response, and everyday navigation. Even in the age of GPS, understanding how maps work helps you use them better!",

  whereUsedInLife: [
    {
      example: 'Navigation Apps',
      description:
        'Google Maps, Apple Maps — you use maps daily! Understanding scale and symbols helps you use these tools better.',
      icon: '📱',
    },
    {
      example: 'Travel Planning',
      description:
        'Planning a trip? Maps show distances, routes, terrain. Physical maps help you understand if you\'ll cross mountains or plains!',
      icon: '✈️',
    },
    {
      example: 'News Understanding',
      description:
        'News mentions places constantly — Kashmir, Arunachal, Ukraine. Maps help you understand WHERE events happen and WHY it matters.',
      icon: '📰',
    },
    {
      example: 'Emergency & Disaster',
      description:
        'During floods or earthquakes, maps show affected areas and evacuation routes. NDMA uses maps for disaster planning!',
      icon: '🚨',
    },
  ],

  value: {
    title: 'Perspective Shapes Understanding',
    message:
      "Maps can distort reality — making some countries look bigger or more central than others. The projection you choose reflects your perspective. Similarly, in life, your viewpoint shapes your understanding. Always ask: What am I NOT seeing? Whose perspective is missing? Good decisions need multiple maps — multiple perspectives.",
    action:
      'Compare a typical world map (Mercator projection) with a globe. Which places look distorted on the map? Why might this affect how people view the world?',
  },

  practiceAtHome: {
    title: 'Become a Map Master',
    materials: [
      'An atlas or printed maps',
      'Ruler and paper',
      'Google Maps on phone',
      'Colored pencils for making maps',
    ],
    steps: [
      'SCALE CHALLENGE: On a map of India, measure the distance from Delhi to Mumbai in cm. Find the scale. Calculate actual distance in km.',
      'SYMBOL HUNT: Open a map and identify 10 different symbols. What does each mean? Check the legend.',
      'DIRECTION GAME: Without looking at your phone, point to where North is from your current location. Now verify with compass app!',
      'DRAW YOUR NEIGHBORHOOD: Make a map of your street. Include your house, neighbors, shops, roads. Add a scale and north arrow!',
      'COMPARE MAPS: Find a physical map and political map of the same area. What does each show? What does each hide?',
      'TREASURE MAP: Create a treasure map of your home or park for someone else. Can they find the "treasure" using your map?',
    ],
    thinkAboutThis:
      'Why is north usually "up" on maps? Is there really an "up" in space? Who decided this, and could maps work differently?',
  },

  quiz: [
    {
      question: 'What are the three essential components of a map?',
      options: [
        'Mountains, rivers, and cities',
        'Scale, direction, and symbols',
        'Colors, lines, and words',
        'North, South, and East',
      ],
      correctIndex: 1,
      explanation:
        'Every map needs: SCALE (relationship between map and real distance), DIRECTION (usually with north indicated), and SYMBOLS (with a key/legend explaining them). Without these, a map is incomplete!',
    },
    {
      question: 'On a map, 1 cm represents 50 km. The distance between two cities on the map is 4 cm. What is the actual distance?',
      options: ['54 km', '150 km', '200 km', '250 km'],
      correctIndex: 2,
      explanation:
        'If 1 cm = 50 km, then 4 cm = 4 × 50 = 200 km. Understanding scale helps you calculate real distances from maps!',
    },
    {
      question: 'Which type of map shows mountains, rivers, and plains?',
      options: ['Political map', 'Physical map', 'Thematic map', 'Road map'],
      correctIndex: 1,
      explanation:
        'Physical maps show natural features of the Earth — mountains (usually brown), plains (usually green), water bodies (blue), and deserts. They use colors and contour lines to show elevation!',
    },
  ],

  relatedTopics: [
    { name: 'Latitudes & Longitudes', emoji: '🌐', lessonId: 'latitudes-longitudes' },
    { name: 'Earliest Cities', emoji: '🏙️', lessonId: 'earliest-cities' },
    { name: 'Major Domains of Earth', emoji: '🌏', lessonId: 'major-domains-of-earth' },
  ],
};

export default mapsLesson;
