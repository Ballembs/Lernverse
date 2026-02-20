import type { Lesson } from '@/types';

export const symmetryLesson: Lesson = {
  id: 'symmetry',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 9: Symmetry',
  topic: 'The Beauty of Balance',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Look at a butterfly. Now imagine folding it in half along its body — both wings would match PERFECTLY. 🦋 This is SYMMETRY, and your brain is hardwired to find it beautiful! From the Taj Mahal to your own face, from snowflakes to flower petals — symmetry is nature's signature of balance and beauty. Let's discover its mathematical secrets!",
      visual: '🦋',
      type: 'hook',
      bgGradient: 'from-pink-200 to-purple-200',
    },
    {
      text: "A shape has LINE SYMMETRY (or reflection symmetry) if you can fold it along a line and both halves match exactly. This fold line is called the LINE OF SYMMETRY or AXIS OF SYMMETRY. A circle has INFINITE lines of symmetry! A rectangle has 2, a square has 4, and the letter A has just 1. Some shapes like the letter F have none! 🪞",
      visual: '🔲',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Not all lines through a shape are lines of symmetry! A rectangle's diagonals are NOT lines of symmetry (fold along diagonal — corners don't match!). To test: fold the shape along the line — if both parts overlap perfectly, it's a line of symmetry. Try it with paper cutouts! ✂️",
      visual: '📐',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "ROTATIONAL SYMMETRY: Spin a shape around its center. If it looks the same before completing a full turn, it has rotational symmetry! A square looks the same after ¼ turn, ½ turn, ¾ turn — it has rotational symmetry of ORDER 4. An equilateral triangle has order 3. A circle has infinite rotational symmetry! 🔄",
      visual: '🔄',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Some amazing facts: The number 8 has both horizontal AND vertical line symmetry! Regular polygons have as many lines of symmetry as they have sides. Snowflakes have 6-fold symmetry because water molecules form hexagonal crystals. Nature uses symmetry for efficiency and beauty! ❄️",
      visual: '❄️',
      type: 'explain',
      bgGradient: 'from-purple-100 to-indigo-100',
    },
    {
      text: "Indian art is rich with symmetry — from Mughal architecture (Taj Mahal's perfect reflection symmetry) to kolam and rangoli patterns (rotational symmetry). Our temples often have 4-fold or 8-fold symmetry. Artists, architects, and designers use symmetry deliberately to create harmony. Understanding symmetry helps you create and appreciate beauty! 🕌🎨",
      visual: '🇮🇳',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Symmetry is fundamental to art, design, architecture, and science. It helps us understand molecular structures, crystal formations, and even physics. Recognizing symmetry develops spatial reasoning and helps you create visually pleasing designs in any field.",

  whereUsedInLife: [
    {
      example: 'Architecture',
      description:
        'Buildings like the Taj Mahal use reflection symmetry for grandeur. Even modern buildings use symmetry principles for stability and beauty.',
      icon: '🏛️',
    },
    {
      example: 'Logo Design',
      description:
        'Many logos use symmetry: Toyota, Mercedes, Target. Symmetrical logos are memorable, professional, and balanced.',
      icon: '🎯',
    },
    {
      example: 'Nature & Biology',
      description:
        'Flowers, starfish, butterflies — organisms often have symmetry. Your body has bilateral symmetry (left-right mirror)!',
      icon: '🌸',
    },
    {
      example: 'Traditional Art',
      description:
        'Rangoli, kolam, mandalas, mehndi — Indian art forms are based on symmetrical patterns passed down for generations.',
      icon: '🎨',
    },
  ],

  value: {
    title: 'Balance in Life',
    message:
      "Symmetry teaches balance. A symmetric shape is stable, beautiful, harmonious. Life also needs balance — between work and play, giving and receiving, speaking and listening. When things feel chaotic, look for ways to restore balance. Just like a symmetric design, a balanced life feels right.",
    action:
      'Is your life balanced? Draw a simple diagram of how you spend your time. Does it have any symmetry? What would make it more balanced?',
  },

  practiceAtHome: {
    title: 'Symmetry Safari',
    materials: [
      'Paper and pencil',
      'Scissors',
      'A small mirror (optional)',
      'Magazine or newspaper',
    ],
    steps: [
      'PAPER FOLDING: Fold a paper in half. Cut a shape along the fold. Unfold — you have a symmetric figure! Try making a butterfly, heart, or tree.',
      'ALPHABET HUNT: Write all 26 capital letters. Find: letters with vertical symmetry (A, M, T...), horizontal symmetry (B, C, D...), both (H, I, O, X), and none (F, G, J...).',
      'MIRROR TEST: Place a mirror vertically on different shapes and letters. What you see in the mirror + the real half = the complete symmetric figure!',
      'LOGO ANALYSIS: Find 5 logos of famous brands. Analyze: How many lines of symmetry? Do they have rotational symmetry?',
      'NATURE HUNT: Find 5 examples of symmetry around your home or outside — leaves, flowers, buildings, tiles.',
      'CREATE A MANDALA: Draw a circle. Divide into 8 equal sectors. Draw the same pattern in each sector for 8-fold rotational symmetry!',
    ],
    thinkAboutThis:
      'Why do humans find symmetric faces more attractive? Why did evolution make most animals bilaterally symmetric? What advantage does symmetry give to living things?',
  },

  quiz: [
    {
      question: 'How many lines of symmetry does a square have?',
      options: ['1', '2', '4', '8'],
      correctIndex: 2,
      explanation:
        'A square has 4 lines of symmetry: 2 through opposite corners (diagonals) and 2 through midpoints of opposite sides (horizontal and vertical). Each of these lines divides the square into two identical halves!',
    },
    {
      question: 'Which letter has both vertical AND horizontal lines of symmetry?',
      options: ['A', 'B', 'H', 'M'],
      correctIndex: 2,
      explanation:
        'The letter H has both vertical and horizontal symmetry. A has only vertical, B has only horizontal, and M has only vertical. H looks the same when flipped either way!',
    },
    {
      question: 'What is the order of rotational symmetry of an equilateral triangle?',
      options: ['1', '2', '3', '6'],
      correctIndex: 2,
      explanation:
        'An equilateral triangle has rotational symmetry of order 3. It looks the same after rotating 120° (⅓ turn), 240° (⅔ turn), and 360° (full turn). Three positions look identical!',
    },
  ],

  relatedTopics: [
    { name: 'Lines and Angles', emoji: '📐', lessonId: 'lines-and-angles' },
    { name: 'Playing with Constructions', emoji: '🔧', lessonId: 'playing-with-constructions' },
    { name: 'Patterns in Mathematics', emoji: '🔢', lessonId: 'patterns-in-mathematics' },
  ],
};

export default symmetryLesson;
