import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Student } from '@/types';

interface AppState {
  student: Student | null;
  setStudent: (name: string, grade: string) => void;
  addXP: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  saveQuizScore: (lessonId: string, score: number) => void;
  incrementStreak: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      student: null,
      setStudent: (name, grade) =>
        set({
          student: {
            name,
            grade,
            xp: 0,
            streak: 1,
            completedLessons: [],
            quizScores: {},
          },
        }),
      addXP: (amount) =>
        set((state) => ({
          student: state.student
            ? { ...state.student, xp: state.student.xp + amount }
            : null,
        })),
      completeLesson: (lessonId) =>
        set((state) => ({
          student: state.student
            ? {
                ...state.student,
                completedLessons: [
                  ...new Set([...state.student.completedLessons, lessonId]),
                ],
              }
            : null,
        })),
      saveQuizScore: (lessonId, score) =>
        set((state) => ({
          student: state.student
            ? {
                ...state.student,
                quizScores: { ...state.student.quizScores, [lessonId]: score },
              }
            : null,
        })),
      incrementStreak: () =>
        set((state) => ({
          student: state.student
            ? { ...state.student, streak: state.student.streak + 1 }
            : null,
        })),
    }),
    { name: 'learnverse-storage' }
  )
);
