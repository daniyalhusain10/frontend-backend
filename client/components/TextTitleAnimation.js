"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const TextReveal = ({
  title,
  description,
  classNamet = "",
  classNamed = "",
}) => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* -------- TITLE -------- */
      if (titleRef.current) {
        const el = titleRef.current;
        const words = el.innerText.split(" ");

        el.innerHTML = words
          .map(
            (word) =>
              `<span class="word inline-block mr-2 overflow-hidden">
                ${word
                  .split("")
                  .map(
                    (char) =>
                      `<span class="char inline-block translate-y-full opacity-0">${char}</span>`
                  )
                  .join("")}
              </span>`
          )
          .join(" ");

        const chars = el.querySelectorAll(".char");

        gsap.to(chars, {
          y: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 0.8,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%", // Start point thoda niche rakha hai better visibility ke liye
            // "play none none none" ka matlab hai sirf pehli baar chale, reverse na ho
            toggleActions: "play none none none", 
            scrub: false, // Scrub ko false kiya taake scroll ke saath reverse na ho
            once: true,   // Ye animation ko finalize kar deta hai pehli baar ke baad
          },
        });
      }

      /* -------- DESCRIPTION -------- */
      if (descRef.current) {
        gsap.fromTo(
          descRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: descRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
              once: true, // Trigger hone ke baad event listener remove ho jayega
            },
          }
        );
      }

    }, containerRef);

    return () => ctx.revert();
  }, [title, description]);

  return (
    <div
      ref={containerRef}
      className="py-2 w-full   "
    >
      {title && (
        <p
          ref={titleRef}
          className={`tracking-tighter  text-center font-semibold text-[50px]  leading-none ${classNamet}`}
        >
          {title}
        </p>
      )}

      {description && (
        <p
          ref={descRef}
          className={`text-gray-500 ${classNamed} text-center mt-4 tracking-tighter text-lg leading-relaxed`}
        >
          {description}
        </p>
      )}
    </div>
  );
};