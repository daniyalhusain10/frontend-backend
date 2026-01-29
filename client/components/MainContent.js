"use client";
import Navbar from "./navbar";
import { AnimationProvider } from "@/context/AnimationContext";
import { StartLoadingAnimation } from "./StartLoadingAnimation";

export default function MainContent({ children }) {
  return (
    <AnimationProvider>
      <StartLoadingAnimation />
      <Navbar />
      <main>
        {children}
      </main>
    </AnimationProvider>
  );
}