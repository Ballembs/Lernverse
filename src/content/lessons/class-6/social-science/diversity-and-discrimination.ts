import type { Lesson } from '@/types';

export const diversityAndDiscriminationLesson: Lesson = {
  id: 'diversity-and-discrimination',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 12: Diversity and Discrimination',
  topic: 'When Differences Become Unfair Treatment',
  syllabus: 'NCERT Class 6 Civics - Social and Political Life I (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "Imagine being told you can't drink from a water tap because of the family you were born into. Or being laughed at because of how you speak. Or being denied a job because of your religion. This ACTUALLY happened — and still happens. When diversity is used to treat people UNFAIRLY, it becomes DISCRIMINATION. Let's understand this painful truth — and how to fight it. 😔✊",
      visual: '⚖️',
      type: 'hook',
      bgGradient: 'from-gray-200 to-slate-200',
    },
    {
      text: "PREJUDICE means 'pre-judging' — forming opinions about people before knowing them, based on their group (caste, religion, gender, region). 'All [group] are lazy/dirty/dishonest' — these are prejudices. STEREOTYPE is a fixed, oversimplified image of a group. Both lead to DISCRIMINATION — unfair treatment based on these biases. 🧠",
      visual: '🎭',
      type: 'reveal',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "India's most painful discrimination: CASTE. For centuries, some people were called 'untouchable' — denied entry to temples, schools, wells, even villages! They did essential work (cleaning, leather-working) but were treated as less than human. This wasn't just prejudice — it was systematic oppression sanctioned by society. 💔",
      visual: '⛓️',
      type: 'explain',
      bgGradient: 'from-red-100 to-orange-100',
    },
    {
      text: "Heroes fought back: DR. B.R. AMBEDKAR, born into a 'lower' caste, faced terrible discrimination but became a brilliant lawyer and the chief architect of India's Constitution! He ensured it PROHIBITED untouchability and discrimination. Other reformers — Jyotiba Phule, Periyar, Savitribai Phule — dedicated lives to fighting caste discrimination. 🏛️📜",
      visual: '👤',
      type: 'explain',
      bgGradient: 'from-blue-100 to-indigo-100',
    },
    {
      text: "Discrimination also affects GENDER (girls denied education), RELIGION (minorities treated unfairly), REGION (migrants mocked for accents), and DISABILITY (people excluded from opportunities). The Constitution gives EQUALITY — but laws alone don't change hearts. Discrimination continues when we make fun of 'others,' exclude them, or believe stereotypes. 🚫",
      visual: '🔍',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "YOU can fight discrimination: Question stereotypes. Include the excluded. Speak up when you see unfairness. Don't laugh at jokes that mock groups. Learn about people different from you. India's Constitution promises justice, liberty, equality, and fraternity — YOU are responsible for making it real! 🇮🇳✊",
      visual: '💪',
      type: 'connection',
      bgGradient: 'from-green-100 to-teal-100',
    },
  ],

  whyLearnThis:
    "Discrimination causes immense suffering and holds society back. Understanding how prejudice works helps us recognize it — in ourselves and others — and fight it. As citizens, we have a duty to uphold equality. Fighting discrimination makes India stronger and more just.",

  whereUsedInLife: [
    {
      example: 'School & Friendships',
      description:
        'Bullying often comes from prejudice. Understanding discrimination helps you stand up for classmates who are treated unfairly.',
      icon: '🏫',
    },
    {
      example: 'Workplace & Hiring',
      description:
        'Laws prohibit discrimination in jobs. Understanding these helps you know your rights and support fair practices.',
      icon: '💼',
    },
    {
      example: 'Media & Stereotypes',
      description:
        'Movies and ads often show stereotypes. Recognizing them helps you think critically about what you see.',
      icon: '📺',
    },
    {
      example: 'Civic Participation',
      description:
        'Voting, volunteering, and speaking up against injustice — these are how citizens fight discrimination in democracy.',
      icon: '🗳️',
    },
  ],

  value: {
    title: 'Judge People as Individuals',
    message:
      "Every person is unique. Judging someone because of their caste, religion, gender, or any group is lazy thinking — and it's wrong. The brilliant Dr. Ambedkar was dismissed because of his caste. How many geniuses have been wasted because of prejudice? Judge people by their character and actions, not by the group they were born into.",
    action:
      'Think of a time you or someone you know was treated unfairly because of belonging to a group. How did it feel? What could have been done differently?',
  },

  practiceAtHome: {
    title: 'Be an Equality Champion',
    materials: [
      'Paper and pen for reflection',
      'Access to Constitution (online)',
      'Newspapers or news apps',
      'Conversation partners',
    ],
    steps: [
      'STEREOTYPE CHECK: List 3 stereotypes you\'ve heard about a group. Now think: Is this true for EVERYONE in that group? How do you know?',
      'AMBEDKAR RESEARCH: Learn about Dr. B.R. Ambedkar\'s life. What discrimination did he face? How did he fight back?',
      'CONSTITUTIONAL RIGHTS: Read Articles 14-18 of the Indian Constitution (Right to Equality). What do they promise?',
      'NEWS ANALYSIS: Find a news story about discrimination. Who was affected? Was there justice?',
      'PRIVILEGE REFLECTION: List 5 things you can do easily that some others cannot because of discrimination (enter certain places, wear certain clothes, eat with anyone...).',
      'ALLY PLEDGE: Write 3 things YOU will do to fight discrimination in your daily life.',
    ],
    thinkAboutThis:
      'Discrimination often continues because "good people" stay silent. If you saw someone being treated unfairly because of their caste or religion, what would you do? What SHOULD you do?',
  },

  quiz: [
    {
      question: 'What is the difference between prejudice and discrimination?',
      options: [
        'They mean the same thing',
        'Prejudice is a belief/attitude; discrimination is unfair action based on that belief',
        'Discrimination is a belief; prejudice is an action',
        'Prejudice is legal; discrimination is illegal',
      ],
      correctIndex: 1,
      explanation:
        'Prejudice is pre-judging — having negative beliefs about a group without knowing them. Discrimination is when these beliefs lead to unfair treatment or action against people. Prejudice is in the mind; discrimination is in behavior.',
    },
    {
      question: 'Who was Dr. B.R. Ambedkar and what was his contribution?',
      options: [
        'First Prime Minister of India',
        'Chief architect of the Constitution who fought caste discrimination',
        'A famous scientist',
        'Leader of the Congress party',
      ],
      correctIndex: 1,
      explanation:
        'Dr. B.R. Ambedkar, despite facing severe caste discrimination, became a brilliant jurist and the chief architect of India\'s Constitution. He ensured the Constitution prohibited untouchability and guaranteed equality to all citizens.',
    },
    {
      question: 'Which of the following is NOT a form of discrimination?',
      options: [
        'Denying someone a job because of their caste',
        'Respecting someone\'s religious practices different from yours',
        'Mocking someone for their regional accent',
        'Not allowing girls to attend school',
      ],
      correctIndex: 1,
      explanation:
        'Respecting someone\'s different religious practices is NOT discrimination — it\'s the opposite! It\'s accepting diversity. Discrimination means treating people unfairly based on their identity, like denying jobs, mocking differences, or restricting opportunities.',
    },
  ],

  relatedTopics: [
    { name: 'Understanding Diversity', emoji: '🌈', lessonId: 'understanding-diversity' },
    { name: 'What is Government?', emoji: '🏛️', lessonId: 'what-is-government' },
    { name: 'Local Government', emoji: '🏘️', lessonId: 'local-government' },
  ],
};

export default diversityAndDiscriminationLesson;
