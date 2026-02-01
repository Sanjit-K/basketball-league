"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";



export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { name: "Home", href: "/" },
    { name: "Hall of Fame", href: "/hall-of-fame" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 border-b border-white/10 bg-black/30 z-50">
      <div className="container mx-auto py-4 px-4 flex items-center justify-between">
        <Link href="/" className="relative w-56 h-16 sm:w-72 sm:h-20">
          <Image
            src="/logodih.png"
            alt="Dallas International Hoopers Logo"
            fill
            style={{ objectFit: "contain" }}
            
            priority
          />
        </Link>

        {/* Hamburger button - visible on small screens */}
        <button
          className="md:hidden text-white/80 focus:outline-none"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Simple hamburger icon */}
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              // X icon when open
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              // Hamburger lines when closed
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>

        {/* Navigation menu */}
        <nav
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute top-full left-0 right-0 bg-black/90 border-b border-white/10 md:static md:flex md:bg-transparent md:border-none md:space-x-10`}
        >
          <ul className="flex flex-col md:flex-row px-4 md:px-0 py-2 md:py-0 md:space-x-10 space-y-2 md:space-y-0">
            {tabs.map((tab) => {
                const isActive = pathname === tab.href;
                return (
                <li key={tab.name}>
                    <Link
                    href={tab.href}
                    className={`block text-xs uppercase tracking-[0.3em] text-white/70 transition-colors ${
                        isActive
                        ? "text-white"
                        : "hover:text-white"
                    }`}
                    onClick={() => setMenuOpen(false)}
                    >
                    {tab.name}
                    </Link>
                </li>
                );
            })}
            </ul>
        </nav>
      </div>
    </header>
  );
}
