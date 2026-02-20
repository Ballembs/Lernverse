import type { SubjectRoom } from '@/types';

export const GRADES = [
  { id: '1', label: 'Class 1', age: '6-7 yrs' },
  { id: '2', label: 'Class 2', age: '7-8 yrs' },
  { id: '3', label: 'Class 3', age: '8-9 yrs' },
  { id: '4', label: 'Class 4', age: '9-10 yrs' },
  { id: '5', label: 'Class 5', age: '10-11 yrs' },
  { id: '6', label: 'Class 6', age: '11-12 yrs' },
  { id: '7', label: 'Class 7', age: '12-13 yrs' },
  { id: '8', label: 'Class 8', age: '13-14 yrs' },
];

export const SUBJECT_ROOMS: Record<string, SubjectRoom> = {
  science: {
    id: 'science',
    name: 'Science',
    emoji: '🔬',
    color: '#10b981',
    bgColor: '#ecfdf5',
    description: 'Experiments, discovery & wonder',
    corners: ['🧪 Experiments', '🌱 Nature Lab', '🔭 Observe', '⚗️ Mix & Test'],
  },
  maths: {
    id: 'maths',
    name: 'Mathematics',
    emoji: '🔢',
    color: '#6366f1',
    bgColor: '#eef2ff',
    description: 'Puzzles, patterns & problem-solving',
    corners: ['🧩 Puzzles', '🎲 Math Games', '📐 Geometry Kit', '🧮 Mental Math'],
  },
  english: {
    id: 'english',
    name: 'English',
    emoji: '📖',
    color: '#f59e0b',
    bgColor: '#fffbeb',
    description: 'Stories, words & expression',
    corners: ['📚 Story Corner', '✍️ Writing', '🎭 Drama', '🗣️ Speaking'],
  },
  social: {
    id: 'social',
    name: 'Social Studies',
    emoji: '🌍',
    color: '#ef4444',
    bgColor: '#fef2f2',
    description: 'History, geography & our world',
    corners: ['🗺️ Maps', '🏛️ History', '⚖️ Our Rights', '🌏 Cultures'],
  },
  values: {
    id: 'values',
    name: 'Values & Life',
    emoji: '💛',
    color: '#ec4899',
    bgColor: '#fdf2f8',
    description: 'Respect, kindness & responsibility',
    corners: ['🤝 Respect', '🌳 Earth Care', '💰 Money Sense', '❤️ Kindness'],
  },
  projects: {
    id: 'projects',
    name: 'Project Workshop',
    emoji: '🛠️',
    color: '#8b5cf6',
    bgColor: '#f5f3ff',
    description: 'Build, create & apply what you learned',
    corners: ['🚀 Build', '🎨 Design', '📊 Present', '🤝 Team Up'],
  },
};

// Subject-specific color classes for Tailwind
export const SUBJECT_THEME = {
  science: {
    border: 'border-emerald-500',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    gradient: 'from-emerald-500 to-emerald-600',
  },
  maths: {
    border: 'border-indigo-500',
    bg: 'bg-indigo-50',
    text: 'text-indigo-700',
    gradient: 'from-indigo-500 to-indigo-600',
  },
  // ... add more as needed
};
