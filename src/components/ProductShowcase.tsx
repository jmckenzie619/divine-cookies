"use client";

import Image from "next/image";
import { BlurFade } from "./magicui/blur-fade";

const products = [
  {
    id: 1,
    name: "Classic Wellness",
    description: "Our original. Organic maple syrup, grass-fed butter, pure vanilla. The way cookies should taste.",
    price: "$24",
    unit: "6 cookies",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
    tags: ["Zero Refined Sugar", "Ancestral Recipe"],
  },
  {
    id: 2,
    name: "Protein Power",
    description: "Almond butter, collagen, and a hint of sea salt. Built for those who move.",
    price: "$28",
    unit: "6 cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80",
    tags: ["15g Protein", "Post-Workout"],
  },
  {
    id: 3,
    name: "Energy Boost",
    description: "Dark chocolate, espresso, MCT oil. Sustained energy without the crash.",
    price: "$26",
    unit: "6 cookies",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=600&q=80",
    tags: ["Clean Energy", "Focus"],
  },
];

export default function ProductShowcase() {
  return (
    <section id="products" className="py-24 md:py-32 bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BlurFade>
          <div className="text-center mb-16">
            <p className="text-[var(--golden-honey)] font-medium tracking-wide uppercase text-sm mb-3">
              Shop
            </p>
            <h2 className="font-[var(--font-rubik)] text-3xl md:text-4xl font-bold text-[var(--deep-chocolate)] mb-4">
              Baked with intention
            </h2>
            <p className="text-[var(--maple-brown)] max-w-xl mx-auto">
              Every ingredient chosen with care. Every recipe crafted with purpose.
            </p>
          </div>
        </BlurFade>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <BlurFade key={product.id} delay={0.1 * index}>
              <div className="group bg-[var(--cream)] rounded-2xl overflow-hidden hover:bg-[var(--soft-gold)]/30 transition-colors duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-[var(--maple-brown)] bg-white/80 px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-[var(--font-rubik)] text-xl font-bold text-[var(--deep-chocolate)] mb-2">
                    {product.name}
                  </h3>

                  <p className="text-[var(--maple-brown)] text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-[var(--deep-chocolate)]">
                        {product.price}
                      </span>
                      <span className="text-[var(--maple-brown)] text-sm ml-1">
                        / {product.unit}
                      </span>
                    </div>

                    <button className="bg-[var(--deep-chocolate)] hover:bg-[var(--maple-brown)] text-white px-5 py-2 rounded-full text-sm font-medium transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={0.4}>
          <div className="text-center mt-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[var(--deep-chocolate)] font-medium hover:text-[var(--maple-brown)] transition-colors"
            >
              View all products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
