import type { Lesson } from '@/types';

export const latitudesLongitudesLesson: Lesson = {
  id: 'latitudes-longitudes',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 7: Globe: Latitudes and Longitudes',
  topic: 'The Invisible Grid That Finds Any Place',
  syllabus: 'NCERT Class 6 Geography - The Earth: Our Habitat (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "How would you tell someone EXACTLY where you are on Earth? 'Near the tree' won't work if they're in another country! The solution: an invisible GRID of lines covering the entire planet. These lines — LATITUDES and LONGITUDES — give every spot on Earth a unique 'address.' It's like a game of battleship on a planet! 🌐📍",
      visual: '🗺️',
      type: 'hook',
      bgGradient: 'from-blue-200 to-cyan-200',
    },
    {
      text: "A GLOBE is a 3D model of Earth — the most accurate representation. The AXIS is the imaginary line through Earth's center from pole to pole (Earth spins on this). The EQUATOR is the imaginary line around Earth's middle, equally distant from both poles. It divides Earth into Northern and Southern Hemispheres! 🌍",
      visual: '🌐',
      type: 'reveal',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "LATITUDES (or parallels) are horizontal lines running east-west around the globe. The Equator is 0°. Lines go up to 90°N (North Pole) and 90°S (South Pole). Important lines: Tropic of Cancer (23.5°N — passes through INDIA!), Tropic of Capricorn (23.5°S), Arctic Circle (66.5°N), Antarctic Circle (66.5°S). 🔴",
      visual: '➡️',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "LONGITUDES (or meridians) are vertical lines running north-south from pole to pole. The PRIME MERIDIAN (0°) passes through Greenwich, England — this was chosen internationally. Lines go up to 180°E and 180°W (which meet at the International Date Line!). Unlike parallels, all meridians are the SAME length. 🔵",
      visual: '⬆️',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "FINDING LOCATIONS: Any place on Earth can be given as latitude + longitude. Delhi is about 28.6°N, 77.2°E. Mumbai: 19.1°N, 72.9°E. These COORDINATES are how GPS works — satellites calculate your exact lat-long! TIME ZONES are based on longitudes: Earth rotates 360° in 24 hours = 15° per hour. India follows 82.5°E (IST). ⏰🛰️",
      visual: '📍',
      type: 'explain',
      bgGradient: 'from-indigo-100 to-blue-100',
    },
    {
      text: "The Tropic of Cancer passes through 8 Indian states! India lies entirely in the Northern and Eastern hemispheres. Understanding coordinates helps pilots, ship captains, soldiers, and app developers. From ancient sailors navigating by stars to modern GPS — the quest to 'know where you are' drives human innovation! 🇮🇳✈️",
      visual: '🧭',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Coordinates are essential for navigation, map reading, GPS technology, and geography. Understanding latitudes explains climate zones. Understanding longitudes explains time zones. Every time you use Google Maps or GPS, you're using these concepts!",

  whereUsedInLife: [
    {
      example: 'GPS & Navigation',
      description:
        'Google Maps, Ola, Uber — all use latitude and longitude to pinpoint your location and guide you. GPS satellites calculate your coordinates!',
      icon: '📱',
    },
    {
      example: 'Aviation & Shipping',
      description:
        'Pilots and ship captains navigate using coordinates. Flight paths and shipping routes are planned using lat-long!',
      icon: '✈️',
    },
    {
      example: 'Delivery Services',
      description:
        'When you order food or packages, your delivery location is tracked using coordinates. That\'s how they find your home!',
      icon: '📦',
    },
    {
      example: 'Weather & Climate',
      description:
        'Weather maps use coordinates. Climate zones are defined by latitudes — that\'s why the equator is hot and poles are cold!',
      icon: '🌤️',
    },
  ],

  value: {
    title: 'Universal Systems Enable Connection',
    message:
      "Before agreed-upon coordinates, every nation had its own system — chaos! By creating a universal grid (Prime Meridian, standard time zones), the world could communicate, trade, and travel smoothly. Common standards and agreements, though boring, enable great things. Cooperation creates systems that benefit everyone.",
    action:
      'Find the coordinates of your home using Google Maps. Share them with a friend. Can they find your house using just those numbers?',
  },

  practiceAtHome: {
    title: 'Master the Globe Grid',
    materials: [
      'A globe or world map (physical or digital)',
      'Paper and ruler',
      'Phone or computer for Google Maps',
    ],
    steps: [
      'IDENTIFY LINES: On a globe or map, find the Equator, Tropic of Cancer, Tropic of Capricorn, Prime Meridian.',
      'INDIA COORDINATES: Find the approximate coordinates of Delhi, Mumbai, Chennai, and Kolkata. Which is furthest north? East?',
      'TROPIC TRACER: Trace the Tropic of Cancer across India. Which 8 states does it pass through?',
      'COORDINATE GAME: Give someone coordinates (e.g., 51.5°N, 0°W). Can they find the city? (Answer: London)',
      'TIME ZONE MATH: India follows 82.5°E for IST. London is 0°. The difference is 82.5° ÷ 15 = 5.5 hours. Verify: when it\'s noon in India, what time is it in London?',
      'GPS EXPERIMENT: Use your phone\'s GPS to find your exact coordinates. Move 10 meters and check again. How did numbers change?',
    ],
    thinkAboutThis:
      'The International Date Line is at 180° longitude. If you cross it going west, you skip ahead a day. Going east, you repeat a day! How would you explain this to someone who doesn\'t understand time zones?',
  },

  quiz: [
    {
      question: 'The Tropic of Cancer passes through India at which latitude?',
      options: ['0°', '23.5°N', '66.5°N', '90°N'],
      correctIndex: 1,
      explanation:
        'The Tropic of Cancer is at 23.5°N latitude and passes through 8 Indian states including Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.',
    },
    {
      question: 'What is the Prime Meridian and where does it pass?',
      options: [
        '0° latitude, passes through Equator',
        '0° longitude, passes through Greenwich, England',
        '90° latitude, passes through North Pole',
        '180° longitude, passes through Pacific Ocean',
      ],
      correctIndex: 1,
      explanation:
        'The Prime Meridian is 0° longitude and passes through the Royal Observatory in Greenwich, England. It was internationally agreed upon in 1884 as the starting point for measuring longitude.',
    },
    {
      question: 'How many degrees does Earth rotate in one hour, and how does this relate to time zones?',
      options: [
        '10° per hour, creating 36 time zones',
        '15° per hour, creating 24 time zones',
        '30° per hour, creating 12 time zones',
        '60° per hour, creating 6 time zones',
      ],
      correctIndex: 1,
      explanation:
        'Earth rotates 360° in 24 hours, so it rotates 15° per hour (360÷24=15). This creates 24 time zones, each roughly 15° wide. That\'s why countries 15° apart have 1 hour time difference!',
    },
  ],

  relatedTopics: [
    { name: 'Earth in Solar System', emoji: '🌍', lessonId: 'earth-in-solar-system' },
    { name: 'Motions of Earth', emoji: '🔄', lessonId: 'motions-of-earth' },
    { name: 'Maps', emoji: '🗺️', lessonId: 'maps' },
  ],
};

export default latitudesLongitudesLesson;
