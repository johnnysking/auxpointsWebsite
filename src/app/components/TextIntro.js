"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TextIntro({
  lines,
  onFinish,
  visibleDuration = 2000,
  fadeDuration = 1000,
  pauseBetweenLines = 500,
}) {
  const [currentLine, setCurrentLine] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isOutro, setIsOutro] = useState(false);

  useEffect(() => {
    if (currentLine >= lines.length || isOutro) return;
    const showTimer = setTimeout(() => setIsVisible(false), visibleDuration);
    return () => clearTimeout(showTimer);
  }, [currentLine, visibleDuration, lines.length, isOutro]);

  useEffect(() => {
    if (!isVisible && !isOutro) {
      const nextTimer = setTimeout(() => {
        if (currentLine < lines.length - 1) {
          setCurrentLine((prev) => prev + 1);
          setIsVisible(true);
        } else {
          setIsOutro(true);
        }
      }, fadeDuration + pauseBetweenLines);

      return () => clearTimeout(nextTimer);
    }
  }, [isVisible, currentLine, lines.length, fadeDuration, pauseBetweenLines, isOutro]);

  const finishIntro = () => {
    setIsOutro(true);
  };

  return (
    <motion.div
      aria-live="polite"
      animate={{ opacity: isOutro ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (isOutro) onFinish();
      }}
      className="intro-cinema fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-black p-4 text-white sm:p-8"
    >
      <div className="intro-cinema__frame" aria-hidden="true" />
      <button
        type="button"
        onClick={finishIntro}
        aria-label="Passer l’introduction"
        className="intro-cinema__skip"
      >
        <span aria-hidden="true">⏭︎</span>
      </button>
      <AnimatePresence>
        {isVisible && currentLine < lines.length && (
          <motion.p
            key={currentLine}
            initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
            animate={{ opacity: [0, 0.96, 0.88], scale: [1.04, 1, 1.01], filter: ["blur(6px)", "blur(0px)", "blur(0px)"] }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
            transition={{ duration: fadeDuration / 1000, ease: "easeInOut" }}
            className="intro-cinema__title absolute max-w-[19ch] text-center text-3xl leading-[1.08] sm:max-w-5xl sm:text-6xl md:text-7xl"
          >
            {lines[currentLine]}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

