import type { Lesson } from '@/types';

export const localGovernmentLesson: Lesson = {
  id: 'local-government',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 14: Local Government',
  topic: 'Democracy At Your Doorstep',
  syllabus: 'NCERT Class 6 Civics - Social and Political Life I (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "The Prime Minister in Delhi won't fix the pothole on your street. The Chief Minister won't ensure your village gets water. So WHO handles these daily-life problems? LOCAL GOVERNMENT — the tier of democracy closest to you! Whether it's a village Panchayat or a city Municipal Corporation, local government affects your life more directly than any other level. Let's explore! 🏘️",
      visual: '🏠',
      type: 'hook',
      bgGradient: 'from-green-200 to-emerald-200',
    },
    {
      text: "In VILLAGES, local government is called PANCHAYATI RAJ — a three-tier system: 1) GRAM PANCHAYAT (village level), 2) PANCHAYAT SAMITI (block level), 3) ZILLA PARISHAD (district level). The Gram Sabha is the assembly of ALL adult village members — true direct democracy! The Sarpanch heads the village. 🌾",
      visual: '🏡',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "In CITIES, we have URBAN LOCAL BODIES: Municipal Corporations (large cities like Delhi, Mumbai), Municipal Councils (medium towns), and Nagar Panchayats (small towns). They're headed by Mayor or Chairperson. Ward councillors represent different areas. They manage city roads, water, garbage, streetlights! 🌆",
      visual: '🏢',
      type: 'explain',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "What does LOCAL government do? Water supply, sanitation, garbage collection, local roads, streetlights, drainage, birth/death certificates, markets, primary schools in some states, local health centers. These are things you see and use EVERY DAY! A good local government = better daily life. 🚰💡🛣️",
      visual: '🔧',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "SPECIAL PROVISIONS make local government more inclusive: 1/3 of all seats reserved for WOMEN (some states have 50%!), reservations for SC/ST. The 73rd and 74th Constitutional Amendments (1992) made Panchayats and Municipalities constitutional bodies with regular elections. This was a revolution — power to the grassroots! 👩‍🌾",
      visual: '⚖️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-teal-100',
    },
    {
      text: "YOU can participate! Attend Gram Sabha meetings (if in a village), contact your councillor or Sarpanch about problems, vote in local elections (when you turn 18), even stand for elections one day! Local government is where democracy becomes REAL — affecting water in your tap, lights on your street, roads you walk. It's democracy at your doorstep! 🇮🇳🗳️",
      visual: '✊',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Local government directly affects your daily life — more than any other level. Understanding it helps you solve local problems, participate in community decisions, and eventually vote in local elections. It's democracy you can see and touch!",

  whereUsedInLife: [
    {
      example: 'Water & Sanitation',
      description:
        'The water in your tap, the drainage on your street — local government manages these. Problems? Contact your local representative!',
      icon: '🚰',
    },
    {
      example: 'Local Roads',
      description:
        'Potholes, streetlights, traffic signals in your area — these are local government responsibility.',
      icon: '🛣️',
    },
    {
      example: 'Birth & Death Certificates',
      description:
        'Need a birth certificate for school? That comes from local municipal office or Panchayat.',
      icon: '📜',
    },
    {
      example: 'Community Decisions',
      description:
        'Where should a new park be? How to solve water shortage? Gram Sabha and local bodies discuss these.',
      icon: '🤝',
    },
  ],

  value: {
    title: 'Start Local, Think Global',
    message:
      "Big changes often start small. Cleaning your village, organizing your neighborhood, solving local problems — these build skills and experience for bigger challenges. Many great leaders started in local politics. Don't wait for 'someone else' to fix local problems. The power is literally at your doorstep — use it!",
    action:
      'Identify one problem in your locality (bad road, garbage, water). Find out who is responsible. Draft a letter or complaint to address it. You have the right!',
  },

  practiceAtHome: {
    title: 'Know Your Local Government',
    materials: [
      'Paper and pen',
      'A walk in your locality',
      'Internet or local office for research',
      'Family members for information',
    ],
    steps: [
      'IDENTIFY YOUR BODY: Are you under a Gram Panchayat, Municipal Corporation, Municipal Council, or Nagar Panchayat? Find out!',
      'FIND YOUR REPRESENTATIVE: Who is your Sarpanch or Ward Councillor? What political party (if any) do they belong to?',
      'LOCAL SERVICES CHECK: Walk around your locality. List 5 services provided by local government (roads, lights, water, garbage pickup...).',
      'PROBLEM LIST: List 3 local problems that local government should fix. Which office should you contact?',
      'GRAM SABHA / WARD MEETING: Research when these meetings happen. What can citizens raise in these meetings?',
      'WOMEN\'S RESERVATION: Find out: What percentage of seats are reserved for women in your local body? Who are the women representatives?',
    ],
    thinkAboutThis:
      'Why do you think 1/3 of seats (or more) are reserved for women in Panchayats? Has this made a difference? What changes have women Sarpanches brought to villages?',
  },

  quiz: [
    {
      question: 'What is the three-tier Panchayati Raj system?',
      options: [
        'Parliament, State Assembly, Courts',
        'Gram Panchayat, Panchayat Samiti, Zilla Parishad',
        'President, Prime Minister, Chief Minister',
        'Municipal Corporation, Council, Committee',
      ],
      correctIndex: 1,
      explanation:
        'The three-tier Panchayati Raj system in rural India consists of: Gram Panchayat (village level), Panchayat Samiti (block level), and Zilla Parishad (district level). This brings democracy to the grassroots!',
    },
    {
      question: 'Which constitutional amendments made local government a constitutional body?',
      options: [
        '42nd and 44th Amendments',
        '73rd and 74th Amendments',
        '1st and 2nd Amendments',
        '100th and 101st Amendments',
      ],
      correctIndex: 1,
      explanation:
        'The 73rd Amendment (1992) for Panchayats and 74th Amendment (1992) for Municipalities made local government a constitutional requirement with mandatory elections, reservations, and specific powers. This was revolutionary!',
    },
    {
      question: 'What is the Gram Sabha?',
      options: [
        'A committee of village elders',
        'An assembly of all adult members of a village',
        'The village police station',
        'A state-level body',
      ],
      correctIndex: 1,
      explanation:
        'The Gram Sabha is the assembly of ALL adult members (18+) of a village. It\'s direct democracy — every villager can participate, ask questions, and hold the Panchayat accountable. This is power in the people\'s hands!',
    },
  ],

  relatedTopics: [
    { name: 'What is Government?', emoji: '🏛️', lessonId: 'what-is-government' },
    { name: 'Kingdoms & Republics', emoji: '👑', lessonId: 'kingdoms-and-republics' },
    { name: 'Understanding Diversity', emoji: '🌈', lessonId: 'understanding-diversity' },
  ],
};

export default localGovernmentLesson;
