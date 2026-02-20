'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import XPBadge from '@/components/ui/XPBadge';

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  xpEarned: number;
  lessonTitle: string;
}

export default function QuizResults({
  score,
  totalQuestions,
  xpEarned,
  lessonTitle,
}: QuizResultsProps) {
  const router = useRouter();
  const percentage = (score / totalQuestions) * 100;

  const getReaction = () => {
    if (percentage === 100) return { emoji: '🏆', message: 'Perfect Score!' };
    if (percentage >= 80) return { emoji: '🌟', message: 'Excellent Work!' };
    if (percentage >= 60) return { emoji: '👍', message: 'Good Job!' };
    if (percentage >= 40) return { emoji: '💪', message: 'Keep Practicing!' };
    return { emoji: '📚', message: "Let's Review Again!" };
  };

  const reaction = getReaction();

  return (
    <motion.div
      className="text-center space-y-6"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      {/* Celebration emoji */}
      <motion.div
        className="text-8xl"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
      >
        {reaction.emoji}
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {reaction.message}
        </h2>
        <p className="text-gray-600">
          You completed the quiz for &ldquo;{lessonTitle}&rdquo;
        </p>
      </motion.div>

      {/* Score card */}
      <motion.div
        className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 max-w-xs mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-5xl font-bold text-indigo-600 mb-2">
          {score}/{totalQuestions}
        </div>
        <p className="text-gray-600 mb-4">Questions Correct</p>

        {/* XP earned */}
        <div className="flex justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.7 }}
          >
            <XPBadge xp={xpEarned} size="lg" showAnimation />
          </motion.div>
        </div>
      </motion.div>

      {/* Confetti effect for perfect score */}
      {percentage === 100 && (
        <motion.div
          className="fixed inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              initial={{
                x: '50vw',
                y: '50vh',
                scale: 0,
              }}
              animate={{
                x: `${Math.random() * 100}vw`,
                y: `${Math.random() * 100}vh`,
                scale: [0, 1, 0],
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                ease: 'easeOut',
              }}
            >
              {['🎉', '⭐', '✨', '🎊', '💫'][i % 5]}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Actions */}
      <motion.div
        className="space-y-3 pt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          onClick={() => router.push('/hallway')}
          className="w-full max-w-xs mx-auto block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Back to School 🏫
        </motion.button>

        {percentage < 100 && (
          <motion.button
            onClick={() => window.location.reload()}
            className="w-full max-w-xs mx-auto block bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-xl transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Try Again 🔄
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}
