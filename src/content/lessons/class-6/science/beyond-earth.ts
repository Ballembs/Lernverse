import type { Lesson } from '@/types';

export const beyondEarthLesson: Lesson = {
  id: 'beyond-earth',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 12: Beyond Earth',
  topic: 'The Night Sky Is Your Storybook',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "On a clear night, far from city lights — perhaps in your grandmother's village — look up. Those aren't just dots. Each tiny point of light is a SUN, many bigger than ours, some with their own planets! You're looking at billions of years of light that travelled across space just to reach your eyes. The universe is unimaginably vast, and you are made of its stardust. ✨🌌",
      visual: '🌟',
      type: 'hook',
      bgGradient: 'from-indigo-200 to-purple-200',
    },
    {
      text: "Let's start close to home. Our SOLAR SYSTEM has one star (the Sun) and 8 planets orbiting it: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Remember: 'My Very Educated Mother Just Showed Us Newspapers!' Earth is the 3rd planet — not too hot, not too cold, with water and air. That's why life exists here! 🪐",
      visual: '🌍',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "The MOON is Earth's only natural satellite — it orbits us every 27 days. We see different shapes (phases) because sunlight hits different parts as it moves: New Moon → Crescent → Half → Full → and back. The Moon has no air, no water, no life. In 1969, humans walked on it. In 2023, India's Chandrayaan-3 landed near the Moon's south pole! 🌙🇮🇳",
      visual: '🌓',
      type: 'explain',
      bgGradient: 'from-gray-100 to-slate-200',
    },
    {
      text: "STARS are giant balls of burning gas, like our Sun. They look tiny because they're incredibly far away. The nearest star after the Sun (Proxima Centauri) is 4.24 LIGHT YEARS away — that means light travelling at 300,000 km/second takes over 4 years to reach us! Patterns of stars that ancient people imagined as shapes are called CONSTELLATIONS — like Saptarishi (Big Dipper) and Orion! ⭐",
      visual: '🔭',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Our Sun is part of a GALAXY called the Milky Way — a spiral of 100-400 BILLION stars! And there are BILLIONS of galaxies in the universe! Sometimes we see streaks of light — METEORS (shooting stars), which are space rocks burning up in Earth's atmosphere. Rarely, larger ones land on Earth as METEORITES! 🌠",
      visual: '🌌',
      type: 'explain',
      bgGradient: 'from-indigo-100 to-violet-100',
    },
    {
      text: "India's space program (ISRO) is world-class! We launched Mangalyaan to Mars in the first attempt, Chandrayaan to the Moon, and satellites that help with weather forecasts, GPS, and communication. Ancient Indians studied astronomy too — Aryabhata calculated Earth's rotation 1,500 years ago! From ancient rishis to modern ISRO scientists, Indians have always looked up with wonder. 🚀🇮🇳",
      visual: '🛰️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-amber-100',
    },
  ],

  whyLearnThis:
    "Understanding space puts our lives in perspective — we live on a tiny planet in a vast universe. Space science gives us satellites for communication, weather prediction, and GPS. It inspires new technology and might one day help humanity find new homes. Plus, it's incredibly beautiful and humbling!",

  whereUsedInLife: [
    {
      example: 'Satellites & Communication',
      description:
        'Your phone calls, TV channels, and internet often travel via satellites orbiting Earth. GPS uses 24+ satellites to tell you where you are!',
      icon: '📱',
    },
    {
      example: 'Weather Forecasting',
      description:
        'Weather satellites photograph clouds from space, helping predict rain, cyclones, and monsoons days in advance.',
      icon: '🌧️',
    },
    {
      example: 'Calendars & Festivals',
      description:
        'Hindu calendar is based on Moon phases. Diwali is on Amavasya (new moon), Holi on Purnima (full moon). Astronomy shapes our culture!',
      icon: '📅',
    },
    {
      example: 'Navigation',
      description:
        'Ancient sailors used stars like Dhruv Tara (Pole Star) to find North. Today, GPS satellites guide ships, planes, and your Ola/Uber!',
      icon: '🧭',
    },
  ],

  value: {
    title: 'Humility Before the Universe',
    message:
      "Earth is a pale blue dot in the vastness of space. All of human history — every war, every achievement, every person who ever lived — happened on this tiny speck. This perspective should make us humble about our problems and united in protecting our small, precious home.",
    action:
      'On the next clear night, go outside and spend 15 minutes looking at the sky. Try to find the Moon, a bright planet (Venus or Jupiter), or a constellation. Feel how small yet connected you are to the universe.',
  },

  practiceAtHome: {
    title: 'Moon Phase Diary',
    materials: [
      'A notebook',
      'Pencil',
      'Clear night sky (at least 15-20 days)',
      'Patience!',
    ],
    steps: [
      'For one month (28-30 days), observe the Moon every night at the same time.',
      'Draw the shape of the Moon you see (or note if it\'s cloudy/not visible).',
      'Label: New Moon (invisible), Crescent (C-shape), Half Moon, Gibbous (almost full), Full Moon.',
      'Note: Is it waxing (growing) or waning (shrinking)?',
      'After a month, you\'ll see the complete cycle! The Moon takes about 27-29 days to go from New Moon to New Moon.',
      'BONUS: Try to predict what shape the Moon will be tomorrow based on your observations.',
    ],
    thinkAboutThis:
      'Why do we always see the same side of the Moon from Earth? (Hint: The Moon rotates at the same speed as it orbits Earth!) What might be on the side we never see?',
  },

  quiz: [
    {
      question: 'How many planets are in our solar system?',
      options: [
        '7',
        '8',
        '9',
        '10',
      ],
      correctIndex: 1,
      explanation:
        'There are 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Pluto was reclassified as a "dwarf planet" in 2006 because it hasn\'t cleared its orbit of other objects.',
    },
    {
      question: 'Why do we see different phases of the Moon?',
      options: [
        'The Moon changes shape',
        'Earth\'s shadow falls on the Moon',
        'Different amounts of the sunlit Moon are visible as it orbits Earth',
        'The Sun moves around the Moon',
      ],
      correctIndex: 2,
      explanation:
        'The Moon doesn\'t produce its own light — it reflects sunlight. As the Moon orbits Earth, we see different portions of its sunlit half. That\'s why we see phases from New Moon to Full Moon and back.',
    },
    {
      question: 'What is a constellation?',
      options: [
        'A type of planet',
        'A pattern of stars that people imagined as a shape',
        'A shooting star',
        'The Moon\'s orbit',
      ],
      correctIndex: 1,
      explanation:
        'A constellation is a group of stars that ancient people connected to form imaginary patterns — like Orion the Hunter or Saptarishi (Big Dipper). The stars in a constellation aren\'t actually close to each other in space; they just appear grouped from Earth.',
    },
  ],

  relatedTopics: [
    { name: 'ISRO & Space Missions', emoji: '🚀', lessonId: 'isro-missions' },
    { name: 'Light & Shadows', emoji: '🌓', lessonId: 'light-shadows' },
    { name: 'Ancient Indian Astronomy', emoji: '🔭', lessonId: 'indian-astronomy' },
  ],
};

export default beyondEarthLesson;
