'use client';

import { motion } from 'framer-motion';
import type { ValueConnection } from '@/types';

interface ValueLessonProps {
  value: ValueConnection;
}

export default function ValueLesson({ value }: ValueLessonProps) {
  return (
    <motion.div
      className="bg-gradient-to-br from-pink-50 to-rose-100 rounded-2xl p-6 border border-pink-200"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-3xl">💝</span>
        <h3 className="text-lg font-bold text-pink-800">
          {value.title}
        </h3>
      </div>

      <p className="text-gray-700 leading-relaxed mb-4">
        {value.message}
      </p>

      <motion.div
        className="bg-white/70 rounded-xl p-4 border border-pink-200"
        whileHover={{ scale: 1.02 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">✅</span>
          <span className="font-semibold text-pink-700">Your Challenge</span>
        </div>
        <p className="text-sm text-gray-600">{value.action}</p>
      </motion.div>
    </motion.div>
  );
}
