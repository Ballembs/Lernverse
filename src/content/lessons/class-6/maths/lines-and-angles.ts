import type { Lesson } from '@/types';

export const linesAndAnglesLesson: Lesson = {
  id: 'lines-and-angles',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 2: Lines and Angles',
  topic: 'The Building Blocks of Everything',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Look around you. The edge of your book — that's a LINE. The corner where two walls meet — that's an ANGLE. The door that opens and closes — it's sweeping through angles! Every building, every road, every design starts with lines and angles. Understanding them is like learning the alphabet before writing stories! 📏📐",
      visual: '🏗️',
      type: 'hook',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
    {
      text: "A LINE goes on forever in both directions — we can't draw the whole thing, so we draw part of it with arrows. A LINE SEGMENT has two endpoints (like the edge of your ruler). A RAY starts at one point and goes on forever in one direction (like a torch beam!). These are the building blocks of all shapes! 🔦",
      visual: '➡️',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "An ANGLE is formed when two rays share the same starting point (vertex). We measure angles in DEGREES (°). A full turn is 360°, a half turn is 180° (straight line), and a quarter turn is 90° (right angle — like the corner of your book!). Ancient Indians used angles to build perfect temples and calculate astronomical positions! 🛕",
      visual: '📐',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "Types of angles: ACUTE angles are sharp and small (less than 90°, like a pizza slice). RIGHT angles are exactly 90° (like an 'L' shape). OBTUSE angles are wide (between 90° and 180°, like an open book). STRAIGHT angles are 180° (a flat line). REFLEX angles are more than 180° (like the big part of a pie when you take a small slice)! 🍕",
      visual: '🔺',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "When two lines cross, they form INTERSECTING LINES. If they cross at 90°, they're PERPENDICULAR (like a plus sign +). Lines that never meet, no matter how far extended, are PARALLEL (like railway tracks 🛤️). Understanding these relationships helps architects, engineers, and artists create balanced designs!",
      visual: '✖️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "The ancient Indian text Sulba Sutras (800 BCE) contains precise geometric constructions for building fire altars — they knew how to create perfect right angles and parallel lines! Today, from the gridlines of Delhi to the geometry of cricket pitches, lines and angles shape our world. You're learning what temple builders knew millennia ago! 🇮🇳",
      visual: '🏛️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Lines and angles are the foundation of geometry, architecture, engineering, and design. Understanding them helps you read maps, follow directions, build things, and appreciate the mathematical beauty in structures around you — from the Taj Mahal to modern skyscrapers.",

  whereUsedInLife: [
    {
      example: 'Architecture & Construction',
      description:
        'Every building needs walls at right angles, parallel beams, and precise angle calculations. A slight error in angles can make a building unsafe!',
      icon: '🏠',
    },
    {
      example: 'Sports',
      description:
        'Cricket players calculate the angle of the bat to direct the ball. In carrom, you use angles to pocket coins. Pool and snooker are all about angles!',
      icon: '🏏',
    },
    {
      example: 'Road Design',
      description:
        'Road intersections, highway turns, and railway crossings all require careful angle planning for safety. Sharp angles slow traffic; gentle angles allow smooth flow.',
      icon: '🛣️',
    },
    {
      example: 'Art & Design',
      description:
        'From rangoli to modern logos, artists use lines and angles to create balance and beauty. Perspective drawing depends entirely on angle calculations!',
      icon: '🎨',
    },
  ],

  value: {
    title: 'Precision Matters',
    message:
      "A small error in angle can mean a rocket misses the Moon entirely. A slightly off perpendicular wall can make a building collapse. Life teaches us the same lesson — small deviations from the right path compound over time. Being precise and careful in small things prevents big problems later.",
    action:
      'This week, notice something in your life that depends on precision — time, measurements, or accuracy. What would happen if it were slightly off?',
  },

  practiceAtHome: {
    title: 'Angle Hunter Expedition',
    materials: [
      'Paper and pencil',
      'A protractor (or you can make one!)',
      'Your home as your laboratory',
    ],
    steps: [
      'FIND RIGHT ANGLES: Find 5 perfect right angles (90°) in your home. Hint: book corners, door frames, table edges.',
      'FIND ACUTE ANGLES: Find 3 acute angles (less than 90°). Hint: hands of a clock at certain times, roof slopes.',
      'FIND OBTUSE ANGLES: Find 3 obtuse angles (more than 90° but less than 180°). Hint: open doors, reclining chairs.',
      'PARALLEL LINES: Find 3 examples of parallel lines. Hint: ruled notebook, railway tracks, window grills.',
      'MEASURE IT: If you have a protractor, measure the angle of an open door. How many degrees is "wide open"?',
      'CLOCK ANGLES: At what time do clock hands make a right angle? (Hint: 3:00 is one answer!)',
    ],
    thinkAboutThis:
      "Why do you think most rooms have walls at right angles (90°) and not other angles? What problems would occur if walls were at 85° or 95°?",
  },

  quiz: [
    {
      question: 'An angle of 135° is called:',
      options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Reflex angle'],
      correctIndex: 2,
      explanation:
        'An obtuse angle is greater than 90° but less than 180°. Since 135° falls between 90° and 180°, it is an obtuse angle. Think of an open book — the angle between the covers is obtuse!',
    },
    {
      question: 'Two lines that never meet, even if extended infinitely, are called:',
      options: [
        'Perpendicular lines',
        'Intersecting lines',
        'Parallel lines',
        'Straight lines',
      ],
      correctIndex: 2,
      explanation:
        'Parallel lines maintain the same distance apart and never intersect, no matter how far they extend. Railway tracks are a perfect example — they stay the same distance apart all the way!',
    },
    {
      question: 'If two lines intersect at 90°, they are called:',
      options: [
        'Parallel',
        'Perpendicular',
        'Diagonal',
        'Horizontal',
      ],
      correctIndex: 1,
      explanation:
        'Perpendicular lines intersect at exactly 90° (a right angle). The + sign is formed by two perpendicular lines. The corners of your book are where perpendicular edges meet!',
    },
  ],

  relatedTopics: [
    { name: 'Playing with Constructions', emoji: '📐', lessonId: 'playing-with-constructions' },
    { name: 'Symmetry', emoji: '🦋', lessonId: 'symmetry' },
    { name: 'Perimeter and Area', emoji: '📏', lessonId: 'perimeter-and-area' },
  ],
};

export default linesAndAnglesLesson;
