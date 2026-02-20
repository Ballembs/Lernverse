'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

interface BackButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

export default function BackButton({ href, label = 'Back', className = '' }: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      className={`inline-flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium transition-colors ${className}`}
      whileHover={{ x: -3 }}
      whileTap={{ scale: 0.95 }}
    >
      <ChevronLeft className="w-5 h-5" />
      <span>{label}</span>
    </motion.button>
  );
}
