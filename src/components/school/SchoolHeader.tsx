'use client';

import { useAppStore } from '@/lib/store';
import XPBadge from '@/components/ui/XPBadge';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

export default function SchoolHeader() {
  const student = useAppStore((state) => state.student);

  if (!student) return null;

  return (
    <motion.header
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        {/* Logo & Class */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏫</span>
          <div>
            <h1 className="font-bold text-gray-900 text-sm leading-tight">LearnVerse</h1>
            <p className="text-xs text-gray-500">Class {student.grade}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3">
          {/* Streak */}
          <motion.div
            className="flex items-center gap-1 bg-orange-50 text-orange-600 px-2 py-1 rounded-full text-sm font-medium"
            whileHover={{ scale: 1.05 }}
          >
            <Flame className="w-4 h-4" />
            <span>{student.streak}</span>
          </motion.div>

          {/* XP */}
          <XPBadge xp={student.xp} size="sm" />

          {/* Avatar */}
          <motion.div
            className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
            whileHover={{ scale: 1.1 }}
          >
            {student.name.charAt(0).toUpperCase()}
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
