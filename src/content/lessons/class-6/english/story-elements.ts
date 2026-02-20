import type { Lesson } from '@/types';

export const storyElementsLesson: Lesson = {
  id: 'story-elements',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 7: Story Elements',
  topic: 'The Anatomy of a Story',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Every story you've ever loved — Harry Potter, Ramayana, your grandmother's tales — has the SAME basic ingredients! Characters, setting, plot, conflict, theme. Learn these elements, and you can understand any story deeply AND write your own! Let's dissect stories like scientists and discover their hidden anatomy! 📚🔬",
      visual: '📖',
      type: 'hook',
      bgGradient: 'from-indigo-200 to-purple-200',
    },
    {
      text: "CHARACTERS are the people (or animals, or things) in a story. The main character is the PROTAGONIST — the hero we root for. The opposing force is the ANTAGONIST — villain or obstacle. Characters should feel real, with strengths, weaknesses, and growth. Ask: How does this character change by the end? 👤",
      visual: '🦸',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "SETTING is WHERE and WHEN the story happens. Hogwarts, ancient Ayodhya, a small village in modern Maharashtra — setting affects everything! It creates mood, influences character behavior, and grounds the story in reality (or fantasy). Great writers make settings come alive through sensory details. 🏰⏰",
      visual: '🗺️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "PLOT is WHAT HAPPENS — the sequence of events. Most plots follow: EXPOSITION (setup) → RISING ACTION (complications build) → CLIMAX (peak tension/turning point) → FALLING ACTION (consequences) → RESOLUTION (conclusion). This is called Freytag's Pyramid! Every movie, every episode, follows this! 📈",
      visual: '🎢',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "CONFLICT is the problem — without it, no story! Types: Character vs Character (hero vs villain), Character vs Nature (surviving a storm), Character vs Society (fighting injustice), Character vs Self (internal struggle). Conflict creates tension, and tension keeps us reading! ⚔️",
      visual: '💥',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "THEME is the deeper meaning — the message or lesson. 'Good triumphs over evil' (Ramayana), 'Love conquers all' (many stories), 'Be yourself' (The Ugly Duckling). Theme is SHOWN, not told. It's what the story is REALLY about. Once you see themes, stories reveal deeper wisdom! 🇮🇳💡",
      visual: '🎯',
      type: 'connection',
      bgGradient: 'from-purple-100 to-pink-100',
    },
  ],

  whyLearnThis:
    "Understanding story elements helps you analyze literature in exams, write better stories yourself, and appreciate films, shows, and books at a deeper level. Storytelling is a life skill — from job interviews to presentations, we all tell stories.",

  whereUsedInLife: [
    {
      example: 'Literature Exams',
      description:
        'Questions often ask about character analysis, plot summary, theme identification. These are story elements!',
      icon: '📝',
    },
    {
      example: 'Movies & TV Shows',
      description:
        'Understanding story structure helps you predict plots and appreciate writing quality in entertainment.',
      icon: '🎬',
    },
    {
      example: 'Personal Narratives',
      description:
        'Job interviews ask "Tell me about yourself" — that is a story! Understanding structure helps you tell it well.',
      icon: '🎤',
    },
    {
      example: 'Writing Your Own Stories',
      description:
        'Whether for school projects or creative writing, knowing elements helps you craft compelling stories.',
      icon: '✍️',
    },
  ],

  value: {
    title: 'Your Life is a Story',
    message:
      "You are the protagonist of your own life story. You have settings (home, school), conflicts (challenges), and you're building toward themes (what you stand for). Unlike fictional characters, you can CHOOSE how your story unfolds. What kind of hero will you be? What will your story's theme be?",
    action:
      'Think of your life as a story. What is the main conflict you face? What theme do you want your story to have?',
  },

  practiceAtHome: {
    title: 'Story Detective Workshop',
    materials: [
      'A favorite book or story',
      'Paper for story mapping',
      'A movie or episode to analyze',
      'Your imagination!',
    ],
    steps: [
      'CHARACTER CHART: For a story you know, list the protagonist, antagonist, and 3 supporting characters. Write one key trait for each.',
      'SETTING SKETCH: Draw or describe the main setting of a story. What mood does it create?',
      "PLOT PYRAMID: Draw Freytag's Pyramid. Map a story you know onto it: What is the exposition? Rising action? Climax? Falling action? Resolution?",
      'CONFLICT TYPE: Identify the main conflict in your favorite movie. What type is it? (vs Character, Nature, Society, Self)',
      'THEME HUNT: What is the theme of "The Tortoise and the Hare"? "Cinderella"? Write themes for 3 stories you know.',
      "CREATE: Plan a short story using all elements. Character, setting, conflict, basic plot, theme. You don't have to write it fully — just outline!",
    ],
    thinkAboutThis:
      "Why do certain story structures (like the hero's journey) appear in cultures around the world? What does this tell us about human nature?",
  },

  quiz: [
    {
      question: 'What is the CLIMAX of a story?',
      options: [
        'The beginning where characters are introduced',
        'The highest point of tension or turning point',
        'The ending when everything is resolved',
        'The theme or moral lesson',
      ],
      correctIndex: 1,
      explanation:
        "The climax is the highest point of tension — the turning point where the main conflict reaches its peak. After the climax, things start moving toward resolution. It's usually the most exciting part!",
    },
    {
      question: 'In "The Lion King", Simba struggling with guilt and self-doubt is an example of:',
      options: [
        'Character vs Character conflict',
        'Character vs Nature conflict',
        'Character vs Self conflict',
        'Character vs Society conflict',
      ],
      correctIndex: 2,
      explanation:
        "Simba's internal battle with guilt (over his father's death) and self-doubt is Character vs Self conflict — an internal struggle within the protagonist's own mind and heart.",
    },
    {
      question: 'The SETTING of a story includes:',
      options: [
        'Only the location',
        'Only the time period',
        'Both location and time, plus atmosphere',
        'Only the weather conditions',
      ],
      correctIndex: 2,
      explanation:
        'Setting includes WHERE (location), WHEN (time period), and the atmosphere/mood created by these. A story in ancient India during monsoon season has a very different setting than modern Mumbai in summer!',
    },
  ],

  relatedTopics: [
    { name: 'Reading Comprehension', emoji: '📖', lessonId: 'reading-comprehension' },
    { name: 'Creative Writing', emoji: '✍️', lessonId: 'creative-writing' },
    { name: 'Poetry Appreciation', emoji: '🎭', lessonId: 'poetry-appreciation' },
  ],
};

export default storyElementsLesson;
