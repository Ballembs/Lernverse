'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { SUBJECT_ROOMS } from '@/lib/constants';
import SchoolHeader from '@/components/school/SchoolHeader';
import SubjectRoomCard from '@/components/school/SubjectRoomCard';

const DAILY_THOUGHTS = [
  { text: "Every expert was once a beginner. Keep learning!", emoji: "🌱" },
  { text: "Mistakes help us grow. Don't be afraid to try!", emoji: "💪" },
  { text: "Curiosity is your superpower. Ask questions!", emoji: "🔍" },
  { text: "Small steps every day lead to big achievements.", emoji: "🚀" },
  { text: "Your brain is like a muscle. The more you use it, the stronger it gets!", emoji: "🧠" },
  { text: "Learning is a treasure that follows you everywhere.", emoji: "💎" },
  { text: "Be proud of how far you've come!", emoji: "⭐" },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getDailyThought() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return DAILY_THOUGHTS[dayOfYear % DAILY_THOUGHTS.length];
}

export default function HallwayPage() {
  const router = useRouter();
  const student = useAppStore((state) => state.student);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !student) {
      router.push('/');
    }
  }, [mounted, student, router]);

  if (!mounted || !student) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="animate-pulse text-4xl">🏫</div>
      </div>
    );
  }

  const dailyThought = getDailyThought();
  const subjectRooms = Object.values(SUBJECT_ROOMS);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
      <SchoolHeader />

      <main className="max-w-2xl mx-auto px-4 py-6 pb-20">
        {/* Greeting */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold text-gray-800">
            {getGreeting()}, {student.name}! 👋
          </h2>
          <p className="text-gray-500 mt-1">
            Ready to explore and learn today?
          </p>
        </motion.div>

        {/* Daily Thought Card */}
        <motion.div
          className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-5 text-white mb-8 shadow-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">{dailyThought.emoji}</span>
            <div>
              <p className="text-sm font-medium opacity-80 mb-1">
                Thought of the Day
              </p>
              <p className="text-lg font-medium leading-relaxed">
                {dailyThought.text}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Subject Rooms Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>🚪</span>
            Choose a Room to Enter
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {subjectRooms.map((room, index) => (
              <SubjectRoomCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Progress Summary */}
        <motion.div
          className="mt-8 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>📊</span>
            Your Progress
          </h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-amber-50 rounded-xl p-3">
              <div className="text-2xl font-bold text-amber-600">
                {student.xp}
              </div>
              <div className="text-xs text-gray-500">Total XP</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-3">
              <div className="text-2xl font-bold text-orange-600">
                {student.streak}
              </div>
              <div className="text-xs text-gray-500">Day Streak</div>
            </div>
            <div className="bg-emerald-50 rounded-xl p-3">
              <div className="text-2xl font-bold text-emerald-600">
                {student.completedLessons.length}
              </div>
              <div className="text-xs text-gray-500">Lessons Done</div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
