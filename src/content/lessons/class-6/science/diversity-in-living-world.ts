import type { Lesson } from '@/types';

export const diversityInLivingWorldLesson: Lesson = {
  id: 'diversity-in-living-world',
  subject: 'science',
  grade: '6',
  chapter: 'Chapter 2: Diversity in the Living World',
  topic: 'A Million Different Neighbours',
  syllabus: 'NCERT Class 6 Science - Curiosity (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "Close your eyes and take a walk in your imagination — from your home to the nearest park. How many different living things would you pass? The neem tree outside, the crow on the wire, the stray dog, the ants on the wall, the moss on the old building, the lizard near the tubelight... You're surrounded by LIFE everywhere! 🌿🐦🐜",
      visual: '🌳',
      type: 'hook',
      bgGradient: 'from-green-100 to-emerald-100',
    },
    {
      text: "Scientists estimate there are about 8.7 MILLION different species on Earth — and we've only discovered about 1.2 million so far! From the tiniest bacteria you can't see to the massive blue whale in the ocean, from the cactus in Rajasthan to the orchid in Meghalaya — life has found a way to exist EVERYWHERE. This variety is called BIODIVERSITY! 🌍",
      visual: '🦋',
      type: 'reveal',
      bgGradient: 'from-blue-100 to-cyan-100',
    },
    {
      text: "But with millions of species, how do scientists keep track? They CLASSIFY them into groups based on similarities! The biggest groups are: PLANTS (make their own food), ANIMALS (eat other living things), FUNGI (like mushrooms — decomposers), and tiny MICROORGANISMS (bacteria, viruses). It's like organizing your bookshelf by subject! 📚",
      visual: '🗂️',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "Animals are further divided: VERTEBRATES have backbones (fish, frogs, snakes, birds, mammals like us!) and INVERTEBRATES don't (insects, spiders, worms, jellyfish). Plants are divided too: FLOWERING plants (mango, rose) and NON-FLOWERING plants (ferns, moss). Each group has special features that help them survive! 🐟🦎🐦",
      visual: '🔬',
      type: 'explain',
      bgGradient: 'from-amber-100 to-orange-100',
    },
    {
      text: "Every living thing has a HABITAT — a place that provides food, water, shelter, and the right conditions to survive. Fish need water, camels survive in deserts, polar bears need ice. A tiger in the Sundarbans and a snow leopard in Ladakh are both cats, but they've adapted to completely different homes! 🏔️🌊",
      visual: '🏡',
      type: 'explain',
      bgGradient: 'from-teal-100 to-green-100',
    },
    {
      text: "India is one of the world's most biodiverse countries! We have the Bengal tiger, the Asiatic lion (only in Gir, Gujarat!), one-horned rhinos in Assam, elephants in Kerala, thousands of bird species, and countless plants used in Ayurveda. This diversity isn't just beautiful — it keeps our ecosystems healthy and gives us food, medicine, and clean air. 🇮🇳💚",
      visual: '🐅',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "Biodiversity keeps our planet alive. Different species depend on each other — bees pollinate flowers, earthworms enrich soil, trees give oxygen. When one species disappears, it affects many others. Understanding biodiversity helps us protect it before it's too late.",

  whereUsedInLife: [
    {
      example: 'Medicine from Nature',
      description:
        'Many medicines come from plants and animals. Neem is antibacterial, tulsi helps colds, and aspirin originally came from willow tree bark!',
      icon: '💊',
    },
    {
      example: 'Food Diversity',
      description:
        'Different regions grow different crops because of biodiversity. Rice in Bengal, wheat in Punjab, coconut in Kerala — all adapted to local conditions.',
      icon: '🌾',
    },
    {
      example: 'Wildlife Tourism',
      description:
        'Jim Corbett, Ranthambore, Kaziranga — millions visit these parks to see diverse wildlife. It creates jobs and protects forests!',
      icon: '📸',
    },
    {
      example: 'Pollination',
      description:
        'Bees, butterflies, and birds pollinate flowers so we get fruits and vegetables. Without them, no mangoes, no apples, no tomatoes!',
      icon: '🐝',
    },
  ],

  value: {
    title: 'Every Life Has Value',
    message:
      "We often think some animals are 'useless' — like spiders or earthworms. But every creature has a role. Spiders control insect populations. Earthworms make soil fertile. The variety of life makes Earth livable. Respect every creature, even the small and 'ugly' ones!",
    action:
      'This week, observe 10 different living things around your home or school. Note their name (if you know it), where you found them, and guess what role they play in nature.',
  },

  practiceAtHome: {
    title: 'Biodiversity Survey in Your Area',
    materials: [
      'A notebook and pen',
      'A magnifying glass (optional)',
      'A camera or phone (optional)',
      '30 minutes of observation time',
    ],
    steps: [
      'Choose a small area — your garden, balcony, nearby park, or even your street.',
      'Walk slowly and observe carefully. Look up (trees, birds), around (bushes, walls), and down (ground, under rocks).',
      'List every different living thing you see — plants, animals, insects, fungi (mushrooms), etc.',
      'Categorize them: Plant or Animal? If animal — vertebrate or invertebrate?',
      'Note their habitat: Where exactly did you find them? Why do you think they live there?',
      'Count the total number of different species you found. This is your area\'s biodiversity index!',
    ],
    thinkAboutThis:
      'Did you find more plants or more animals? More vertebrates or invertebrates? Why do you think some areas have more biodiversity than others?',
  },

  quiz: [
    {
      question: 'What is biodiversity?',
      options: [
        'The study of human biology',
        'The variety of all living things on Earth',
        'A type of ecosystem',
        'The number of zoos in a country',
      ],
      correctIndex: 1,
      explanation:
        'Biodiversity means the variety (diversity) of all living things (bio) on Earth — from tiny bacteria to giant whales, from desert cacti to rainforest orchids. The more variety, the healthier our planet!',
    },
    {
      question: 'Which of these is an invertebrate (animal WITHOUT a backbone)?',
      options: [
        'Fish',
        'Snake',
        'Butterfly',
        'Frog',
      ],
      correctIndex: 2,
      explanation:
        'Butterflies are invertebrates — they have no backbone (spine). Fish, snakes, and frogs all have backbones, making them vertebrates. Most animals on Earth are actually invertebrates!',
    },
    {
      question: 'Why is biodiversity important?',
      options: [
        'It makes nature look pretty',
        'Different species depend on each other for food, pollination, and keeping ecosystems balanced',
        'It helps us win wildlife photography contests',
        'It increases land prices',
      ],
      correctIndex: 1,
      explanation:
        'Biodiversity is like a web — each species connects to others. Bees pollinate crops, earthworms enrich soil, trees produce oxygen. If one species disappears, it affects many others. We need biodiversity to survive!',
    },
  ],

  relatedTopics: [
    { name: 'Living Creatures', emoji: '🦎', lessonId: 'living-creatures' },
    { name: 'Habitats & Adaptation', emoji: '🏔️', lessonId: 'habitats-adaptation' },
    { name: 'Conservation', emoji: '🌿', lessonId: 'conservation' },
  ],
};

export default diversityInLivingWorldLesson;
