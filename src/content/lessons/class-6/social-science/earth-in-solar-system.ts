import type { Lesson } from '@/types';

export const earthInSolarSystemLesson: Lesson = {
  id: 'earth-in-solar-system',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 6: The Earth in the Solar System',
  topic: 'Our Cosmic Address',
  syllabus: 'NCERT Class 6 Geography - The Earth: Our Habitat (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "If an alien asked for your address, what would you say? House number, street, city, country... but what about PLANET? SOLAR SYSTEM? GALAXY? Let's zoom out and discover your COSMIC ADDRESS. You live on Earth, in the Solar System, in the Milky Way Galaxy, in the Universe. Let's explore your neighborhood — the REALLY big one! 🌍🚀",
      visual: '🏠',
      type: 'hook',
      bgGradient: 'from-indigo-200 to-purple-200',
    },
    {
      text: "Our SOLAR SYSTEM has one STAR (the Sun) at the center, with 8 PLANETS orbiting it. The Sun is a giant ball of burning gases providing heat and light — without it, no life! The planets in order: Mercury, Venus, EARTH, Mars (inner/rocky), Jupiter, Saturn, Uranus, Neptune (outer/gas giants). Remember: My Very Educated Mother Just Showed Us Newspapers! 🌞",
      visual: '☀️',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "EARTH is the 3rd planet from the Sun — in the 'Goldilocks Zone': not too hot, not too cold, JUST RIGHT for liquid water and life! We have an atmosphere (air), oceans, and the right temperature. Earth is a bit flat at the poles and bulging at the equator — a shape called GEOID (earth-shaped!). Our Moon orbits us, causing tides. 🌎💧",
      visual: '🌍',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Beyond planets, our solar system has DWARF PLANETS (Pluto!), ASTEROIDS (rocky debris, mostly between Mars and Jupiter), COMETS (icy objects with tails), and METEORS (shooting stars when they burn up in our atmosphere). The solar system is BIG — light from the Sun takes 8 minutes to reach Earth, but 4 HOURS to reach Neptune! 🌠☄️",
      visual: '💫',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "STARS are distant suns. Patterns of stars are CONSTELLATIONS — ancient people saw shapes like Saptarishi (Big Dipper), Orion the Hunter. The POLE STAR (Dhruv Tara) always points north — sailors used it for navigation! The band of stars across the sky is our MILKY WAY GALAXY — home to 100-400 BILLION stars. And there are billions of galaxies! 🌌",
      visual: '⭐',
      type: 'explain',
      bgGradient: 'from-slate-100 to-gray-200',
    },
    {
      text: "India's space program (ISRO) has explored our solar system: Chandrayaan to the Moon, Mangalyaan to Mars, and Aditya-L1 to study the Sun! Ancient Indian astronomers like Aryabhata calculated Earth's rotation 1,500 years ago. From Vedic astronomy to modern ISRO, Indians have always been stargazers! 🇮🇳🛰️",
      visual: '🚀',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding our place in the solar system gives perspective on life and Earth. It's essential for understanding seasons, eclipses, space exploration, and why we must protect our unique planet. Space science also inspires technology and innovation!",

  whereUsedInLife: [
    {
      example: 'Satellites & Communication',
      description:
        'Your TV, GPS, weather forecasts — all depend on satellites orbiting Earth. Understanding orbits requires knowing our solar system!',
      icon: '📡',
    },
    {
      example: 'Navigation',
      description:
        'The Pole Star and constellations guided sailors for centuries. Even today, astronauts use star navigation as backup!',
      icon: '🧭',
    },
    {
      example: 'Calendars & Festivals',
      description:
        'Hindu calendar is based on Moon phases. Makar Sankranti marks Earth\'s position relative to Sun. Astronomy shapes culture!',
      icon: '📅',
    },
    {
      example: 'Space Careers',
      description:
        'ISRO scientists, astronauts, astrophysicists — all build on this foundation. India\'s space program creates exciting opportunities!',
      icon: '👨‍🚀',
    },
  ],

  value: {
    title: 'Perspective & Humility',
    message:
      "Earth is one planet among eight, orbiting one star among billions, in one galaxy among billions. All of human history happened on this tiny 'pale blue dot.' This should make us humble about our problems and united in protecting our fragile home. We're all Earthlings first!",
    action:
      'On a clear night, go outside and look up. Find the Moon, a planet (bright steady light), and the Milky Way (band of stars). Feel your cosmic address!',
  },

  practiceAtHome: {
    title: 'Create Your Solar System',
    materials: [
      'Paper and colors (or modelling clay)',
      'String or chalk for orbits',
      'Torch for Sun experiment',
      'A clear night sky',
    ],
    steps: [
      'SCALE MODEL: Draw or make the 8 planets. Challenge: Keep them roughly to scale! (Hint: Jupiter is 11 times Earth\'s diameter)',
      'PLANET ORDER: Memorize the order using "My Very Educated Mother Just Showed Us Newspapers" or make your own mnemonic!',
      'DAY-NIGHT DEMO: Use a torch (Sun) and a ball (Earth). Spin the ball slowly. See how one side has day while the other has night?',
      'STARGAZING: Go outside at night. Find the Moon, identify a constellation (Saptarishi/Big Dipper is easiest), and look for planets (bright, steady lights that don\'t twinkle).',
      'COSMIC ADDRESS: Write your full cosmic address: Name, House, Street, City, State, Country, Planet Earth, Solar System, Milky Way Galaxy, Universe!',
      'ISRO RESEARCH: Look up one ISRO mission (Chandrayaan, Mangalyaan, or Aditya-L1). What did it discover?',
    ],
    thinkAboutThis:
      'If the Sun is the size of a football, Earth would be a pea 23 meters away! Why is space so incredibly empty? And why, despite all that space, is Earth the only place we know with life?',
  },

  quiz: [
    {
      question: 'Why is Earth called the "Blue Planet"?',
      options: [
        'Because the sky is blue',
        'Because most of its surface is covered with water',
        'Because of blue colored rocks',
        'Because it\'s sad',
      ],
      correctIndex: 1,
      explanation:
        'About 71% of Earth\'s surface is covered with water (oceans, seas, rivers), which appears blue from space. That\'s why Earth is called the Blue Planet. No other planet in our solar system has liquid water on its surface!',
    },
    {
      question: 'Which planet is known as the "Red Planet"?',
      options: ['Venus', 'Jupiter', 'Mars', 'Mercury'],
      correctIndex: 2,
      explanation:
        'Mars appears red because its surface contains iron oxide (rust). It\'s also called the Red Planet. India\'s Mangalyaan (Mars Orbiter Mission) successfully orbited Mars in 2014 on the first attempt!',
    },
    {
      question: 'What is the Pole Star used for?',
      options: [
        'To predict weather',
        'To find the North direction',
        'To measure temperature',
        'To find water',
      ],
      correctIndex: 1,
      explanation:
        'The Pole Star (Dhruv Tara/Polaris) is positioned above Earth\'s north pole. It doesn\'t appear to move while other stars rotate around it. This made it invaluable for ancient travelers and sailors to find north!',
    },
  ],

  relatedTopics: [
    { name: 'Globe: Latitudes & Longitudes', emoji: '🌐', lessonId: 'latitudes-longitudes' },
    { name: 'Motions of Earth', emoji: '🔄', lessonId: 'motions-of-earth' },
    { name: 'Beyond Earth (Science)', emoji: '🚀', lessonId: 'beyond-earth' },
  ],
};

export default earthInSolarSystemLesson;
