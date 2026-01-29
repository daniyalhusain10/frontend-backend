"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/button'; 

gsap.registerPlugin(ScrollTrigger);

export const ScrollRevealSection = ({ 
  title, 
  mainParagraph, 
  description,
  description1,
  images = [],
  buttonText, 
  buttonHref  
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Sabhi text elements ko ek saath animate karne ke liye
      const elementsToAnimate = containerRef.current.querySelectorAll(".reveal-gsap, .title-gsap");

      elementsToAnimate.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 20, // Neeche se upar aayega
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%", // Jab element screen ke 85% par aaye
            toggleActions: "play none none reverse",
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className='h-full w-full flex-col lg:flex-row flex lg:items-center lg:justify-center py-20 gap-4'>
      
      {/* Text Content Section */}
      <div className='px-10 lg:max-w-[45%] w-full text-left flex flex-col gap-10 break-words'>
        <p className=' title-gsap md:text-[40px] font-bold tracking-tighter leading-tight'>
          {title}
        </p>

        <div className='flex flex-col gap-5 w-full'>
          {/* Text Color updated to text-gray-600 */}
          <p className='reveal-gsap text-gray-600 text-[20px]  md:text-[22px] leading-[1.3] tracking-tighter font-medium whitespace-normal'>
            {mainParagraph}
          </p>

          <p className='reveal-gsap text-gray-600 sm:text-base md:text-lg tracking-tighter font-normal whitespace-normal'>
            {description}
          </p>

          {description1 && (
            <p className='reveal-gsap text-gray-600 mt-3 sm:text-base md:text-lg tracking-tighter font-normal whitespace-normal'>
              {description1}
            </p>
          )}
        </div>

        {buttonText && buttonHref && (
          <div className=''>
             <Button href={buttonHref} text={buttonText} />
          </div>
        )}
      </div>

      {/* Images Section */}
      <div className='flex px-5 flex-col sm:flex-row gap-3'>
        {images.map((src, index) => (
          <img 
            key={index}
            className='reveal-gsap w-full sm:w-[270px] h-[270px] object-cover rounded-xl' 
            src={src} 
            alt={`reveal-img-${index}`}
          />
        ))}
      </div>
    </div>
  );
};