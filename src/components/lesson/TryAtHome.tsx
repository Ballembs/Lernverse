'use client';

import { motion } from 'framer-motion';
import type { HomeExperiment } from '@/types';

interface TryAtHomeProps {
  experiment: HomeExperiment;
}

export default function TryAtHome({ experiment }: TryAtHomeProps) {
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Title */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="text-5xl mb-4 block">🔬</span>
        <h2 className="text-2xl font-bold text-gray-800">{experiment.title}</h2>
        <p className="text-gray-500 mt-1">Try this experiment at home!</p>
      </motion.div>

      {/* Materials */}
      {experiment.materials && experiment.materials.length > 0 && (
        <motion.div
          className="bg-amber-50 rounded-2xl p-5 border border-amber-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
            <span>📦</span>
            Materials Needed
          </h3>
          <ul className="space-y-2">
            {experiment.materials.map((material, index) => (
              <motion.li
                key={index}
                className="flex items-center gap-2 text-gray-700"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
                {material}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Steps */}
      <motion.div
        className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>📝</span>
          Steps
        </h3>
        <ol className="space-y-4">
          {experiment.steps.map((step, index) => (
            <motion.li
              key={index}
              className="flex gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <span className="flex-shrink-0 w-7 h-7 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <p className="text-gray-700 leading-relaxed pt-0.5">{step}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>

      {/* Think About This */}
      <motion.div
        className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-5 border border-purple-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
          <span>💭</span>
          Think About This
        </h3>
        <p className="text-gray-700 leading-relaxed italic">
          {experiment.thinkAboutThis}
        </p>
      </motion.div>
    </motion.div>
  );
}
