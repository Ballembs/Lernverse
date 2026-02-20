// Student
export interface Student {
  name: string;
  grade: string;
  xp: number;
  streak: number;
  completedLessons: string[];
  quizScores: Record<string, number>;
}

// Subject Room
export interface SubjectRoom {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
  description: string;
  corners: string[];
}

// Lesson
export interface Lesson {
  id: string;
  subject: string;
  grade: string;
  chapter: string;
  topic: string;
  syllabus: string;
  duration: string;
  story: StoryPart[];
  whyLearnThis: string;
  whereUsedInLife: RealWorldExample[];
  value: ValueConnection;
  practiceAtHome: HomeExperiment;
  quiz: QuizQuestion[];
  relatedTopics: RelatedTopic[];
}

export interface StoryPart {
  text: string;
  visual: string;           // emoji or image reference
  type: 'hook' | 'reveal' | 'explain' | 'connection';
  bgGradient?: string;      // tailwind gradient classes
}

export interface RealWorldExample {
  example: string;
  description: string;
  icon?: string;
}

export interface ValueConnection {
  title: string;
  message: string;
  action: string;
}

export interface HomeExperiment {
  title: string;
  materials?: string[];
  steps: string[];
  thinkAboutThis: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RelatedTopic {
  name: string;
  emoji: string;
  lessonId?: string;
}
