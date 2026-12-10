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
    <div
      aria-live="polite"
      className="intro-cinema fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-black p-8 text-white"
    >
      <div className="intro-cinema__frame" aria-hidden="true" />
      <AnimatePresence>
        {isVisible && currentLine < lines.length && (
          <motion.p
            key={currentLine}
            initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
            animate={{ opacity: [0, 0.96, 0.88], scale: [1.04, 1, 1.01], filter: ["blur(6px)", "blur(0px)", "blur(0px)"] }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
            transition={{ duration: fadeDuration / 1000, ease: "easeInOut" }}
            className={`${cormorantItalic.className} intro-cinema__title absolute max-w-5xl text-center text-4xl leading-tight sm:text-6xl md:text-7xl`}
          >
            {lines[currentLine]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
