"use client";

import { motion } from 'framer-motion';

export default function BackgroundEffect() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F5F0E8] transition-colors duration-700">
      {/* Texture grain overlay for a premium printed feel */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Blob 1: Orange */}
      <motion.div
        animate={{
          x: [0, 80, -40, 100, 0],
          y: [0, -100, 80, -40, 0],
          scale: [1, 1.15, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -left-20 -top-20 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[#E8520A]/15 to-[#C4400A]/5 blur-3xl"
      />

      {/* Blob 2: Gabon Green */}
      <motion.div
        animate={{
          x: [0, -120, 60, -80, 0],
          y: [0, 80, -100, 60, 0],
          scale: [1, 0.85, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute right-[-10%] top-[10%] h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[#1B6B3A]/12 to-[#2A8C50]/4 blur-[100px]"
      />

      {/* Blob 3: Warm Gold */}
      <motion.div
        animate={{
          x: [0, 90, -90, 40, 0],
          y: [0, 120, -50, -110, 0],
          scale: [1, 1.2, 0.8, 1.05, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5
        }}
        className="absolute left-[20%] bottom-[-10%] h-[450px] w-[450px] rounded-full bg-gradient-to-tr from-[#C8940A]/10 to-[#E8520A]/3 blur-3xl"
      />

      {/* Blob 4: Deep Black Soft Accent */}
      <motion.div
        animate={{
          x: [0, -50, 70, -30, 0],
          y: [0, -80, 50, 90, 0],
          scale: [1, 1.1, 0.9, 1.05, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8
        }}
        className="absolute right-[25%] bottom-[20%] h-[350px] w-[350px] rounded-full bg-[#0D0D0D]/3 blur-3xl"
      />
    </div>
  );
}
