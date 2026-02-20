import type { Lesson } from '@/types';

export const motionsOfEarthLesson: Lesson = {
  id: 'motions-of-earth',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 8: Motions of the Earth',
  topic: 'Why Do Days and Seasons Change?',
  syllabus: 'NCERT Class 6 Geography - The Earth: Our Habitat (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "The Sun 'rises' in the east and 'sets' in the west — but wait, the Sun doesn't actually move! WE are moving! Earth spins like a top AND orbits the Sun like a merry-go-round — simultaneously! These two movements give us day-night cycles AND seasons. Let's understand the dance that creates our daily reality! 🌍💃",
      visual: '🔄',
      type: 'hook',
      bgGradient: 'from-amber-200 to-orange-200',
    },
    {
      text: "ROTATION: Earth spins on its axis (an imaginary line through the poles) like a top. One complete spin = 24 hours = 1 day. The side facing the Sun has DAY, the other side has NIGHT. Earth rotates west to east — that's why the Sun appears to rise in the east! At the equator, you're moving at 1,670 km/h — but you don't feel it! 🌅",
      visual: '🌓',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "REVOLUTION: While spinning, Earth also ORBITS the Sun — one complete orbit = 365.25 days = 1 year. That extra .25 day is why we have a leap year every 4 years! Earth's orbit is slightly elliptical (oval), but that's NOT why we have seasons. The secret is Earth's TILT! 🎢",
      visual: '☀️',
      type: 'explain',
      bgGradient: 'from-yellow-100 to-amber-100',
    },
    {
      text: "Earth's axis is tilted at 23.5° from vertical. As Earth orbits, this tilt causes different parts to receive more direct sunlight at different times. When the Northern Hemisphere tilts TOWARD the Sun = SUMMER (June) — longer days, direct rays, hot. When it tilts AWAY = WINTER (December) — shorter days, slanting rays, cold. India experiences all seasons because of this! 🌸❄️",
      visual: '🌡️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "Special dates: SUMMER SOLSTICE (June 21) — longest day in Northern Hemisphere. WINTER SOLSTICE (Dec 22) — shortest day. EQUINOXES (March 21, Sep 23) — equal day and night everywhere. On equinoxes, the Sun is directly over the Equator. Note: Southern Hemisphere has OPPOSITE seasons! 📅",
      visual: '📆',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "This affects EVERYTHING: India's monsoon is related to Earth's tilt and heating patterns. Crop cycles follow seasons. Festivals like Makar Sankranti mark the Sun's 'movement' northward. Ancient Indians understood these motions — our calendars and astronomy traditions are based on precise observations of Earth's dance with the Sun! 🇮🇳☀️",
      visual: '🌾',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Earth's motions affect everything — our daily routine, agriculture, climate, festivals, and even our health (vitamin D from sunlight!). Understanding them helps us appreciate the precision of our planet and explain everyday phenomena like seasons and time zones.",

  whereUsedInLife: [
    {
      example: 'Agriculture',
      description:
        'Farmers plant and harvest based on seasons. Rabi crops in winter, Kharif in monsoon — all timed to Earth\'s position!',
      icon: '🌾',
    },
    {
      example: 'Festivals',
      description:
        'Makar Sankranti (Sun enters Capricorn), Pongal, Lohri — many festivals mark solstices and changing seasons.',
      icon: '🎊',
    },
    {
      example: 'Energy & Architecture',
      description:
        'Buildings are designed based on sun angles in different seasons. Solar panels are tilted based on latitude and seasons!',
      icon: '🏠',
    },
    {
      example: 'Daily Routine',
      description:
        'School timings, work hours, streetlight schedules — all adjust to the changing length of day throughout the year.',
      icon: '⏰',
    },
  ],

  value: {
    title: 'Change is Constant',
    message:
      "Earth never stops moving — it rotates, revolves, and this constant motion creates our daily and yearly cycles. Similarly, life is constant motion and change. Seasons change, days turn to nights, years pass. Embrace change as natural and inevitable. The only constant in the universe is movement!",
    action:
      'For one week, note what time the sun sets each day. Is it getting earlier or later? What does this tell you about where we are in the year?',
  },

  practiceAtHome: {
    title: 'Earth Motion Experiments',
    materials: [
      'A ball or orange (Earth)',
      'A torch or lamp (Sun)',
      'A stick or pencil (axis)',
      'Dark room for demonstrations',
    ],
    steps: [
      'ROTATION DEMO: Push a stick through an orange (tilt it slightly). Shine a torch on it. Slowly rotate the orange — see how one side has "day" and the other "night"?',
      'REVOLUTION DEMO: Keep the torch fixed (Sun). Walk in a circle around it while holding the tilted orange. See how sometimes North tilts toward light, sometimes away?',
      'SHADOW EXPERIMENT: Place a stick in the ground on a sunny day. Mark the shadow every hour. How does it move? Why?',
      'SUNRISE-SUNSET LOG: For a week, note sunrise and sunset times (from newspaper or phone). How many minutes of daylight are you gaining or losing daily?',
      'SEASON TRACKER: Mark today\'s date. Is the Northern Hemisphere tilted toward or away from the Sun right now? How do you know from the current season?',
      'GLOBE PRACTICE: On a globe, identify where it\'s day and night right now. Where is it summer? Winter?',
    ],
    thinkAboutThis:
      'If Earth\'s axis wasn\'t tilted but perfectly vertical, what would happen to seasons? Would there be seasons at all? What would this mean for life on Earth?',
  },

  quiz: [
    {
      question: 'What causes day and night on Earth?',
      options: [
        'The Sun moving around Earth',
        'Earth\'s rotation on its axis',
        'The Moon blocking the Sun',
        'Clouds covering the sky',
      ],
      correctIndex: 1,
      explanation:
        'Earth rotates (spins) on its axis once every 24 hours. The side facing the Sun has day, while the opposite side has night. It\'s Earth that moves, not the Sun!',
    },
    {
      question: 'What causes seasons on Earth?',
      options: [
        'Earth\'s distance from the Sun changing',
        'The Sun becoming hotter and cooler',
        'Earth\'s axis being tilted at 23.5°',
        'The Moon\'s gravitational pull',
      ],
      correctIndex: 2,
      explanation:
        'Earth\'s axis is tilted at 23.5° from vertical. As Earth orbits the Sun, this tilt causes different hemispheres to receive more direct sunlight at different times, creating seasons. Distance from Sun barely changes!',
    },
    {
      question: 'On June 21 (Summer Solstice), the Northern Hemisphere experiences:',
      options: [
        'Shortest day and longest night',
        'Longest day and shortest night',
        'Equal day and night',
        'No sunlight at all',
      ],
      correctIndex: 1,
      explanation:
        'June 21 is the Summer Solstice in the Northern Hemisphere — the longest day of the year. The North Pole is tilted most toward the Sun. In India, this means maximum daylight hours!',
    },
  ],

  relatedTopics: [
    { name: 'Earth in Solar System', emoji: '🌍', lessonId: 'earth-in-solar-system' },
    { name: 'Latitudes & Longitudes', emoji: '🌐', lessonId: 'latitudes-longitudes' },
    { name: 'Major Domains of Earth', emoji: '🌏', lessonId: 'major-domains-of-earth' },
  ],
};

export default motionsOfEarthLesson;
