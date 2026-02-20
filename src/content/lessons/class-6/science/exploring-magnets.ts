import type { Lesson } from '@/types';

export const exploringMagnetsLesson: Lesson = {
  id: 'exploring-magnets',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 4: Exploring Magnets',
  topic: 'The Invisible Force That Changed the World',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Thousands of years ago, shepherds in ancient Greece noticed something strange. Their iron-tipped walking sticks sometimes got stuck to certain rocks! They couldn't see anything connecting them — no rope, no glue. It was like magic. They called these mysterious rocks 'magnetite' after the region where they found them — Magnesia. 🪨✨",
      visual: '🧲',
      type: 'hook',
      bgGradient: 'from-gray-100 to-slate-200',
    },
    {
      text: "What those shepherds discovered wasn't magic — it was MAGNETISM, one of nature's most powerful invisible forces! A magnet creates a 'force field' around itself that can push or pull certain materials without touching them. It's like having an invisible hand! 🖐️",
      visual: '🔮',
      type: 'reveal',
      bgGradient: 'from-purple-100 to-indigo-100',
    },
    {
      text: "Here's the first big secret: Magnets only attract certain materials — mainly iron, nickel, cobalt, and steel (which contains iron). That's why a magnet picks up a safety pin but not a plastic button. Try it! A magnet near a wooden table? Nothing. Near a steel spoon? Snap! It sticks! 🥄",
      visual: '🔍',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Second secret: Every magnet has two special spots called POLES — a North Pole and a South Pole. Here's the rule that never breaks: OPPOSITE poles attract (North loves South!). SAME poles repel (North pushes North away, South pushes South away). It's like magnets have personalities! 🧭",
      visual: '↔️',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "Third secret: If you hang a bar magnet freely (like tying it with a thread), it always settles pointing North-South. Ancient Chinese sailors discovered this and invented the COMPASS! For hundreds of years, ships crossed oceans using nothing but a tiny magnet pointing the way. Indian traders used compasses to sail to Southeast Asia! ⛵",
      visual: '🧭',
      type: 'explain',
      bgGradient: 'from-emerald-100 to-teal-100',
    },
    {
      text: "Today, magnets are everywhere — hiding in plain sight! The motor in your fan, your doorbell, the speaker in your phone, the maglev trains in Japan that float on magnetic force, even the Earth itself is a giant magnet! That invisible force those Greek shepherds found changed how humans travel, communicate, and live. 🌍🔊",
      visual: '🚄',
      type: 'connection',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
  ],

  whyLearnThis:
    "Magnets power most of modern technology. Electric motors, generators, speakers, MRI machines in hospitals, computer hard drives — all use magnets. Understanding magnetism helps you understand how electricity is generated, how electric vehicles work, and why Earth has a magnetic field that protects us from the Sun's harmful rays!",

  whereUsedInLife: [
    {
      example: 'Electric Fans & Motors',
      description:
        'Every fan, mixer, and washing machine has an electric motor inside. Motors use magnets and electricity together to spin!',
      icon: '🌀',
    },
    {
      example: 'Fridge Door Seals',
      description:
        "The rubber strip around your fridge door has a thin magnet inside — that's why it sticks closed and keeps the cold air in!",
      icon: '🧊',
    },
    {
      example: 'ATM Cards & Metro Cards',
      description:
        'The black stripe on your ATM card stores data using tiny magnetic patterns. That\'s why they say "keep away from magnets"!',
      icon: '💳',
    },
    {
      example: 'MRI Machines in Hospitals',
      description:
        'MRI stands for Magnetic Resonance Imaging. Powerful magnets help doctors see inside your body without surgery!',
      icon: '🏥',
    },
    {
      example: 'Compass for Navigation',
      description:
        'Before GPS, travelers and sailors used magnetic compasses. Some hikers and sailors still carry them as backup!',
      icon: '🧭',
    },
  ],

  value: {
    title: 'Invisible Forces, Visible Impact',
    message:
      "Just like magnetic force is invisible but powerful, many important things in life are invisible — kindness, honesty, hard work. You can't see them directly, but their effects are real. The shepherds couldn't see magnetism, but they noticed its effect. Look for the invisible forces in your life that make things better.",
    action:
      'Identify 3 "invisible forces" in your family that make your home work well — maybe it\'s Amma\'s planning, Papa\'s patience, or grandparents\' wisdom. Thank someone for their invisible contribution!',
  },

  practiceAtHome: {
    title: 'Magnet Detective Hunt',
    materials: [
      'A small magnet (from a fridge magnet or old speaker)',
      '10 different small objects from home (safety pin, paper clip, coin, eraser, pencil, key, aluminium foil, plastic cap, steel spoon, cloth)',
      'Paper and pen to record results',
    ],
    steps: [
      'Make a prediction table: Write down all 10 objects. For each, guess YES or NO — will the magnet attract it?',
      'Test each object one by one. Bring the magnet close and observe.',
      'Record your results: ✅ for attracted, ❌ for not attracted.',
      'Compare your predictions with actual results. How many did you get right?',
      'Look for a pattern: What do all the attracted objects have in common?',
      'BONUS: Take your magnet around the house and find 5 more things it attracts. Where are magnets hiding in your home?',
    ],
    thinkAboutThis:
      'Some coins are attracted to magnets and some are not. Why do you think that is? (Hint: Think about what different coins are made of!)',
  },

  quiz: [
    {
      question: 'A magnet attracts which of the following?',
      options: [
        'All metals',
        'Only iron, nickel, cobalt, and steel',
        'All shiny objects',
        'Only gold and silver',
      ],
      correctIndex: 1,
      explanation:
        "Magnets don't attract ALL metals — only specific magnetic materials like iron, nickel, cobalt, and steel. That's why a magnet picks up a steel pin but not an aluminium can!",
    },
    {
      question: 'What happens when you bring two North poles of different magnets close together?',
      options: [
        'They attract and stick together',
        'Nothing happens',
        'They repel and push each other away',
        'They become one magnet',
      ],
      correctIndex: 2,
      explanation:
        'Like poles repel! North repels North, South repels South. Only opposite poles (North-South) attract each other. This rule never changes!',
    },
    {
      question: 'How did ancient sailors use magnets to navigate the seas?',
      options: [
        'Magnets showed them where fish were',
        'A freely hanging magnet always points North-South, helping them find direction',
        'Magnets made their ships go faster',
        'Magnets helped them see at night',
      ],
      correctIndex: 1,
      explanation:
        'A freely suspended magnet aligns with Earth\'s magnetic field, always pointing North-South. This discovery led to the invention of the compass, which guided sailors across oceans for centuries!',
    },
  ],

  relatedTopics: [
    { name: 'Electricity', emoji: '⚡', lessonId: 'electricity-basics' },
    { name: 'Materials Around Us', emoji: '🧱', lessonId: 'materials-around-us' },
    { name: 'Earth as a Magnet', emoji: '🌍', lessonId: 'earths-magnetic-field' },
  ],
};

export default exploringMagnetsLesson;
