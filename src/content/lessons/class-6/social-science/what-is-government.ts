import type { Lesson } from '@/types';

export const whatIsGovernmentLesson: Lesson = {
  id: 'what-is-government',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 13: What is Government?',
  topic: 'The System That Runs Our Country',
  syllabus: 'NCERT Class 6 Civics - Social and Political Life I (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "Who decides the speed limit on roads? Who builds schools and hospitals? Who protects the country? Who makes sure people follow rules? Not any single person — the GOVERNMENT does! But what exactly IS a government? Where does it get its power? And who controls it? Let's peek behind the curtain of how India is actually run! 🏛️🇮🇳",
      visual: '🏢',
      type: 'hook',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
    {
      text: "A GOVERNMENT is the organization that makes and enforces laws, provides services, and manages a country or region. Without government, there'd be chaos — no traffic rules, no schools, no protection from crime! Government has three main functions: making LAWS, implementing them (ADMINISTRATION), and settling disputes (JUSTICE). 📜⚖️",
      visual: '🏛️',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "Governments come in different types: MONARCHY (king/queen rules by birth), DICTATORSHIP (one person seizes total power), and DEMOCRACY (people choose their rulers). India is a DEMOCRACY — the largest in the world with 1.4 billion people! In a democracy, power comes from THE PEOPLE through voting. You will vote one day! 🗳️",
      visual: '🗳️',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "India has THREE LEVELS of government: CENTRAL (Union Government in Delhi — handles defense, foreign policy, national issues), STATE (state capitals — handles police, health, education), and LOCAL (cities and villages — handles local roads, water, sanitation). Each level handles different things! 🏠🏙️🇮🇳",
      visual: '📊',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Why do we NEED government? To PROTECT from external threats (army) and internal crime (police). To PROVIDE services — schools, hospitals, roads, electricity. To ENSURE justice — courts settle disputes fairly. To MAKE RULES for living together peacefully. Without government, who would do all this? 🚔🏥🛣️",
      visual: '🛡️',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "In a democracy like India, government WORKS FOR the people. If you don't like what the government does, you can vote them out! You can write letters, protest peacefully, use Right to Information. Government is not 'them' — it's 'us'! The Constitution gives YOU the power. Use it wisely! 🇮🇳✨",
      visual: '💪',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Understanding government is essential for citizenship. You'll vote, pay taxes, use public services, and perhaps work for or interact with government. Knowing how it works helps you participate effectively in democracy and hold leaders accountable.",

  whereUsedInLife: [
    {
      example: 'Voting',
      description:
        'At 18, you\'ll vote to choose who runs the government. Understanding government helps you vote wisely!',
      icon: '🗳️',
    },
    {
      example: 'Using Public Services',
      description:
        'Schools, hospitals, roads, trains — government provides or regulates these. You interact with government daily!',
      icon: '🏫',
    },
    {
      example: 'Following Laws',
      description:
        'Traffic rules, property laws, tax rules — government makes these. Knowing how laws are made helps you understand why they exist.',
      icon: '📜',
    },
    {
      example: 'Solving Problems',
      description:
        'Water shortage? Bad roads? You can petition the government, write to representatives, use RTI — these are your tools!',
      icon: '🔧',
    },
  ],

  value: {
    title: 'Power With Accountability',
    message:
      "In a democracy, leaders have power — but also accountability. They must answer to the people. This applies to everyone with any power — class monitor, team captain, boss. Power is not for personal benefit; it's for serving others. The best leaders remember they serve the people, not the other way around.",
    action:
      'If you were given power (class monitor, team leader), how would you use it? What would you do to help others? How would you be accountable?',
  },

  practiceAtHome: {
    title: 'Government Explorer',
    materials: [
      'Paper and pen',
      'Internet for research',
      'News sources',
      'Family members to discuss with',
    ],
    steps: [
      'THREE LEVELS: List 3 things handled by Central government, 3 by State government, and 3 by Local government.',
      'WHO REPRESENTS YOU: Find out: Who is your MP (Member of Parliament)? MLA (Member of Legislative Assembly)? Ward councillor or village head?',
      'GOVERNMENT IN A DAY: Track one day. How many things did you use that government provides or regulates? (Roads, water, electricity, school...)',
      'NEWS WATCH: Find a news story about government action. What did the government do? Which level of government was involved?',
      'DEMOCRACY vs DICTATORSHIP: Make a comparison chart. What can citizens do in democracy that they can\'t in dictatorship?',
      'CONSTITUTION READING: Read the Preamble of the Indian Constitution. What does it promise to all citizens?',
    ],
    thinkAboutThis:
      'If there were no government, what would happen? Who would build roads? Who would protect you from crime? Who would settle disputes? Imagine a week without any government.',
  },

  quiz: [
    {
      question: 'What are the three main functions of government?',
      options: [
        'Eating, sleeping, working',
        'Making laws, implementing laws, settling disputes',
        'Teaching, building, selling',
        'Voting, ruling, fighting',
      ],
      correctIndex: 1,
      explanation:
        'Government has three main functions: LEGISLATIVE (making laws), EXECUTIVE (implementing laws through administration), and JUDICIARY (settling disputes and ensuring justice). These are often called the three branches of government.',
    },
    {
      question: 'In a democracy, where does the government get its power from?',
      options: [
        'The military',
        'Wealthy businesspeople',
        'The people, through elections',
        'Religious leaders',
      ],
      correctIndex: 2,
      explanation:
        'In a democracy, power ultimately comes from the PEOPLE. Citizens vote to elect their representatives, who then form the government. If people are unhappy, they can vote for different leaders in the next election.',
    },
    {
      question: 'Which level of government handles defense and foreign policy in India?',
      options: [
        'Local government (Panchayat)',
        'State government',
        'Central (Union) government',
        'Municipal corporation',
      ],
      correctIndex: 2,
      explanation:
        'Defense and foreign policy are handled by the Central (Union) Government in Delhi. These are national matters that need unified policy. States handle things like police and education, while local bodies handle local issues.',
    },
  ],

  relatedTopics: [
    { name: 'Local Government', emoji: '🏘️', lessonId: 'local-government' },
    { name: 'Kingdoms & Republics', emoji: '👑', lessonId: 'kingdoms-and-republics' },
    { name: 'Diversity & Discrimination', emoji: '⚖️', lessonId: 'diversity-and-discrimination' },
  ],
};

export default whatIsGovernmentLesson;
