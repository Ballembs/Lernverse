'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { GRADES } from '@/lib/constants';

export default function WelcomePage() {
  const router = useRouter();
  const setStudent = useAppStore((state) => state.setStudent);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');

  const handleEnter = () => {
    if (name.trim() && grade) {
      setStudent(name.trim(), grade);
      router.push('/hallway');
    }
  };

  const isReady = name.trim().length > 0 && grade !== '';

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-sky-50 to-purple-50 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* School Gate Card */}
        <motion.div
          className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {/* School Icon */}
          <motion.div
            className="text-center mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
          >
            <span className="text-7xl block mb-4">🏫</span>
            <h1 className="text-3xl font-bold text-gray-800 mb-1">
              LearnVerse School
            </h1>
            <p className="text-gray-500">Your adventure in learning begins here!</p>
          </motion.div>

          {/* Name Input */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What&apos;s your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg"
              maxLength={20}
            />
          </motion.div>

          {/* Grade Selector */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select your class
            </label>
            <div className="grid grid-cols-4 gap-2">
              {GRADES.map((g, index) => (
                <motion.button
                  key={g.id}
                  onClick={() => setGrade(g.id)}
                  className={`py-3 px-2 rounded-xl text-center transition-all ${
                    grade === g.id
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="font-bold text-lg">{g.id}</div>
                  <div className="text-xs opacity-70">{g.age}</div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Enter Button */}
          <motion.button
            onClick={handleEnter}
            disabled={!isReady}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
              isReady
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={isReady ? { scale: 1.02 } : {}}
            whileTap={isReady ? { scale: 0.98 } : {}}
          >
            <span>Walk In</span>
            <span>→</span>
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.p
          className="text-center text-sm text-gray-500 mt-6 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Follows CBSE / NCERT syllabus · Free for every student 🇮🇳
        </motion.p>
      </motion.div>
    </div>
  );
}
