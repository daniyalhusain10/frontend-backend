"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const AnimationContext = createContext();

export const AnimationProvider = ({ children }) => {
  const [isInitialLoad, setIsInitialLoad] = useState(true); // Pehli baar true
  const [isNavigating, setIsNavigating] = useState(false); // Navigation ke liye
  const pathname = usePathname();

  // Jab page change ho jaye
  useEffect(() => {
    setIsNavigating(false); // Progress bar hatao
    
    // Website khulne ke 1.5s baad initial shutter hatao
    const timer = setTimeout(() => setIsInitialLoad(false), 1500);
    return () => clearTimeout(timer);
  }, [pathname]);

  const startTransition = () => {
    setIsNavigating(true); // Navigation bar dikhao
  };

  return (
    <AnimationContext.Provider value={{ isInitialLoad, isNavigating, startTransition }}>
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimate = () => {
  const context = useContext(AnimationContext);
  if (!context) return {}; // Safeguard
  return context;
};