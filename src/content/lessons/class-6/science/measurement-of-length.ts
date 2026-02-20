import type { Lesson } from '@/types';

export const measurementOfLengthLesson: Lesson = {
  id: 'measurement-of-length',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 5: Measurement of Length and Motion',
  topic: "Why Your Foot Isn't a Ruler",
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Imagine you're buying cloth at a shop in ancient India. The shopkeeper measures using his forearm — from elbow to fingertip. But wait... your forearm is different from his! Who decides how much cloth you actually get? This was a real problem for thousands of years! 📏🤔",
      visual: '🛒',
      type: 'hook',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "That's why humans invented STANDARD UNITS — measurements that everyone agrees on! Today, the whole world uses the METRIC SYSTEM. Length is measured in METRES (m). One metre is the same in India, Japan, Brazil, or anywhere else. No more confusion! 🌍✅",
      visual: '📐',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "But sometimes a metre is too big or too small. For your height, metres work fine. But for the thickness of a hair? Way too big! That's why we have: KILOMETRE (km) = 1000 metres (for long distances like Delhi to Mumbai), CENTIMETRE (cm) = 1/100 of a metre (for your notebook), MILLIMETRE (mm) = 1/1000 of a metre (for tiny things like ant legs)! 🔍",
      visual: '🔢',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "To measure correctly, you need to avoid ERRORS. Always place the ruler with '0' at the starting point. Read the scale at EYE LEVEL (not from the side — that causes 'parallax error'). And use the right tool: a metre scale for your desk, a measuring tape for your waist, a kilometre marker for roads! 👁️",
      visual: '✨',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Now let's talk MOTION — when something changes its position. Motion can be: STRAIGHT LINE (car on highway), CIRCULAR (fan blade, Earth around Sun), OSCILLATORY (swing going back and forth), or IRREGULAR (a butterfly flying). Understanding motion helps us describe everything from planets to playgrounds! 🚗🎡",
      visual: '🏃',
      type: 'explain',
      bgGradient: 'from-orange-100 to-red-100',
    },
    {
      text: "The ancient Harappan civilization (4,500 years ago!) had standardized weights and measures — their bricks were all the same ratio! India gave the world the decimal system. Today, whether ISRO launches a satellite or a tailor stitches your clothes — accurate measurement is the foundation of everything precise. 🚀🧵",
      visual: '🇮🇳',
      type: 'connection',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
  ],

  whyLearnThis:
    "Measurement is the language of science and daily life. Doctors measure your temperature, engineers measure buildings, shopkeepers measure goods. Wrong measurements can mean wrong medicine doses, collapsed buildings, or unfair trade. Accuracy matters!",

  whereUsedInLife: [
    {
      example: 'Tailoring & Clothes',
      description:
        'The tailor measures your chest, waist, and arm length in centimetres to stitch clothes that fit perfectly.',
      icon: '👔',
    },
    {
      example: 'Cooking Recipes',
      description:
        'Recipes say "add 200ml milk" or "2 cups rice". Standard measurements ensure the dish turns out right every time!',
      icon: '🍳',
    },
    {
      example: 'Sports Records',
      description:
        'Usain Bolt ran 100 metres in 9.58 seconds. Without precise measurement, we couldn\'t have world records or fair races!',
      icon: '🏃',
    },
    {
      example: 'Medicine Dosage',
      description:
        'Doctors prescribe "5ml of cough syrup" not "a little bit". Wrong measurement in medicine can be dangerous!',
      icon: '💊',
    },
  ],

  value: {
    title: 'Honesty in Measurement',
    message:
      "Standard units exist because they represent fairness and trust. When a shopkeeper gives you exactly 1 kg of rice, that's honesty. When scientists share data using standard units, others can verify their work. Accurate measurement is truthfulness in action.",
    action:
      'Find something at home that is sold by measurement (rice, oil, cloth). Check if the actual quantity matches what the label says. This is how we keep trade fair!',
  },

  practiceAtHome: {
    title: 'Measure Without a Ruler',
    materials: [
      'Objects around your home (book, phone, table, etc.)',
      'Your hand span (tip of thumb to tip of little finger when spread)',
      'A proper ruler or measuring tape for verification',
      'Paper and pen',
    ],
    steps: [
      'First, measure your hand span using a ruler. Write down: "My hand span = ___ cm"',
      'Now measure 5 objects using ONLY your hand span. Example: "My book is 2 hand spans long"',
      'Convert to centimetres: If your hand span is 15 cm and the book is 2 hand spans, then book = 30 cm.',
      'Verify with the ruler. How close were you?',
      'Try the same with a friend whose hand span is different. Do you get the same answers?',
      'This shows why we need STANDARD units that don\'t depend on whose body we use!',
    ],
    thinkAboutThis:
      'If two friends with different hand spans both measured a table, they\'d get different numbers. This is exactly the problem ancient people faced! How did standard units solve this?',
  },

  quiz: [
    {
      question: 'Why do we need standard units of measurement?',
      options: [
        'To make science more difficult',
        'So everyone gets the same result when measuring the same thing',
        'Because body parts are too accurate',
        'To confuse shopkeepers',
      ],
      correctIndex: 1,
      explanation:
        'Standard units (like metre, kilogram) ensure that everyone, everywhere gets the same measurement for the same thing. Your hand span might be different from mine, but 1 metre is the same for both of us!',
    },
    {
      question: 'Which unit would you use to measure the distance from Delhi to Chennai?',
      options: [
        'Millimetres',
        'Centimetres',
        'Metres',
        'Kilometres',
      ],
      correctIndex: 3,
      explanation:
        'Delhi to Chennai is about 2,200 km. Using metres (2,200,000 m) or centimetres would give huge, impractical numbers. Kilometres are perfect for long distances between cities!',
    },
    {
      question: 'A fan blade spinning around shows which type of motion?',
      options: [
        'Straight line motion',
        'Circular motion',
        'Oscillatory motion',
        'No motion',
      ],
      correctIndex: 1,
      explanation:
        'A fan blade moves in a circle around a fixed centre point — this is circular motion. The Earth orbiting the Sun and a merry-go-round are other examples of circular motion!',
    },
  ],

  relatedTopics: [
    { name: 'Time Measurement', emoji: '⏰', lessonId: 'time-measurement' },
    { name: 'Speed & Distance', emoji: '🚗', lessonId: 'speed-distance' },
    { name: 'Scientific Method', emoji: '🔬', lessonId: 'wonderful-world-of-science' },
  ],
};

export default measurementOfLengthLesson;
