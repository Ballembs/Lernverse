import type { Lesson } from '@/types';

export const lightShadowsLesson: Lesson = {
  id: 'light-shadows',
  subject: 'science',
  grade: '5',
  chapter: 'Chapter 6: Light',
  topic: 'Light, Shadows & Secrets (Light)',
  syllabus: 'NCERT Class 5 EVS - Shadows & Reflections',
  duration: '15 mins',

  story: [
    {
      text: "It's a sunny afternoon and you're walking home from school. You notice something following you — it's dark, it copies your every move, and you can never catch it. What is this mysterious thing? 👀",
      visual: '🚶',
      type: 'hook',
      bgGradient: 'from-yellow-100 to-orange-100',
    },
    {
      text: "It's your SHADOW! But here's the question — where does your shadow come from? And why does it disappear when you go inside? The secret lies in how LIGHT travels! 💡",
      visual: '👤',
      type: 'reveal',
      bgGradient: 'from-gray-100 to-slate-200',
    },
    {
      text: 'Light always travels in STRAIGHT LINES — like an arrow. It cannot bend around corners or curve. When something blocks the light, it creates a dark area behind it. This dark area is called a SHADOW! 🎯',
      visual: '➡️',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: 'Your body is OPAQUE — light cannot pass through it. So when sunlight hits you, your body blocks the light and creates a shadow behind you. Glass is TRANSPARENT — light passes through. That\'s why glass has no shadow! 🪟',
      visual: '🧱',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: 'Shadow size changes too! When the sun is low (morning/evening), your shadow is long. When the sun is high (noon), your shadow is short. Our ancestors even used shadows to tell time — that\'s how sundials work! ⏰',
      visual: '🌅',
      type: 'explain',
      bgGradient: 'from-orange-100 to-pink-100',
    },
    {
      text: "During a SOLAR ECLIPSE, the moon blocks sunlight from reaching Earth — creating a giant shadow on our planet! And during LUNAR ECLIPSE, Earth's shadow falls on the moon. Shadows happen even in space! 🌑",
      visual: '🌍',
      type: 'explain',
      bgGradient: 'from-indigo-200 to-purple-200',
    },
    {
      text: "From shadow puppets at fairs to sundials in ancient temples, from eclipses in the sky to the shade of a banyan tree — shadows are everywhere! Light and shadow have been part of human life since the beginning. 🎭",
      visual: '🌳',
      type: 'connection',
      bgGradient: 'from-green-100 to-emerald-100',
    },
  ],

  whyLearnThis:
    'Understanding light and shadows helps you understand eclipses, how cameras work, why we need lights at night, and even how plants grow towards light! It\'s the science behind what you see every day.',

  whereUsedInLife: [
    {
      example: 'Shadow Puppets',
      description:
        'Traditional shadow puppetry (like Tholu Bommalata in Andhra Pradesh) uses light and shadows to tell stories on a screen.',
      icon: '🎭',
    },
    {
      example: 'Photography',
      description:
        'Cameras capture light. Photographers use shadows creatively — soft shadows for portraits, dramatic shadows for effect.',
      icon: '📷',
    },
    {
      example: 'Sundials',
      description:
        'Before clocks, people used the shadow of a stick to tell time! The shadow moves as the sun moves across the sky.',
      icon: '🕐',
    },
    {
      example: 'Buildings & Shade',
      description:
        'Architects design buildings considering where shadows will fall, ensuring rooms get enough light and gardens get shade.',
      icon: '🏠',
    },
  ],

  value: {
    title: 'Light Brings Clarity',
    message:
      'Just like light reveals what\'s in a dark room, knowledge removes confusion from our minds. When you learn something new, you bring light into your life. Keep asking questions — keep seeking light!',
    action:
      'Tonight, turn off all lights for 5 minutes. Notice how much we depend on light. Then turn them on and feel grateful for this amazing gift!',
  },

  practiceAtHome: {
    title: 'Shadow Clock Experiment',
    materials: [
      'A straight stick or pencil',
      'A sunny spot (terrace, balcony, or garden)',
      'Small stones or chalk to mark',
      'A watch or clock',
    ],
    steps: [
      'On a sunny morning, fix the stick vertically in the ground or in a pot of soil.',
      'At 8 AM, mark where the shadow tip falls using a stone or chalk. Write "8 AM" next to it.',
      'Repeat every hour — 9 AM, 10 AM, 11 AM, 12 PM, 1 PM, 2 PM, 3 PM, 4 PM.',
      'Observe how the shadow moves and changes length throughout the day.',
      'The next day, try to tell the time just by looking at where the shadow falls!',
    ],
    thinkAboutThis:
      'Why is the shadow longest in the morning and evening, and shortest at noon? Think about where the sun is in the sky at different times!',
  },

  quiz: [
    {
      question: 'Why do shadows form?',
      options: [
        'Because light can pass through everything',
        'Because light travels in straight lines and cannot pass through opaque objects',
        'Because the sun is very hot',
        'Because air blocks the light',
      ],
      correctIndex: 1,
      explanation:
        'Shadows form because light travels in straight lines. When an opaque object blocks the light, a dark area (shadow) forms behind it where light cannot reach.',
    },
    {
      question:
        'At what time of day is your shadow the shortest?',
      options: [
        'Early morning',
        'Noon (around 12 PM)',
        'Evening',
        'Night',
      ],
      correctIndex: 1,
      explanation:
        'At noon, the sun is directly overhead, so light falls straight down on you, creating a very short shadow right below you. In morning and evening, the sun is at an angle, making longer shadows.',
    },
    {
      question:
        'Which of these objects will NOT make a shadow?',
      options: [
        'A book',
        'Your hand',
        'A clear glass window',
        'A cricket ball',
      ],
      correctIndex: 2,
      explanation:
        'Clear glass is transparent — light passes through it easily. Since nothing blocks the light, no shadow forms. Opaque objects like books, hands, and balls block light and create shadows.',
    },
  ],

  relatedTopics: [
    { name: 'Mirrors & Reflection', emoji: '🪞', lessonId: 'reflection' },
    { name: 'Eclipses', emoji: '🌑', lessonId: 'eclipses' },
    { name: 'How Eyes See', emoji: '👁️', lessonId: 'human-eye' },
  ],
};

export default lightShadowsLesson;
