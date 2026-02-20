import type { Lesson } from '@/types';

export const booksAndBurialsLesson: Lesson = {
  id: 'books-and-burials',
  subject: 'social-science',
  grade: '6',
  chapter: 'Chapter 4: What Books and Burials Tell Us',
  topic: 'Secrets from Ancient Texts and Tombs',
  syllabus: 'NCERT Class 6 History - Our Pasts I (2024-25)',
  duration: '20 mins',

  story: [
    {
      text: "What if you could hear the voice of someone who lived 3,000 years ago? You can! The VEDAS are hymns composed around 1500-1000 BCE, memorized perfectly, and passed down generation after generation. They're like voice messages from the ancient past! And buried with the dead? Objects that tell us what people valued most. Let's decode these clues! 📖⚱️",
      visual: '📜',
      type: 'hook',
      bgGradient: 'from-amber-200 to-yellow-200',
    },
    {
      text: "The VEDAS are India's oldest texts, composed in Sanskrit by people who called themselves 'Arya' (noble). There are four Vedas: Rigveda (hymns to gods), Samaveda (musical chants), Yajurveda (ritual formulas), Atharvaveda (spells and medicine). They weren't written down initially — priests memorized them with perfect accuracy using special techniques! 🕉️",
      visual: '📚',
      type: 'reveal',
      bgGradient: 'from-orange-100 to-red-100',
    },
    {
      text: "The Rigveda mentions rivers (especially Saraswati and Sindhu), cattle (wealth was measured in cows!), battles between 'Aryas' and 'Dasas', and gods like Indra (king of gods), Agni (fire), and Varuna (water/sky). Society had priests (Brahmins) and warriors (Rajas). Interestingly, the caste system was NOT rigid then — people could change occupations! ⚔️🐄",
      visual: '👑',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "BURIAL sites reveal beliefs about afterlife. In INAMGAON (Maharashtra), people were buried with pots, food, and tools — things they might 'need' after death. MEGALITHIC burials (huge stone structures like dolmens) are found across South India. Some burials had iron tools, ornaments, even horses! Rich and poor were buried differently. 🪦",
      visual: '⚱️',
      type: 'explain',
      bgGradient: 'from-gray-100 to-slate-200',
    },
    {
      text: "What do burials tell us? Social differences existed — some graves had many goods, others had few. Women and children were buried too, sometimes with jewelry. Iron tools appeared around 1000 BCE, showing technological progress. Some skeletons show injuries or diseases, telling us about ancient health! The dead speak through what was buried with them. 💀",
      visual: '🔍',
      type: 'explain',
      bgGradient: 'from-teal-100 to-cyan-100',
    },
    {
      text: "The Vedas gave us concepts still alive today — dharma, karma, rituals, mantras. Sanskrit became the foundation of many Indian languages. And those ancient burial practices? They evolved into today's funeral customs — the belief that the dead should be treated with respect and given what they need for the journey ahead. Past and present connect! 🇮🇳🙏",
      visual: '🔗',
      type: 'connection',
      bgGradient: 'from-green-100 to-emerald-100',
    },
  ],

  whyLearnThis:
    "Understanding the Vedic period and burial practices reveals the roots of Indian culture — religion, language, social structure. It shows how societies evolve and how beliefs about life and death shape civilizations. These ancient ideas continue to influence modern India.",

  whereUsedInLife: [
    {
      example: 'Language & Literature',
      description:
        'Sanskrit, the language of the Vedas, is the root of Hindi, Marathi, Bengali, and many Indian languages. Vedic mantras are still used in rituals.',
      icon: '📝',
    },
    {
      example: 'Religious Practices',
      description:
        'Hindu rituals — fire ceremonies, mantras, certain festivals — trace back to Vedic times. Even wedding rituals use Vedic hymns!',
      icon: '🕯️',
    },
    {
      example: 'Philosophy & Ethics',
      description:
        'Concepts like karma, dharma, and the cycle of rebirth come from Vedic and post-Vedic thought, influencing billions today.',
      icon: '☸️',
    },
    {
      example: 'Archaeology Careers',
      description:
        'Studying burial sites is part of archaeology. India needs more archaeologists to uncover its rich past!',
      icon: '🔬',
    },
  ],

  value: {
    title: 'Respecting the Past',
    message:
      "Ancient people preserved the Vedas for 3,000 years through perfect memorization — an incredible feat of dedication. They buried their dead with care and respect. Honoring those who came before us, preserving their knowledge, and learning from their lives is how civilizations grow. We stand on the shoulders of countless ancestors.",
    action:
      'Ask your family about an ancestor you never met. What was their name? What did they do? How can you honor their memory?',
  },

  practiceAtHome: {
    title: 'Decode the Past',
    materials: [
      'Paper and colors',
      'A "time capsule" container (box or jar)',
      'Small objects representing your life today',
    ],
    steps: [
      'VEDIC VOCABULARY: Learn 5 Sanskrit words still used today — karma, dharma, mantra, guru, yoga. Find their Vedic meanings.',
      'ORAL TRADITION: Try to memorize a short poem or song perfectly. Imagine doing this with entire books! How did ancient priests do it?',
      'CREATE A TIME CAPSULE: Choose 5 objects that represent YOUR life (a toy, photo, note, etc.). What would future archaeologists think of you?',
      'BURIAL ANALYSIS: Imagine you\'re an archaeologist who found your time capsule 1,000 years later. What would you conclude about this person?',
      'FAMILY TREE: Create a simple family tree going back as far as you can. What "sources" helped you (elders, photos, documents)?',
      'MEGALITHS: Research images of megaliths (dolmens, menhirs) found in South India. Sketch one.',
    ],
    thinkAboutThis:
      'The Vedas were transmitted orally for over 1,000 years before being written down. How accurate can oral transmission be? Are there stories in your family passed down orally? How accurate do you think they are?',
  },

  quiz: [
    {
      question: 'How were the Vedas initially preserved and passed down?',
      options: [
        'Written in books',
        'Carved on stones',
        'Memorized and transmitted orally',
        'Painted on cave walls',
      ],
      correctIndex: 2,
      explanation:
        'The Vedas were composed orally and transmitted through precise memorization techniques for over 1,000 years before being written down. Priests used special methods like chanting patterns to ensure perfect accuracy.',
    },
    {
      question: 'What do burial goods tell us about ancient societies?',
      options: [
        'Nothing — they are just random objects',
        'Beliefs about afterlife and social differences between rich and poor',
        'Only about religious practices',
        'Only about warfare',
      ],
      correctIndex: 1,
      explanation:
        'Burial goods reveal what people believed about life after death (that the dead would need things) and social inequality (rich graves had more goods than poor ones). They also show what items were valued in that society.',
    },
    {
      question: 'Which of these is NOT one of the four Vedas?',
      options: ['Rigveda', 'Samaveda', 'Upanishad', 'Atharvaveda'],
      correctIndex: 2,
      explanation:
        'The four Vedas are Rigveda, Samaveda, Yajurveda, and Atharvaveda. The Upanishads are philosophical texts that came later, as part of the Vedic literature but not one of the four main Vedas themselves.',
    },
  ],

  relatedTopics: [
    { name: 'Earliest Cities', emoji: '🏙️', lessonId: 'earliest-cities' },
    { name: 'Kingdoms & Republics', emoji: '👑', lessonId: 'kingdoms-and-republics' },
    { name: 'Understanding Diversity', emoji: '🤝', lessonId: 'understanding-diversity' },
  ],
};

export default booksAndBurialsLesson;
