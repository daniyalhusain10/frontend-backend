"use client";
import { useAnimate } from "@/context/AnimationContext";
import { motion, AnimatePresence } from "framer-motion";

export const StartLoadingAnimation = () => {
  const { isInitialLoad, isNavigating } = useAnimate();

  return (
    <>
      <AnimatePresence>
        {/* INITIAL SHUTTER: Ab ye slide up hoga */}
        {isInitialLoad && (
          <motion.div
            key="initial-shutter"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }} // 🔥 Ye line shutter ko upar bhejegi
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} // Smooth easing
            className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center"
          >
            {/* Logo */}
            <img src="/assets/download.png" className="w-24 mb-6" alt="logo" />
            
            {/* Loading Bar */}
            <div className="w-48 h-[2px] bg-white/10 overflow-hidden relative">
              <div className="absolute inset-0 bg-[#EBCEA1] animate-loading-bar"></div>
            </div>
            
            
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVIGATION BAR: Sirf top bar dikhayega */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            key="nav-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-0 left-0 w-full h-[5px] z-[100]"
          >
            <div className="h-full bg-[#EBCEA1] animate-loading-bar shadow-[0_0_10px_#EBCEA1]"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};