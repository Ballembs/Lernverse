import type { Lesson } from '@/types';

export const letterWritingLesson: Lesson = {
  id: 'letter-writing',
  subject: 'english',
  grade: '6',
  chapter: 'Chapter 10: Letter Writing',
  topic: 'The Art of Written Communication',
  syllabus: 'NCERT Class 6 English (2024-25)',
  duration: '22 mins',

  story: [
    {
      text: "Before WhatsApp, before email, even before phones — letters connected people across oceans and years! Letters announced births, declared wars, sealed business deals, and expressed love that lasted lifetimes. Today, formal letters still power business and government. Master letter writing, and you master official communication! ✉️📜",
      visual: '💌',
      type: 'hook',
      bgGradient: 'from-indigo-200 to-purple-200',
    },
    {
      text: "Two types: INFORMAL (to friends, family — casual, warm) and FORMAL (to officials, businesses — structured, professional). Both have formats! Informal: address, date, greeting (Dear Ravi), body, closing (Your friend), signature. Formal: sender's address, date, receiver's address, subject, salutation (Dear Sir/Madam), body, closing (Yours faithfully), signature. 📋",
      visual: '📝',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "FORMAL LETTER FORMAT: Your address (top right) → Date → Receiver's address (left) → Subject line (brief) → Salutation (Dear Sir/Madam) → Body (3 paragraphs: introduction, details, conclusion/request) → Closing (Yours faithfully if you don't know name, Yours sincerely if you do) → Signature. Every element has its place! 📐",
      visual: '📋',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "Common formal letters: APPLICATION (for leave, job, admission), COMPLAINT (about product, service), REQUEST (for information, permission), OFFICIAL COMMUNICATION (to bank, school). Each has a specific tone: applications are humble, complaints are firm but polite, requests are clear and reasonable. Match tone to purpose! 🎯",
      visual: '📨',
      type: 'explain',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "BODY STRUCTURE: Paragraph 1 — introduce yourself and purpose ('I am writing to apply for...'). Paragraph 2 — provide details, reasons, evidence. Paragraph 3 — conclude with specific request or action ('I request you to kindly consider...'). Be clear, concise, and courteous. Avoid emotional language in formal letters! ✍️",
      visual: '📄',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "In India, we write MANY formal letters — applications to schools, complaints to municipal offices, letters to editors, RTI applications! Knowing proper format shows professionalism. Even emails follow letter principles. This is a life skill tested in exams and used throughout your career. Write your first formal letter today! 🇮🇳✨",
      visual: '🏛️',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Letter writing is tested in every board exam and competitive exam. More importantly, you'll write applications, complaints, and official correspondence throughout life. Knowing proper format shows professionalism and ensures your communication is taken seriously.",

  whereUsedInLife: [
    {
      example: 'Job Applications',
      description:
        'Cover letters for jobs follow formal letter format. First impression matters!',
      icon: '💼',
    },
    {
      example: 'Official Complaints',
      description:
        'Complaints to companies, government offices, or consumer forums require formal letters.',
      icon: '📢',
    },
    {
      example: 'School Communication',
      description:
        'Leave applications, transfer certificates, recommendation letters — all formal formats.',
      icon: '🏫',
    },
    {
      example: 'Banking & Legal',
      description:
        'Opening accounts, addressing discrepancies, legal notices — formal letters are essential.',
      icon: '🏦',
    },
  ],

  value: {
    title: 'Respect Through Format',
    message:
      "A properly formatted letter shows respect — for the reader's time and for official processes. It says 'I understand how things work, I am professional, I deserve to be taken seriously.' Whether writing to a principal or a prime minister, proper format is proper respect.",
    action:
      'Write a formal letter to your school principal requesting permission for something (a club, an event, a facility). Use proper format!',
  },

  practiceAtHome: {
    title: 'Letter Writing Mastery',
    materials: [
      'Lined paper or letter pad',
      'Sample letter formats',
      'List of letter writing scenarios',
      'Envelope for addressing practice',
    ],
    steps: [
      'FORMAT MEMORIZATION: Write out the formal letter format skeleton (positions of address, date, subject, etc.) from memory 3 times.',
      'LEAVE APPLICATION: Write a formal letter to your principal requesting 3 days leave for a family function.',
      'COMPLAINT LETTER: Write to an online shopping company about a damaged product you received.',
      'LETTER TO EDITOR: Write a letter to a newspaper about an issue in your locality (garbage, traffic, etc.).',
      'INFORMAL LETTER: Write to a cousin describing your recent trip or festival celebration.',
      'COMPARE: Write the same message (inviting someone to your birthday) as both informal letter and formal invitation. Note differences.',
    ],
    thinkAboutThis:
      'In the age of instant messaging, why do formal letters still matter? What does format communicate beyond the words themselves?',
  },

  quiz: [
    {
      question:
        'When writing to someone whose name you DON\'T know, you should close with:',
      options: [
        'Yours sincerely',
        'Yours faithfully',
        'Yours lovingly',
        'Best regards',
      ],
      correctIndex: 1,
      explanation:
        '"Yours faithfully" is used when you don\'t know the recipient\'s name (Dear Sir/Madam). "Yours sincerely" is used when you know and have used their name (Dear Mr. Sharma). This is a firm rule in formal letters!',
    },
    {
      question: 'In a formal letter, where is the SUBJECT line placed?',
      options: [
        'After the signature',
        'Before the receiver\'s address',
        'After the salutation, before the body',
        'At the very top',
      ],
      correctIndex: 2,
      explanation:
        'The subject line comes after the salutation (Dear Sir/Madam) and before the body of the letter. It briefly states what the letter is about, helping the reader understand the purpose immediately.',
    },
    {
      question: 'Which is the correct salutation for a formal letter?',
      options: [
        'Hey there!',
        'Dear Sir/Madam,',
        'Hi Principal,',
        'To Whom It Concerns',
      ],
      correctIndex: 1,
      explanation:
        '"Dear Sir/Madam," (with a comma) is the correct formal salutation when you don\'t know the person\'s name. "Dear Mr./Ms. [Name]," when you do. Informal greetings like "Hey" are not appropriate for formal letters.',
    },
  ],

  relatedTopics: [
    { name: 'Paragraph Writing', emoji: '📝', lessonId: 'paragraph-writing' },
    { name: 'Punctuation', emoji: '❗', lessonId: 'punctuation' },
    { name: 'Speaking Skills', emoji: '🎤', lessonId: 'speaking-skills' },
  ],
};

export default letterWritingLesson;
