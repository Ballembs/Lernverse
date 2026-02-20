import type { Lesson } from '@/types';

export const perimeterAndAreaLesson: Lesson = {
  id: 'perimeter-and-area',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 6: Perimeter and Area',
  topic: 'Measuring the World Around You',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Your parents want to fence your garden and tile the floor. They need TWO different measurements: How much fencing? (distance around) How many tiles? (space inside). Same garden, two different questions, two different answers! This is the difference between PERIMETER and AREA — both essential for anyone who builds, designs, or decorates! 🏡🔨",
      visual: '📏',
      type: 'hook',
      bgGradient: 'from-green-200 to-emerald-200',
    },
    {
      text: "PERIMETER is the total length of the boundary — like walking around the edge of a field. If a rectangular field is 50m long and 30m wide, you walk 50+30+50+30 = 160 meters to go all around. Formula: Perimeter of rectangle = 2 × (length + width). For a square: 4 × side! 🚶",
      visual: '🔲',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "AREA is the space INSIDE a shape — how much surface it covers. We measure it in SQUARE UNITS (cm², m²). A rectangle 5cm × 3cm has area = 5 × 3 = 15 cm². Imagine covering it with 1cm × 1cm tiles — you'd need exactly 15 tiles! For a square: Area = side × side = side². 🟦",
      visual: '⬜',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Here's a fascinating puzzle: Two shapes can have the SAME perimeter but DIFFERENT areas! A 4×4 square has perimeter 16 and area 16. A 1×7 rectangle also has perimeter 16, but area only 7! Conversely, same area can have different perimeters. This is why both measurements matter! 🧩",
      visual: '🤔',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "For TRIANGLES: Area = ½ × base × height. Why half? Because any triangle is exactly half of a rectangle with the same base and height! For CIRCLES: Perimeter (circumference) = 2πr, Area = πr², where π ≈ 3.14 and r is the radius. Ancient Indians calculated π to remarkable precision! 🔺⭕",
      visual: '📐',
      type: 'explain',
      bgGradient: 'from-rose-100 to-red-100',
    },
    {
      text: "Aryabhata (476 CE) gave one of history's best approximations of π. Today, calculating areas is essential — farmers measure field areas in hectares, architects calculate floor space in square feet, painters estimate wall areas for paint. From cricket ground dimensions to housing plots, area and perimeter are everywhere! 🏏🏠",
      visual: '🇮🇳',
      type: 'connection',
      bgGradient: 'from-orange-100 to-amber-100',
    },
  ],

  whyLearnThis:
    "Perimeter and area are fundamental to construction, interior design, farming, sports, and everyday decisions. How much paint for a room? How much carpet for a floor? How much fencing for a garden? These calculations save money and ensure accuracy in real-world projects.",

  whereUsedInLife: [
    {
      example: 'Home Renovation',
      description:
        'Painting walls? Calculate wall area. Laying tiles? Calculate floor area. Building a fence? Calculate perimeter. These measurements determine material costs!',
      icon: '🏠',
    },
    {
      example: 'Agriculture',
      description:
        'Farmers measure fields in hectares (10,000 m²) or acres to determine seed quantity, fertilizer amount, and expected harvest. Land area determines wealth in rural India!',
      icon: '🌾',
    },
    {
      example: 'Sports',
      description:
        'A cricket pitch is 22 yards long. A football field has specific area requirements. Olympic pools have exact dimensions. Sports depend on precise measurements!',
      icon: '⚽',
    },
    {
      example: 'Real Estate',
      description:
        'Property prices are often per square foot (₹X/sq.ft). Understanding area helps you compare properties and negotiate fairly when buying or renting!',
      icon: '🏢',
    },
  ],

  value: {
    title: 'The Boundary vs The Content',
    message:
      "Perimeter is what the world sees — your outer boundary. Area is your inner space — your capacity and depth. Some people have impressive boundaries (appearances) but little inner substance. Others have modest exteriors but vast inner richness. Focus on growing your 'area' — your knowledge, character, and capabilities — not just your 'perimeter'.",
    action:
      "Think of two people you admire. What's impressive about their 'area' (inner qualities) rather than their 'perimeter' (outer appearance)?",
  },

  practiceAtHome: {
    title: 'Measure Your World',
    materials: [
      'A measuring tape or ruler',
      'Paper and pencil',
      'Your room, garden, or any rectangular space',
    ],
    steps: [
      "MEASURE YOUR ROOM: Measure the length and width of your room in meters (or feet). Calculate perimeter and area.",
      'FLOOR TILES: Count how many floor tiles are in your room. Measure one tile. Calculate: Does tile count × tile area = room area?',
      'COMPARE SHAPES: Cut out different shapes from paper that all have the same perimeter (e.g., 24cm). Which shape has the largest area?',
      'BOOK COVER: Measure a book cover. Calculate how much paper you need to cover it (with 2cm extra on each side for folding).',
      'IRREGULAR SHAPES: Draw your hand on graph paper. Count full squares and half squares to estimate the area of your palm!',
      'GARDEN/PARK: If possible, measure a rectangular garden or park. Calculate how much fencing would be needed (perimeter) and how much grass/carpet to cover it (area).',
    ],
    thinkAboutThis:
      "Why are most rooms rectangular? Would a circular room of the same area have more or less perimeter (wall length)? What does this mean for construction costs?",
  },

  quiz: [
    {
      question: 'A rectangle has length 12 cm and width 5 cm. What is its perimeter?',
      options: ['17 cm', '34 cm', '60 cm', '24 cm'],
      correctIndex: 1,
      explanation:
        'Perimeter = 2 × (length + width) = 2 × (12 + 5) = 2 × 17 = 34 cm. The perimeter is the total length of all four sides: 12 + 5 + 12 + 5 = 34 cm.',
    },
    {
      question: 'A square has a side of 8 m. What is its area?',
      options: ['32 m²', '64 m²', '16 m²', '24 m²'],
      correctIndex: 1,
      explanation:
        'Area of a square = side × side = 8 × 8 = 64 m². This means 64 square meters, enough space to fit 64 tiles of 1m × 1m each!',
    },
    {
      question: 'Two rectangles have the same perimeter of 20 cm. Rectangle A is 6cm × 4cm, Rectangle B is 8cm × 2cm. Which has a larger area?',
      options: [
        'Rectangle A (24 cm²)',
        'Rectangle B (16 cm²)',
        'Both have the same area',
        'Cannot be determined',
      ],
      correctIndex: 0,
      explanation:
        'Rectangle A: 6 × 4 = 24 cm². Rectangle B: 8 × 2 = 16 cm². Same perimeter, different areas! Shapes closer to a square have more area for the same perimeter.',
    },
  ],

  relatedTopics: [
    { name: 'Lines and Angles', emoji: '📐', lessonId: 'lines-and-angles' },
    { name: 'Playing with Constructions', emoji: '🔧', lessonId: 'playing-with-constructions' },
    { name: 'Symmetry', emoji: '🦋', lessonId: 'symmetry' },
  ],
};

export default perimeterAndAreaLesson;
