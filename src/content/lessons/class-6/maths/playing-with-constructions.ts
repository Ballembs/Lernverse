import type { Lesson } from '@/types';

export const playingWithConstructionsLesson: Lesson = {
  id: 'playing-with-constructions',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 8: Playing with Constructions',
  topic: 'Drawing with Mathematical Precision',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Ancient Indians built temples like Konark and Khajuraho with PERFECT geometry — no digital tools, no computers! How? Using just a COMPASS and a STRAIGHTEDGE, they could construct any angle, any shape, with exact precision. These same tools, unchanged for 3,000 years, are in your geometry box today! You're about to learn the art of mathematical construction! 🏛️📐",
      visual: '🧭',
      type: 'hook',
      bgGradient: 'from-amber-200 to-yellow-200',
    },
    {
      text: "CONSTRUCTION means creating geometric figures with EXACT measurements — not sketching or estimating. A compass draws perfect circles and arcs. A ruler (straightedge) draws straight lines and measures length. Together, they're incredibly powerful! Ancient geometers could construct things we'd think require modern technology. 🔧",
      visual: '📏',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "BASIC CONSTRUCTIONS: To draw a line segment of 5.6 cm, mark a point, set compass to 5.6 cm (using ruler), draw an arc, connect. To copy a segment, measure it with compass and transfer. To construct a CIRCLE, fix the compass at center, keep one leg fixed, rotate the other 360°. Radius is the fixed distance! ⭕",
      visual: '⭕',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "PERPENDICULAR BISECTOR: This line cuts a segment exactly in half at 90°! Method: From both endpoints, draw arcs with compass (radius > half the segment). Where arcs cross, draw a line. This line is perpendicular to the segment AND bisects it! Ancient builders used this to find center points and right angles. ✂️",
      visual: '⊥',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "ANGLE CONSTRUCTIONS: To bisect (cut in half) any angle: From the vertex, draw an arc cutting both arms. From those points, draw two arcs that intersect. Connect vertex to intersection — you've divided the angle perfectly in half! You can construct 60°, 90°, 45°, 30° angles using just compass and ruler! 📐",
      visual: '📐',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "The Sulba Sutras (800 BCE) contain precise construction methods for altars — including the Pythagorean theorem, 1,000 years before Pythagoras! Today, architects use CAD software, but the underlying principles are the same. Learning compass constructions trains your mind to think precisely and understand why geometry works! 🇮🇳",
      visual: '🏗️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Geometric constructions develop precision, spatial reasoning, and problem-solving skills. They show you WHY geometry works, not just how to calculate. These skills transfer to engineering, architecture, design, and any field requiring exact specifications.",

  whereUsedInLife: [
    {
      example: 'Architecture & Engineering',
      description:
        'Architects draft blueprints using construction principles. Even with computers, understanding manual construction helps you think geometrically!',
      icon: '🏛️',
    },
    {
      example: 'Art & Design',
      description:
        'Mandalas, rangoli, geometric art — all use construction principles. Perfect circles, symmetrical patterns, and precise divisions create beauty!',
      icon: '🎨',
    },
    {
      example: 'Navigation',
      description:
        'Finding directions, creating maps, determining positions — all require understanding circles, angles, and precise measurements.',
      icon: '🧭',
    },
    {
      example: 'Sports Field Marking',
      description:
        "Cricket circles, football penalty areas, basketball three-point lines — all are constructed using these principles!",
      icon: '🏟️',
    },
  ],

  value: {
    title: 'Precision Over Speed',
    message:
      "Construction teaches patience. You can't rush a perfect perpendicular bisector. In life, too, important things deserve careful attention. A surgeon doesn't rush, an artist takes time, a programmer checks carefully. Speed is valuable, but precision is often more important. Master the art of doing things RIGHT.",
    action:
      'This week, pick one task you usually rush through. Do it with complete attention and precision. Notice the difference in quality.',
  },

  practiceAtHome: {
    title: 'Geometry Box Mastery',
    materials: [
      'Compass',
      'Ruler',
      'Pencil',
      'Plain paper (not ruled)',
      'Protractor (for verification)',
    ],
    steps: [
      'PERFECT CIRCLES: Draw circles with radii of 3cm, 4cm, and 5cm with the same center (concentric circles).',
      'LINE SEGMENT: Construct a line segment of exactly 7.3 cm. Verify with ruler.',
      'PERPENDICULAR BISECTOR: Draw a 6 cm line segment. Construct its perpendicular bisector. The bisector should cross at 3 cm mark at 90°.',
      'COPY AN ANGLE: Draw any angle. Using only compass, create an exact copy of that angle elsewhere on the paper.',
      'ANGLE BISECTOR: Draw a random angle. Bisect it using compass. Verify with protractor that both halves are equal.',
      'EQUILATERAL TRIANGLE: Construct a triangle with all sides 5 cm using only compass and ruler (hint: all angles are 60°!).',
    ],
    thinkAboutThis:
      'Why is it impossible to trisect (divide into three equal parts) any angle using only compass and straightedge? Mathematicians proved this is impossible in 1837! Some problems have no solution with limited tools.',
  },

  quiz: [
    {
      question: 'What two tools are used for geometric constructions?',
      options: [
        'Protractor and set square',
        'Compass and straightedge (ruler)',
        'Pencil and eraser',
        'Calculator and graph paper',
      ],
      correctIndex: 1,
      explanation:
        'Traditional geometric constructions use only a compass (for circles and arcs) and a straightedge (for straight lines). With just these tools, you can construct almost any geometric figure!',
    },
    {
      question: 'A perpendicular bisector of a line segment:',
      options: [
        'Passes through one endpoint',
        'Is parallel to the segment',
        'Cuts the segment in half at 90°',
        'Only bisects the segment without being perpendicular',
      ],
      correctIndex: 2,
      explanation:
        'A perpendicular bisector does two things: it bisects (cuts in half) AND is perpendicular (at 90°) to the segment. Every point on this line is equidistant from both endpoints!',
    },
    {
      question: 'To construct a 60° angle, you can:',
      options: [
        'Use only a protractor',
        'Draw an equilateral triangle and use one of its angles',
        'It is impossible without a protractor',
        'Bisect a 90° angle',
      ],
      correctIndex: 1,
      explanation:
        'An equilateral triangle has all angles equal to 60°. Using compass and ruler, you can construct an equilateral triangle, and each of its angles is exactly 60°!',
    },
  ],

  relatedTopics: [
    { name: 'Lines and Angles', emoji: '📐', lessonId: 'lines-and-angles' },
    { name: 'Symmetry', emoji: '🦋', lessonId: 'symmetry' },
    { name: 'Perimeter and Area', emoji: '📏', lessonId: 'perimeter-and-area' },
  ],
};

export default playingWithConstructionsLesson;
