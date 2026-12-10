"use client";
import { createContext, useState, useContext } from "react";

const AnimationContext = createContext();

export function AnimationProvider({ children }) {
  const [hasPlayed, setHasPlayed] = useState(false);
  return (
    <AnimationContext.Provider value={{ hasPlayed, setHasPlayed }}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation() {
  return useContext(AnimationContext);
}
