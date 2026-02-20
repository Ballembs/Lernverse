'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { SubjectRoom } from '@/types';

interface SubjectRoomCardProps {
  room: SubjectRoom;
  index: number;
}

export default function SubjectRoomCard({ room, index }: SubjectRoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/room/${room.id}`}>
        <motion.div
          className="relative overflow-hidden rounded-2xl p-5 cursor-pointer"
          style={{ backgroundColor: room.bgColor }}
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Decorative circles */}
          <div
            className="absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-20"
            style={{ backgroundColor: room.color }}
          />
          <div
            className="absolute -right-2 -bottom-6 w-16 h-16 rounded-full opacity-10"
            style={{ backgroundColor: room.color }}
          />

          {/* Content */}
          <div className="relative z-10">
            <span className="text-4xl mb-3 block">{room.emoji}</span>
            <h3
              className="font-bold text-lg mb-1"
              style={{ color: room.color }}
            >
              {room.name}
            </h3>
            <p className="text-sm text-gray-600 leading-snug">
              {room.description}
            </p>
          </div>

          {/* Arrow indicator */}
          <motion.div
            className="absolute bottom-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: room.color }}
            whileHover={{ x: 3 }}
          >
            <span className="text-white text-sm">→</span>
          </motion.div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
