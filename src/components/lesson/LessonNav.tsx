'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface LessonNavProps {
  onBack?: () => void;
  onNext?: () => void;
  backLabel?: string;
  nextLabel?: string;
  backDisabled?: boolean;
  nextDisabled?: boolean;
  showBack?: boolean;
  showNext?: boolean;
  nextVariant?: 'primary' | 'success';
}

export default function LessonNav({
  onBack,
  onNext,
  backLabel = 'Back',
  nextLabel = 'Continue',
  backDisabled = false,
  nextDisabled = false,
  showBack = true,
  showNext = true,
  nextVariant = 'primary',
}: LessonNavProps) {
  const nextStyles = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  };

  return (
    <div className="flex items-center justify-between gap-4 pt-4">
      {showBack ? (
        <motion.button
          onClick={onBack}
          disabled={backDisabled}
          className={`flex items-center gap-1 px-5 py-3 rounded-xl font-medium transition-all ${
            backDisabled
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          whileHover={backDisabled ? {} : { x: -3 }}
          whileTap={backDisabled ? {} : { scale: 0.95 }}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{backLabel}</span>
        </motion.button>
      ) : (
        <div />
      )}

      {showNext && (
        <motion.button
          onClick={onNext}
          disabled={nextDisabled}
          className={`flex items-center gap-1 px-6 py-3 rounded-xl font-semibold transition-all shadow-md ${
            nextDisabled
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
              : nextStyles[nextVariant]
          }`}
          whileHover={nextDisabled ? {} : { scale: 1.02 }}
          whileTap={nextDisabled ? {} : { scale: 0.95 }}
        >
          <span>{nextLabel}</span>
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      )}
    </div>
  );
}
