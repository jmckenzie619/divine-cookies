"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#products", label: "Shop" },
    { href: "#about", label: "Our Story" },
    { href: "#testimonials", label: "Reviews" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--warm-white)]/90 backdrop-blur-md border-b border-[var(--soft-gold)]/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-[var(--font-rubik)] font-bold text-xl md:text-2xl text-[var(--deep-chocolate)]">
              Divine Cookies
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[var(--maple-brown)] hover:text-[var(--deep-chocolate)] transition-colors font-medium text-sm tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#products"
              className="bg-[var(--deep-chocolate)] hover:bg-[var(--maple-brown)] text-white px-5 py-2 rounded-full font-medium text-sm transition-colors"
            >
              Order Now
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[var(--deep-chocolate)]"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-[var(--maple-brown)] font-medium py-2"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="#products"
                  onClick={() => setIsMenuOpen(false)}
                  className="block bg-[var(--deep-chocolate)] text-white px-6 py-3 rounded-full font-medium text-center"
                >
                  Order Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
