'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { StoryPart } from '@/types';

interface StoryStepProps {
  step: StoryPart;
  stepIndex: number;
}

export default function StoryStep({ step, stepIndex }: StoryStepProps) {
  const typeLabels = {
    hook: '🎣 Hook',
    reveal: '✨ Reveal',
    explain: '📚 Explain',
    connection: '🔗 Connect',
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stepIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        {/* Visual area */}
        <motion.div
          className={`relative rounded-3xl p-8 bg-gradient-to-br ${step.bgGradient || 'from-indigo-100 to-purple-100'} min-h-[200px] flex items-center justify-center`}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <motion.span
            className="text-7xl"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          >
            {step.visual}
          </motion.span>

          {/* Type badge */}
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-600">
            {typeLabels[step.type]}
          </div>
        </motion.div>

        {/* Story text */}
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-lg leading-relaxed text-gray-800 whitespace-pre-line">
            {step.text}
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
