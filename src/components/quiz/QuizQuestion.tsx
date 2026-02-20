'use client';

import { motion } from 'framer-motion';
import type { QuizQuestion as QuizQuestionType } from '@/types';

interface QuizQuestionProps {
  question: QuizQuestionType;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  showResult: boolean;
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  showResult,
}: QuizQuestionProps) {
  const getOptionStyle = (index: number) => {
    if (!showResult) {
      if (selectedAnswer === index) {
        return 'bg-indigo-100 border-indigo-500 text-indigo-800';
      }
      return 'bg-white border-gray-200 hover:border-indigo-300 hover:bg-indigo-50';
    }

    // Show result
    if (index === question.correctIndex) {
      return 'bg-emerald-100 border-emerald-500 text-emerald-800';
    }
    if (selectedAnswer === index && index !== question.correctIndex) {
      return 'bg-red-100 border-red-500 text-red-800';
    }
    return 'bg-gray-50 border-gray-200 text-gray-400';
  };

  const getOptionIcon = (index: number) => {
    if (!showResult) return null;
    if (index === question.correctIndex) return '✅';
    if (selectedAnswer === index && index !== question.correctIndex) return '❌';
    return null;
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Question counter */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">
          Question {questionNumber} of {totalQuestions}
        </span>
        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
          +10 XP
        </span>
      </div>

      {/* Question text */}
      <motion.div
        className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
      >
        <p className="text-lg font-medium text-gray-800 leading-relaxed">
          {question.question}
        </p>
      </motion.div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <motion.button
            key={index}
            onClick={() => !showResult && onSelectAnswer(index)}
            disabled={showResult}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all ${getOptionStyle(index)}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={!showResult ? { scale: 1.01 } : {}}
            whileTap={!showResult ? { scale: 0.99 } : {}}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center font-semibold text-sm">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </div>
              {getOptionIcon(index) && (
                <span className="text-xl">{getOptionIcon(index)}</span>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Explanation */}
      {showResult && (
        <motion.div
          className="bg-blue-50 rounded-xl p-4 border border-blue-200"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-start gap-2">
            <span className="text-xl">💡</span>
            <div>
              <p className="font-medium text-blue-800 mb-1">Explanation</p>
              <p className="text-sm text-blue-700">{question.explanation}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
