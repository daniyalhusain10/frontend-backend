import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export const counterAnimation = (containerEl, counterEl, barEl) => {
  const counter = { value: 0 };
  const tl = gsap.timeline();

  counterEl.textContent = "100"; 
  const split = new SplitText(counterEl, { type: "chars" });
  gsap.set(split.chars, { textContent: "0" });

  tl.to(counter, {
    value: 100,
    duration: 2,
    ease: "power2.inOut",
    onUpdate: () => {
      const val = Math.floor(counter.value).toString();
      counterEl.textContent = val;
    }
  }, 0)
  .to(counterEl, { scale: 4, duration: 1.5, ease: "power4.out" }, 0);

  tl.to(barEl, { scaleX: 1, duration: 2, ease: "power4.out" },  0);

  tl.add(() => {
    counterEl.textContent = "100";
    const exitSplit = new SplitText(counterEl, { type: "chars" });
    
    return gsap.to(exitSplit.chars, {
      x: -40,
      opacity: 0,
      clipPath: "inset(0% 0% 0% 100%)",
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.inOut",
      onComplete: () => {
        gsap.set(counterEl, { display: "none" });
      }
    });
  }, ">");

  tl.to(containerEl, { yPercent: -100, duration: 1.2, ease: "power4.inOut" }, "+=0.7");
  tl.to(barEl, { backgroundColor: "red", delay:0.4, duration: 0.5 }, "<");

  return tl; 
};

