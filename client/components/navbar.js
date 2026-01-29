"use client";
import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { IoMdArrowForward } from "react-icons/io";
import Link from "next/link";

export default function Navbar() {
  const [showButton, setShowButton] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { name: "home", path: "/" },
    { name: "Our Projects", path: "/properties" },
    { name: "portfolio", path: "/portfolio" },
    { name: "services", path: "/services" },
    { name: "about", path: "/about" },
  ];

  const handleNavClick = (path) => {
    if (pathname === path) return;

    router.push(path, { scroll: true });
  };

  return (
    <div className="hidden fixed top-0 left-0 right-0 z-[100] lg:flex capitalize bg-transparent px-10 pt-5 text-sm items-center justify-between">

      {/* Logo */}
      <div className="w-[15%]">
        <img className="w-20" src="/assets/download.png" alt="logo" />
      </div>

      {/* Navigation */}
      <nav className="flex gap-2 items-center bg-black p-2 px-3 rounded-[60px] relative">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;

          return (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`relative px-6 py-2 capitalize rounded-[60px] z-10 text-sm font-medium ${
                isActive ? "text-white" : "text-gray-400"
              }`}
            >
              {/* Grey overlay behind active link */}
              {isActive && (
                <div className="absolute inset-0 bg-gray-700 rounded-[60px] z-[-1]" />
              )}
              {link.name}
            </button>
          );
        })}
      </nav>

      {/* Right Button */}
      <div className="w-[15%] flex justify-end">
        <Link href={"/login"}>
        <button className="cursor-pointer capitalize flex items-center tracking-tighter bg-[#FF6900] pl-6 py-3 rounded-[60px] text-white">
          Log In
          <span className="text-lg px-3  -rotate-45">
            <IoMdArrowForward />
          </span>
        </button></Link>
      </div>
    </div>
  );
}
