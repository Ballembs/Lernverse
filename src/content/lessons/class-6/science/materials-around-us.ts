import type { Lesson } from '@/types';

export const materialsAroundUsLesson: Lesson = {
  id: 'materials-around-us',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 6: Materials Around Us',
  topic: 'The Secret Life of Stuff',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Look around you right now. Everything you see — your chair, your clothes, the window, your water bottle — is made of something. But have you ever wondered WHY your chair is made of wood or plastic, not glass? Why is your water bottle plastic, not cloth? Every material is chosen for a REASON! 🪑🧴",
      visual: '🔍',
      type: 'hook',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "Every material has special PROPERTIES — characteristics that make it useful for certain things. Some materials are hard (stone), some are soft (cotton). Some are transparent (glass), some are opaque (wood). Some float (cork), some sink (iron). These properties decide what we make from each material! ✨",
      visual: '🧪',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "Let's explore some key properties: HARDNESS — diamond is the hardest, chalk is soft. TRANSPARENCY — glass lets light through (transparent), frosted glass lets some light (translucent), wood blocks all light (opaque). SOLUBILITY — sugar dissolves in water, sand doesn't. CONDUCTIVITY — metals conduct heat and electricity, rubber doesn't! 💎🪟",
      visual: '📊',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Materials also come from different SOURCES. NATURAL materials come from nature — wood from trees, cotton from plants, silk from silkworms, wool from sheep. MAN-MADE (synthetic) materials are created in factories — plastic, nylon, glass, steel. Most things you use are a mix of both! 🌳🏭",
      visual: '🌿',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "Here's a cool trick: materials can be grouped by whether they FLOAT or SINK (density), whether they DISSOLVE in water (solubility), or whether they let LIGHT pass through (transparency). Scientists use these properties to identify unknown materials — like detectives using clues! 🕵️",
      visual: '⚗️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "India has been a master of materials for centuries! We gave the world fine cotton (muslin from Dhaka was so fine it was called 'woven air'), Damascus steel, and natural dyes. Today, understanding materials helps us build better phones, stronger buildings, and even spacecraft. The stuff around you has incredible secrets! 🇮🇳📱",
      visual: '🚀',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding material properties helps you make smart choices — which container keeps food fresh, which cloth keeps you cool, which bag won't tear. Engineers choose materials based on properties. Doctors use biocompatible materials for implants. Material science is behind every product you use!",

  whereUsedInLife: [
    {
      example: 'Choosing Clothes',
      description:
        'Cotton is worn in summer (absorbs sweat, breathable). Wool in winter (traps air, keeps warm). Raincoats are plastic (waterproof).',
      icon: '👕',
    },
    {
      example: 'Building Houses',
      description:
        'Bricks for walls (strong, durable), glass for windows (transparent), wood for furniture (can be carved), steel for beams (very strong).',
      icon: '🏠',
    },
    {
      example: 'Cooking Utensils',
      description:
        'Metal pans conduct heat for cooking, wooden handles don\'t get hot, glass lids let you see inside, plastic doesn\'t go in the oven!',
      icon: '🍳',
    },
    {
      example: 'Packaging',
      description:
        'Chips come in foil packets (blocks air), milk in tetra packs (blocks light), medicines in amber bottles (blocks UV rays).',
      icon: '📦',
    },
  ],

  value: {
    title: 'Use Materials Wisely',
    message:
      "Every material we use comes from Earth — trees, minerals, oil for plastic. Wasting materials means wasting Earth's resources. Choose reusable over disposable, natural over synthetic when possible, and always recycle. The less we waste, the more we save for future generations.",
    action:
      'Pick 5 things in your room. For each, identify: What material is it made of? Why was THAT material chosen? Could a different material work better or be more eco-friendly?',
  },

  practiceAtHome: {
    title: 'Float or Sink Investigation',
    materials: [
      'A large bowl or bucket of water',
      '10 small objects: coin, cork, plastic cap, paper clip, leaf, eraser, stone, wooden stick, balloon, aluminium foil ball',
      'Paper and pen to record results',
    ],
    steps: [
      'Fill the bowl with water.',
      'Before testing, PREDICT: For each object, guess if it will float or sink. Write it down!',
      'TEST: Gently place each object on the water surface. Observe.',
      'RECORD: ✅ Floated or ❌ Sank? Did your predictions match?',
      'CHALLENGE: Take the aluminium foil. Make it into a tight ball — does it float or sink? Now shape it into a boat — what happens?',
      'THINK: What do floating objects have in common? What about sinking ones?',
    ],
    thinkAboutThis:
      'A steel ship weighing thousands of tonnes floats, but a small steel nail sinks. How is this possible? (Hint: Think about the foil ball vs foil boat experiment!)',
  },

  quiz: [
    {
      question: 'Which property allows you to see through a glass window?',
      options: [
        'Hardness',
        'Transparency',
        'Solubility',
        'Conductivity',
      ],
      correctIndex: 1,
      explanation:
        'Transparency is the property that allows light to pass through completely, letting you see clearly through the material. Glass is transparent, which is why we use it for windows!',
    },
    {
      question: 'Why are cooking pans made of metal but their handles are often made of plastic or wood?',
      options: [
        'Because metal is expensive',
        'Metal conducts heat (cooks food) but plastic/wood don\'t (so handles stay cool)',
        'Because plastic looks better',
        'Because wood is stronger than metal',
      ],
      correctIndex: 1,
      explanation:
        'Metals are good conductors of heat — they transfer heat quickly to cook food. But that would burn your hand! Plastic and wood are insulators — they don\'t conduct heat well, keeping handles cool to touch.',
    },
    {
      question: 'Which of these is a man-made (synthetic) material?',
      options: [
        'Wool',
        'Cotton',
        'Silk',
        'Nylon',
      ],
      correctIndex: 3,
      explanation:
        'Nylon is made in factories from chemicals — it\'s synthetic. Wool comes from sheep, cotton from plants, and silk from silkworms — all are natural materials!',
    },
  ],

  relatedTopics: [
    { name: 'Methods of Separation', emoji: '🔬', lessonId: 'methods-of-separation' },
    { name: 'States of Matter', emoji: '🧊', lessonId: 'states-of-water' },
    { name: 'Natural Resources', emoji: '🌍', lessonId: 'natures-treasures' },
  ],
};

export default materialsAroundUsLesson;
