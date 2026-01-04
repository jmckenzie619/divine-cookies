"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BlurFade } from "./magicui/blur-fade";

const slides = [
  {
    id: 1,
    headline: "Body is a Temple",
    subline: "Wellness cookies made the way they should be",
    verse: "Do you not know that your bodies are temples of the Holy Spirit?",
    reference: "1 Corinthians 6:19",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80",
  },
  {
    id: 2,
    headline: "Zero Refined Sugar",
    subline: "Organic maple syrup. Grass-fed butter. Real ingredients.",
    verse: "Whether you eat or drink, do it all for the glory of God.",
    reference: "1 Corinthians 10:31",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
  },
  {
    id: 3,
    headline: "Every Box. His Message.",
    subline: "A Bible verse in every order. Ministry in every bite.",
    verse: "Taste and see that the Lord is good.",
    reference: "Psalm 34:8",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=800&q=80",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-20 pb-16 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-12 lg:py-20">

          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <h1 className="font-[var(--font-rubik)] text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--deep-chocolate)] mb-6 leading-[1.1]">
                  {slides[current].headline}
                </h1>

                <p className="text-lg md:text-xl text-[var(--maple-brown)] mb-10 max-w-lg mx-auto lg:mx-0">
                  {slides[current].subline}
                </p>

                <div className="border-l-2 border-[var(--golden-honey)] pl-6 mb-10 max-w-md mx-auto lg:mx-0">
                  <p className="text-[var(--deep-chocolate)] italic text-base md:text-lg">
                    &ldquo;{slides[current].verse}&rdquo;
                  </p>
                  <p className="text-[var(--golden-honey)] font-medium text-sm mt-2">
                    {slides[current].reference}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="#products"
                    className="bg-[var(--deep-chocolate)] hover:bg-[var(--maple-brown)] text-white px-8 py-3.5 rounded-full font-medium transition-colors"
                  >
                    Shop Now
                  </a>
                  <a
                    href="#about"
                    className="border border-[var(--deep-chocolate)] text-[var(--deep-chocolate)] hover:bg-[var(--deep-chocolate)] hover:text-white px-8 py-3.5 rounded-full font-medium transition-colors"
                  >
                    Our Story
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <BlurFade delay={0.2}>
              <div className="relative aspect-[4/3] max-w-lg mx-auto lg:max-w-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-full rounded-3xl overflow-hidden"
                  >
                    <Image
                      src={slides[current].image}
                      alt="Divine Cookies"
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-[var(--deep-chocolate)] w-8"
                : "bg-[var(--soft-gold)] w-1.5 hover:bg-[var(--maple-brown)]"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
