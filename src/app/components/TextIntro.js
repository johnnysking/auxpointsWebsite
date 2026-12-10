"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant } from "next/font/google";

const cormorantItalic = Cormorant({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: "italic",
  display: "swap",
});

export default function TextIntro({
  lines,
  onFinish,
  visibleDuration = 2000,
  fadeDuration = 1000,
  pauseBetweenLines = 500,
}) {
  const [currentLine, setCurrentLine] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (currentLine >= lines.length) return;
    const showTimer = setTimeout(() => setIsVisible(false), visibleDuration);
    return () => clearTimeout(showTimer);
  }, [currentLine, visibleDuration, lines.length]);

  useEffect(() => {
    if (!isVisible) {
      const nextTimer = setTimeout(() => {
        if (currentLine < lines.length - 1) {
          setCurrentLine((prev) => prev + 1);
          setIsVisible(true);
        } else {
          onFinish();
        }
      }, fadeDuration + pauseBetweenLines);

      return () => clearTimeout(nextTimer);
    }
  }, [isVisible, currentLine, lines.length, fadeDuration, pauseBetweenLines, onFinish]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black text-white z-50 overflow-hidden p-8">
      {/* Bouton "Passer l'intro" en haut à gauche */}
      <button
        onClick={onFinish}
        className="absolute top-4 left-4 text-white bg-gray-900 bg-opacity-50 px-3 py-1 rounded hover:bg-opacity-80 transition"
      >
        Passer l'intro
      </button>

      <AnimatePresence>
        {isVisible && currentLine < lines.length && (
          <motion.p
            key={currentLine}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: fadeDuration / 1000, ease: "easeInOut" }}
            className={`${cormorantItalic.className} absolute text-3xl sm:text-5xl md:text-6xl text-center`}
          >
            {lines[currentLine]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
