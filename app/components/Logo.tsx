'use client';

import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <motion.div
      className="flex items-center space-x-2"
      whileHover={{ scale: 1.05 }}
    >
      <div className="relative">
        <motion.svg
          width="45"
          height="45"
          viewBox="0 0 45 45"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1A73E8" />
              <stop offset="100%" stopColor="#00BFA5" />
            </linearGradient>
          </defs>

          {/* Outer ring */}
          <motion.circle
            cx="22.5"
            cy="22.5"
            r="20"
            stroke="url(#logoGradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Inner geometric shape - hexagon */}
          <motion.path
            d="M 22.5 7 L 34 14.5 L 34 29.5 L 22.5 37 L 11 29.5 L 11 14.5 Z"
            fill="url(#logoGradient)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "backOut" }}
          />

          {/* Center diamond */}
          <motion.path
            d="M 22.5 15 L 29 22.5 L 22.5 30 L 16 22.5 Z"
            fill="#FFFFFF"
            initial={{ scale: 0, rotate: 45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          />
        </motion.svg>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full blur-xl opacity-50"
          style={{ background: 'linear-gradient(135deg, #1A73E8, #00BFA5)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="flex flex-col">
        <motion.span
          className="text-2xl font-bold gradient-text"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          FutureBank
        </motion.span>
        <motion.span
          className="text-xs text-gray-500 dark:text-gray-400 -mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Banking Tomorrow
        </motion.span>
      </div>
    </motion.div>
  );
}
