import type { Lesson } from '@/types';

export const poetryAppreciationLesson: Lesson = {
  id: 'poetry-appreciation',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 6: Poetry Appreciation',
  topic: 'When Words Sing',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "\"Twinkle, twinkle, little star, How I wonder what you are!\" — You've sung this since childhood! But have you noticed: it RHYMES, it has RHYTHM, it paints a PICTURE in your mind, and it makes you FEEL wonder. That's POETRY — language at its most beautiful and powerful. Let's discover why words can sing! 🎵✨",
      visual: '⭐',
      type: 'hook',
      bgGradient: 'from-purple-200 to-pink-200',
    },
    {
      text: "Poetry is different from prose (regular writing). It uses LINES and STANZAS instead of sentences and paragraphs. Every word is carefully chosen for meaning, sound, and emotion. Poetry says more with less — a single poem can express what prose might take pages to explain. It's the most concentrated form of language! 📝",
      visual: '🎭',
      type: 'reveal',
      bgGradient: 'from-indigo-100 to-purple-100',
    },
    {
      text: "RHYME is when words end with similar sounds: star/are, cat/bat, day/play. RHYTHM is the pattern of stressed and unstressed syllables — the beat you feel when reading aloud. Together, rhyme and rhythm make poetry musical! But not all poems rhyme — FREE VERSE has no rhyme pattern but still uses rhythm and imagery. 🎵",
      visual: '🥁',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Poets use IMAGERY — words that create pictures: 'The golden sun melted into the purple sea.' You can SEE it! They use SIMILE (comparing with 'like' or 'as'): 'Her eyes sparkled like diamonds.' And METAPHOR (direct comparison): 'The moon is a silver coin.' These make abstract feelings concrete! 🎨",
      visual: '🖼️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "ALLITERATION: same starting sounds — 'Peter Piper picked a peck of pickled peppers.' PERSONIFICATION: giving human qualities to non-human things — 'The wind whispered secrets.' ONOMATOPOEIA: words that sound like their meaning — 'buzz, splash, boom!' These devices make poems come alive! 🐝💥",
      visual: '🔊',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "India has a rich poetic tradition — from Kalidasa's Sanskrit poetry to Rabindranath Tagore (Nobel Prize for Gitanjali!) to Kabir, Tulsidas, and modern poets. Poetry is in our film songs, bhajans, and even cricket chants! When you appreciate poetry, you connect with centuries of human expression. Read a poem aloud today! 🇮🇳📜",
      visual: '🎤',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Poetry develops language sensitivity, emotional intelligence, and creativity. It's tested in exams, but more importantly, it enriches your life. Understanding poetry helps you appreciate songs, speeches, and the beauty of well-crafted language.",

  whereUsedInLife: [
    {
      example: 'Song Lyrics',
      description:
        'Your favorite songs use poetic devices — rhyme, rhythm, imagery, metaphor. Poetry skills help you appreciate music deeply.',
      icon: '🎵',
    },
    {
      example: 'Speeches & Writing',
      description:
        'Great speakers use poetic techniques. \"I have a dream...\" — MLK used repetition, rhythm, and imagery.',
      icon: '🎤',
    },
    {
      example: 'Emotional Expression',
      description:
        'When prose fails, poetry captures complex emotions. Greeting cards, love letters, and eulogies often use poetry.',
      icon: '💝',
    },
    {
      example: 'Cultural Connection',
      description:
        'Bhajans, shlokas, folk songs — Indian culture is steeped in poetry. Understanding poetry connects you to heritage.',
      icon: '🕉️',
    },
  ],

  value: {
    title: 'Finding Beauty in Language',
    message:
      "Poetry teaches us to see ordinary things with fresh eyes — to find wonder in a star, sadness in rain, hope in dawn. Life becomes richer when you notice beauty everywhere. A poet's eye transforms the mundane into the magical. Practice seeing the world as a poet would.",
    action:
      'Look at something ordinary (a tree, a cloud, your hand). Describe it in 3 unexpected ways. How would a poet see it?',
  },

  practiceAtHome: {
    title: 'Poetry Explorer',
    materials: [
      'A poetry book or poems from textbook',
      'Paper for writing',
      'Your favorite song lyrics',
      'A quiet space to read aloud',
    ],
    steps: [
      'READ ALOUD: Choose a poem and read it aloud 3 times. Notice how it sounds different each time. Feel the rhythm.',
      'RHYME HUNT: Identify the rhyme scheme. Mark line endings: A for first sound, B for next different sound. (star=A, high=B, far=A, sky=B = ABAB)',
      'IMAGERY SEARCH: Find 3 examples of imagery in a poem. What senses do they appeal to? (sight, sound, touch, taste, smell)',
      'DEVICE SPOTTING: Find examples of simile, metaphor, personification, or alliteration in poems you read.',
      'SONG ANALYSIS: Take lyrics of your favorite song. Identify the poetic devices used.',
      'CREATE: Write a 4-line poem with AABB rhyme scheme about something in nature.',
    ],
    thinkAboutThis:
      'Why do we remember poems and songs more easily than prose? What is it about rhythm and rhyme that makes language memorable?',
  },

  quiz: [
    {
      question: 'Which of the following is a SIMILE?',
      options: [
        'The moon is a silver coin.',
        'She runs like the wind.',
        'The trees danced in the breeze.',
        'Buzz went the bee.',
      ],
      correctIndex: 1,
      explanation:
        '"She runs like the wind" is a simile because it compares using "like." A simile always uses "like" or "as" to compare. "The moon is a silver coin" is a metaphor (direct comparison without like/as).',
    },
    {
      question: 'What is the rhyme scheme of: "The cat sat on a mat, Feeling lazy and fat"?',
      options: ['AABB', 'ABAB', 'ABBA', 'No rhyme'],
      correctIndex: 0,
      explanation:
        'mat and fat rhyme (A), and both lines end with rhyming words in pairs: mat(A), fat(A). This is AABB — consecutive lines rhyme with each other (couplets).',
    },
    {
      question: '"The wind howled angrily through the night" is an example of:',
      options: ['Simile', 'Alliteration', 'Personification', 'Onomatopoeia'],
      correctIndex: 2,
      explanation:
        "This is personification — giving human qualities (howled angrily) to a non-human thing (wind). Wind can't literally feel anger; the poet gives it human emotion.",
    },
  ],

  relatedTopics: [
    { name: 'Reading Comprehension', emoji: '📖', lessonId: 'reading-comprehension' },
    { name: 'Story Elements', emoji: '📚', lessonId: 'story-elements' },
    { name: 'Creative Writing', emoji: '✍️', lessonId: 'creative-writing' },
  ],
};

export default poetryAppreciationLesson;
