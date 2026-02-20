'use client';

import { motion } from 'framer-motion';
import type { Lesson } from '@/types';

interface WhyWhereProps {
  lesson: Lesson;
}

export default function WhyWhere({ lesson }: WhyWhereProps) {
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Why Learn This */}
      <motion.div
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-lg font-bold text-blue-800 mb-3 flex items-center gap-2">
          <span>🤔</span>
          Why Do We Learn This?
        </h3>
        <p className="text-gray-700 leading-relaxed">
          {lesson.whyLearnThis}
        </p>
      </motion.div>

      {/* Where Is This Used */}
      <motion.div
        className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
          <span>🌍</span>
          Where Is This Used in Real Life?
        </h3>
        <div className="space-y-3">
          {lesson.whereUsedInLife.map((example, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-3 bg-white/60 rounded-xl p-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <span className="text-2xl">{example.icon}</span>
              <div>
                <h4 className="font-semibold text-gray-800">{example.example}</h4>
                <p className="text-sm text-gray-600">{example.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
