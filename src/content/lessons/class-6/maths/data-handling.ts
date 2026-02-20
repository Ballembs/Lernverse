import type { Lesson } from '@/types';

export const dataHandlingLesson: Lesson = {
  id: 'data-handling',
  subject: 'maths',
  grade: '6',
  chapter: 'Chapter 4: Data Handling and Presentation',
  topic: 'Turning Numbers into Stories',
  syllabus: 'NCERT Class 6 Mathematics - Ganita Prakash (2024-25)',
  duration: '18 mins',

  story: [
    {
      text: "India has 1.4 BILLION people. If I listed each person's age, would you read it? Of course not! But if I say '26% are under 14, 67% are working age, 7% are senior citizens' — now you understand India! DATA is just numbers, but when we organize and present it smartly, it tells powerful stories! 📊🇮🇳",
      visual: '📈',
      type: 'hook',
      bgGradient: 'from-blue-200 to-indigo-200',
    },
    {
      text: "DATA is raw information — numbers, facts, observations. DATA HANDLING is collecting, organizing, and presenting this information so it makes sense. When teachers record your marks, when hospitals track patients, when ISRO monitors rockets — they're all handling data! You do it too when you count your Pokemon cards by type! 🎴",
      visual: '📋',
      type: 'reveal',
      bgGradient: 'from-amber-100 to-yellow-100',
    },
    {
      text: "TALLY MARKS are the simplest way to count: | | | | ⫽ means 5. FREQUENCY TABLES organize data into categories with counts. If 12 students like cricket, 8 like football, 5 like badminton — a frequency table shows this clearly. The number in each category is called FREQUENCY! 📝",
      visual: '📊',
      type: 'explain',
      bgGradient: 'from-green-100 to-teal-100',
    },
    {
      text: "PICTOGRAPHS use pictures to represent data — each 🏏 might represent 5 students who like cricket. BAR GRAPHS use rectangular bars where the height shows the value. Both make data VISUAL and easy to compare. Which month had most rainfall? Just look at the tallest bar! 📶",
      visual: '📉',
      type: 'explain',
      bgGradient: 'from-purple-100 to-pink-100',
    },
    {
      text: "To understand data better, we calculate AVERAGES. The MEAN (average) is the sum divided by count: if 5 friends have ₹10, ₹20, ₹15, ₹25, ₹30, the mean is (10+20+15+25+30)÷5 = ₹20. The MODE is the most frequent value. The RANGE is highest minus lowest (₹30-₹10 = ₹20). Each tells a different story! 🧮",
      visual: '➗',
      type: 'explain',
      bgGradient: 'from-cyan-100 to-blue-100',
    },
    {
      text: "India's Census counts every person every 10 years — the world's largest data collection! Election results, COVID tracking, IPL statistics, school report cards — data is everywhere. Companies like Infosys and TCS became giants by handling data well. Understanding data makes you powerful in the modern world! 💼",
      visual: '🌍',
      type: 'connection',
      bgGradient: 'from-orange-100 to-red-100',
    },
  ],

  whyLearnThis:
    "We live in a data-driven world. News uses statistics, advertisements use data to influence you, and decisions are made based on data analysis. Understanding data handling helps you interpret information critically, make informed decisions, and not be fooled by misleading statistics!",

  whereUsedInLife: [
    {
      example: 'Weather Forecasting',
      description:
        'IMD collects temperature, rainfall, wind data from thousands of stations, analyzes patterns, and predicts weather. Your weather app uses this data!',
      icon: '🌤️',
    },
    {
      example: 'Sports Statistics',
      description:
        'Batting averages, bowling economy, run rates — cricket is full of data! Teams use data analysis to plan strategies and select players.',
      icon: '🏏',
    },
    {
      example: 'School Report Cards',
      description:
        'Your marks are data! Average marks, highest/lowest scores, class performance — teachers use data to understand how the class is doing.',
      icon: '📝',
    },
    {
      example: 'Social Media',
      description:
        'Instagram tracks which posts you like, YouTube tracks what you watch — they use this data to recommend content. You generate data constantly!',
      icon: '📱',
    },
  ],

  value: {
    title: 'Numbers Can Lie (If You Let Them)',
    message:
      "Data can be presented in ways that mislead. A graph with a manipulated scale can make small differences look huge. 'Average' can hide inequality. Learning data handling helps you ask the right questions: How was this collected? What's being hidden? Is this the full picture?",
    action:
      'Find a graph in a newspaper or online. Check: Does the scale start at zero? Are the comparisons fair? Could the same data tell a different story?',
  },

  practiceAtHome: {
    title: 'Be a Data Detective',
    materials: [
      'Paper and colored pencils',
      'Your family members (as data sources!)',
      'Newspaper or phone for finding real data',
    ],
    steps: [
      'COLLECT DATA: Ask 10 people their favorite fruit. Record using tally marks.',
      'FREQUENCY TABLE: Convert tallies to a frequency table with columns: Fruit | Tally | Frequency.',
      'BAR GRAPH: Draw a bar graph. X-axis = fruits, Y-axis = number of people. Make bars proportional!',
      'PICTOGRAPH: Redraw using pictures (🍎 = 1 person). Which is easier to read?',
      'CALCULATE: Find the mode (most popular fruit) and range (difference between most and least popular).',
      'ANALYZE: Write 3 sentences describing what your data shows. Who would find this data useful?',
    ],
    thinkAboutThis:
      'If you asked different 10 people, would you get the same results? Why do surveys ask thousands of people instead of just 10?',
  },

  quiz: [
    {
      question: 'If the marks of 5 students are 45, 55, 60, 50, and 40, what is the mean (average)?',
      options: ['45', '50', '55', '60'],
      correctIndex: 1,
      explanation:
        'Mean = Sum of all values ÷ Number of values = (45+55+60+50+40) ÷ 5 = 250 ÷ 5 = 50. The average mark is 50, which gives us the "typical" performance.',
    },
    {
      question: 'In a pictograph, 🚗 represents 10 cars. If there are 🚗🚗🚗🚗 shown, how many cars does this represent?',
      options: ['4 cars', '10 cars', '40 cars', '14 cars'],
      correctIndex: 2,
      explanation:
        'Each 🚗 symbol represents 10 cars. So 4 symbols represent 4 × 10 = 40 cars. Pictographs use a key to show what each symbol represents.',
    },
    {
      question: 'The scores in a game are: 5, 8, 8, 10, 8, 12. What is the mode?',
      options: ['5', '8', '10', '12'],
      correctIndex: 1,
      explanation:
        'The mode is the value that appears most frequently. 8 appears three times, while all other numbers appear only once. So 8 is the mode of this data set.',
    },
  ],

  relatedTopics: [
    { name: 'Patterns in Mathematics', emoji: '🔢', lessonId: 'patterns-in-mathematics' },
    { name: 'Fractions', emoji: '🥧', lessonId: 'fractions' },
    { name: 'Number Play', emoji: '🎲', lessonId: 'number-play' },
  ],
};

export default dataHandlingLesson;
