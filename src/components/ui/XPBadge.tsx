'use client';

import { motion } from 'framer-motion';

interface XPBadgeProps {
  xp: number;
  showAnimation?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function XPBadge({ xp, showAnimation = false, size = 'md' }: XPBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <motion.div
      className={`inline-flex items-center gap-1 bg-gradient-to-r from-amber-400 to-orange-400 text-white font-semibold rounded-full shadow-md ${sizeClasses[size]}`}
      initial={showAnimation ? { scale: 0.8, opacity: 0 } : false}
      animate={showAnimation ? { scale: 1, opacity: 1 } : false}
      whileHover={{ scale: 1.05 }}
    >
      <span>⭐</span>
      <span>{xp} XP</span>
    </motion.div>
  );
}
