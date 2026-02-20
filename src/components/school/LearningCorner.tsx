'use client';

import { motion } from 'framer-motion';

interface LearningCornerProps {
  corners: string[];
  color: string;
  activeCorner?: number;
  onCornerClick?: (index: number) => void;
}

export default function LearningCorner({
  corners,
  color,
  activeCorner,
  onCornerClick,
}: LearningCornerProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
      {corners.map((corner, index) => (
        <motion.button
          key={index}
          onClick={() => onCornerClick?.(index)}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            activeCorner === index
              ? 'text-white shadow-md'
              : 'bg-white/80 text-gray-700 hover:bg-white'
          }`}
          style={{
            backgroundColor: activeCorner === index ? color : undefined,
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          {corner}
        </motion.button>
      ))}
    </div>
  );
}
