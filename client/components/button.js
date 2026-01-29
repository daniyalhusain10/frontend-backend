"use client";
import React, { useState } from 'react'
import { GoArrowRight } from "react-icons/go";
import { easeIn, motion } from 'framer-motion'
import Link from 'next/link'; 

export const Button = ({ text, href = "/" , className,className1,className2 }) => { 
    const [isHover, setisHover] = useState(false);

    return (
        <Link href={href}>
            <div
                onMouseEnter={(e) => setisHover(true)}
                onMouseLeave={(e) => setisHover(false)}
                className='w-[190px] flex-start inline-block'>

                <motion.div
                    className='overflow-hidden cursor-pointer flex justify-center border border-gray-400 py-[15px] px-[35px] rounded-[50px] relative items-center'>
                    
                    <motion.div
                        animate={{
                            scale: isHover ? 50 : 1,
                        }}
                        transition={{
                            ease: easeIn, // Fix: transition: easeIn ki jagah ease: easeIn
                            duration: 0.3,
                        }}
                        className={`bg-[#FF7C20] ${className} w-3  rounded-full absolute left-[15px] h-3 mr-[10px]`}></motion.div>

                    <motion.div className="relative z-10"> {/* Text ko upar rakhne ke liye z-10 */}
                        <motion.p
                            animate={{
                                x: isHover ? -9 : 0,
                                color: isHover ? "#FFFFfF" : `#131314`
                            }}
                            className='pr-[15px] whitespace-nowrap '>{text}</motion.p>
                    </motion.div>

                    <motion.div
                        animate={{
                            x: isHover ? -10 : 0,
                            color: isHover ? "#FFFFfF" : `#131314`, // Fix: default black rakha taake hover pe white dikhe
                        }}
                        className='absolute right-[20px] z-10'> {/* Icon ko upar rakhne ke liye z-10 */}
                        <GoArrowRight className='text-[23px]' />
                    </motion.div>

                </motion.div>
            </div>
        </Link>
    )
}