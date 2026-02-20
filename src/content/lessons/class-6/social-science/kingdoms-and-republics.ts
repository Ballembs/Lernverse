import type { Lesson } from '@/types';

export const kingdomsAndRepublicsLesson: Lesson = {
  id: 'kingdoms-and-republics',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 5: Kingdoms, Kings and an Early Republic',
  topic: 'When India Invented Democracy',
  syllabus: 'NCERT Class 6 History - Our Pasts I (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "You probably think democracy came from Greece or America, right? Surprise! Over 2,500 years ago, while most of the world had kings, parts of India had REPUBLICS — the Vajji confederacy where leaders were ELECTED and decisions made by assemblies! Ancient India experimented with democracy long before it was cool. Let's explore how India was governed! 🗳️🇮🇳",
      visual: '👑',
      type: 'hook',
      bgGradient: 'from-purple-200 to-indigo-200',
    },
    {
      text: "By 600 BCE, small chiefdoms had become large MAHAJANAPADAS (great kingdoms). There were 16 of them! Two types existed: MONARCHIES ruled by kings (like Magadha, Kosala) and REPUBLICS/GANAS ruled by assemblies (like Vajji, Malla). The Buddha himself came from the Shakya republic! 🏛️",
      visual: '🗺️',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Kingdoms needed RESOURCES: Taxes from farmers, traders, and craftspeople. They needed ARMIES to protect land and conquer more. So they built CAPITALS — Rajagriha (Magadha), Shravasti (Kosala), Vaishali (Vajji). Iron tools helped clear forests for farming and make better weapons. More food = more soldiers = more power! ⚔️💰",
      visual: '🏰',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "In REPUBLICS like Vajji, there was no single king. Leaders called 'rajas' were chosen by the clan. They met in assemblies to discuss and debate policies. Decisions required agreement. The Buddha praised Vajji's system! Unfortunately, republics were eventually conquered by more centralized kingdoms like Magadha. 🗣️",
      visual: '🤝',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "MAGADHA became the most powerful — blessed with fertile land, iron deposits, elephants, and strategic location. Bimbisara and his son Ajatashatru expanded it through conquest and diplomacy. Magadha would eventually become the core of the Maurya Empire under Chandragupta, and later the Gupta Empire. The foundation was laid here! 👑",
      visual: '🐘',
      type: 'explain',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "Why does this matter? India's constitution drew from these ancient ideas — that people can govern themselves, that assemblies can make laws, that power should be discussed and shared. Our Parliament is an evolution of those ancient assemblies. Democracy isn't foreign to India — it's in our DNA! 🇮🇳✨",
      visual: '📜',
      type: 'connection',
      bgGradient: 'from-pink-100 to-rose-100',
    },
  ],

  whyLearnThis:
    "Understanding ancient governance helps us appreciate India's democratic traditions. It shows that ideas like assemblies, voting, and debate are not borrowed but have ancient roots in our land. It also explains how states organize resources and power — relevant to understanding government today.",

  whereUsedInLife: [
    {
      example: 'Modern Democracy',
      description:
        'India\'s Parliament, legislative assemblies, and panchayats echo ancient republican assemblies where leaders debated and decided together.',
      icon: '🏛️',
    },
    {
      example: 'Taxation',
      description:
        'Ancient kingdoms taxed people to fund armies and projects. Today\'s GST, income tax — same principle: citizens contribute for common services.',
      icon: '💰',
    },
    {
      example: 'Federalism',
      description:
        'Ancient India had janapadas (regions) within mahajanapadas. India\'s states within a nation follow a similar structure.',
      icon: '🗺️',
    },
    {
      example: 'Political Debates',
      description:
        'Election campaigns, parliamentary debates, TV discussions — these continue the ancient tradition of public deliberation on governance!',
      icon: '📺',
    },
  ],

  value: {
    title: 'Power With Responsibility',
    message:
      "Ancient republics showed that power could be shared and debated, not just grabbed. But kingdoms showed that unity and strong leadership could achieve much too. Good governance needs both — listening to people AND making decisive action. Whether you're leading a group project or a nation, balance is key.",
    action:
      'Next time you\'re in a group decision, observe: Is there a "king" who decides alone? Or a "republic" where everyone discusses? Which works better in different situations?',
  },

  practiceAtHome: {
    title: 'Ancient Government Simulation',
    materials: [
      'Paper for maps and notes',
      'Family members or friends (for role-play)',
      'Optional: play money or tokens for taxation',
    ],
    steps: [
      'MAP THE MAHAJANAPADAS: Draw a simple map of India and mark some of the 16 mahajanapadas: Magadha, Kosala, Vajji, Gandhara, Kuru, Panchala.',
      'MONARCHY vs REPUBLIC: Write a comparison chart: How were decisions made? Who had power? What were pros and cons of each?',
      'ROLE PLAY - MONARCHY: Play "King" for a day in your family. Make all decisions yourself. How does it feel? How do others feel?',
      'ROLE PLAY - REPUBLIC: Now make decisions through family "assembly" — discuss and vote. What\'s different? What\'s harder?',
      'TAXATION GAME: If you were a king, what would you tax? (Crops, trade, salt?) How much is fair? How would you spend it?',
      'BUDDHA\'S ADVICE: Research what the Buddha advised the Vajjis for staying strong as a republic. Do these principles apply today?',
    ],
    thinkAboutThis:
      'Why did kingdoms (monarchies) eventually defeat republics? Was it inevitable, or could republics have survived with different choices?',
  },

  quiz: [
    {
      question: 'What was special about the Vajji confederacy?',
      options: [
        'It had the largest army',
        'It was ruled by an assembly of leaders, not a single king',
        'It was the richest kingdom',
        'It invented iron tools',
      ],
      correctIndex: 1,
      explanation:
        'Vajji was a "gana" or republic where leaders called rajas met in assemblies to discuss and decide on important matters. There was no single hereditary king. The Buddha praised this system!',
    },
    {
      question: 'Why did Magadha become the most powerful mahajanapada?',
      options: [
        'It had the best climate',
        'Fertile land, iron deposits, elephants, and strategic location',
        'It had the oldest civilization',
        'It was protected by the sea',
      ],
      correctIndex: 1,
      explanation:
        'Magadha had natural advantages: very fertile land for agriculture, iron ore for weapons and tools, forests with elephants for armies, and strategic control of major trade routes. Its capital Rajagriha was well-fortified.',
    },
    {
      question: 'What are the two main types of governance seen in Mahajanapadas?',
      options: [
        'Democracy and Dictatorship',
        'Monarchy (kingdoms) and Republic (ganas)',
        'Federal and Unitary',
        'Colonial and Independent',
      ],
      correctIndex: 1,
      explanation:
        'Mahajanapadas were either monarchies (ruled by a hereditary king, like Magadha) or republics/ganas (ruled by assemblies of leaders, like Vajji). This shows ancient India had multiple governance systems!',
    },
  ],

  relatedTopics: [
    { name: 'Books and Burials', emoji: '📚', lessonId: 'books-and-burials' },
    { name: 'What is Government?', emoji: '🏛️', lessonId: 'what-is-government' },
    { name: 'Local Government', emoji: '🏘️', lessonId: 'local-government' },
  ],
};

export default kingdomsAndRepublicsLesson;
