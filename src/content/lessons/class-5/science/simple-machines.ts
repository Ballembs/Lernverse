import type { Lesson } from '@/types';

export const simpleMachinesLesson: Lesson = {
  id: 'simple-machines',
  subject: 'science',
  grade: '5',
  chapter: 'Chapter 5: Force & Machines',
  topic: 'Machines That Help Us (Simple Machines)',
  syllabus: 'NCERT Class 5 EVS - Work & Play',
  duration: '15 mins',

  story: [
    {
      text: "Your cricket ball rolls under a heavy almirah. You try to push it, but it won't budge! Then Dada brings a long iron rod, puts it under the almirah, and lifts it easily. How did he become so strong suddenly? 💪",
      visual: '🏋️',
      type: 'hook',
      bgGradient: 'from-orange-100 to-red-100',
    },
    {
      text: "Dada didn't become stronger — he used a SIMPLE MACHINE! The iron rod acted as a LEVER. Simple machines help us do difficult work with less effort. They're like superpowers for everyday life! ⚡",
      visual: '🔧',
      type: 'reveal',
      bgGradient: 'from-yellow-100 to-orange-100',
    },
    {
      text: 'A LEVER is a rod that turns on a fixed point (called fulcrum). See-saws, scissors, bottle openers, and even your arm are levers! The longer the lever, the easier it is to lift heavy things. ✂️',
      visual: '⚖️',
      type: 'explain',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: 'A WHEEL helps things move easily. Imagine pushing a heavy suitcase without wheels — impossible! Wheels reduce friction. Bullock carts, cycles, and cars all use wheels. Even the chakki (grinding stone) is a wheel! 🛞',
      visual: '🛒',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "An INCLINED PLANE is a flat sloping surface. It's easier to push a heavy drum up a ramp than to lift it straight up. That's why shops have ramps, and Ghat roads go round and round instead of straight up! 📐",
      visual: '🛤️',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Look around — your scissors (lever), pencil sharpener (wedge + screw), door handle (wheel & axle), stairs (inclined plane) — simple machines are everywhere! Humans have used them for thousands of years. 🏛️",
      visual: '🔍',
      type: 'connection',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
  ],

  whyLearnThis:
    'Simple machines are the building blocks of all complex machines. Understanding them helps you see how everyday tools work and even invent your own solutions to problems!',

  whereUsedInLife: [
    {
      example: 'Kitchen Tools',
      description:
        'Knife (wedge), chakki (wheel), scissors (lever), coconut scraper (screw) — your kitchen is full of simple machines!',
      icon: '🍳',
    },
    {
      example: 'Construction',
      description:
        'Workers use ramps to move heavy bricks, pulleys to lift cement, and levers to dig foundations.',
      icon: '🏗️',
    },
    {
      example: 'Cycling',
      description:
        'A bicycle uses wheels, gears (wheel & axle), and the pedal-chain system (pulley) together!',
      icon: '🚲',
    },
    {
      example: 'Drawing Water',
      description:
        'The pulley system in wells makes it easy to lift heavy buckets of water from deep below.',
      icon: '🪣',
    },
  ],

  value: {
    title: 'Work Smarter, Not Harder',
    message:
      "Simple machines teach us that brains can beat muscles. Instead of struggling with difficult tasks, we can think of clever ways to make them easier. This is the heart of engineering and problem-solving!",
    action:
      'Find 5 simple machines in your home today. For each one, think: what work does it make easier?',
  },

  practiceAtHome: {
    title: 'Build a Lever Balance',
    materials: [
      'A ruler or flat wooden stick (30 cm)',
      'A pencil or thick marker (as fulcrum)',
      'Small objects of different weights (coins, erasers, small toys)',
    ],
    steps: [
      'Place the pencil on a table horizontally — this is your fulcrum.',
      'Balance the ruler on top of the pencil at its center (15 cm mark).',
      'Place a coin on one end of the ruler.',
      'Try to balance it by placing different objects on the other end.',
      'Now move the fulcrum (pencil) closer to the heavy side. What happens?',
      'Experiment: Can you lift a heavy object using a small one by changing the fulcrum position?',
    ],
    thinkAboutThis:
      'When the fulcrum is closer to the heavy object, you need less force to lift it! This is how a small child can lift an adult on a see-saw if they sit farther from the center.',
  },

  quiz: [
    {
      question: 'What does a simple machine help us do?',
      options: [
        'Make electricity',
        'Do work with less effort',
        'Fly in the air',
        'Make food',
      ],
      correctIndex: 1,
      explanation:
        "Simple machines don't create energy, but they help us do the same work with less effort by changing the direction or amount of force we need.",
    },
    {
      question: 'Which of these is an example of a lever?',
      options: [
        'A ramp',
        'A see-saw',
        'A wheel',
        'A screw',
      ],
      correctIndex: 1,
      explanation:
        'A see-saw is a lever — it has a bar (the plank) that rotates around a fixed point (fulcrum) in the middle. Other levers include scissors, bottle openers, and your arm!',
    },
    {
      question: 'Why do hilly roads have many curves instead of going straight up?',
      options: [
        'To make the journey more fun',
        'Because the inclined plane (gentle slope) makes it easier for vehicles to climb',
        'Because there are too many trees in the way',
        'To save petrol',
      ],
      correctIndex: 1,
      explanation:
        'Curved mountain roads are inclined planes — they spread the climb over a longer, gentler slope, making it much easier for vehicles to go up than climbing straight.',
    },
  ],

  relatedTopics: [
    { name: 'Force & Motion', emoji: '🏃', lessonId: 'force-motion' },
    { name: 'Friction', emoji: '🛑', lessonId: 'friction' },
    { name: 'Inventions', emoji: '💡', lessonId: 'inventions' },
  ],
};

export default simpleMachinesLesson;
