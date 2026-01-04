"use client";

import Image from "next/image";
import { BlurFade } from "./magicui/blur-fade";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    location: "Austin, TX",
    content: "Finally found cookies I can feel good about giving my kids. The Bible verse in each box has become part of our evening routine.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: 2,
    name: "Pastor James",
    location: "Atlanta, GA",
    content: "We order these for every church event now. The quality speaks to our values, and people always ask where they can get more.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: 3,
    name: "Michael T.",
    location: "Denver, CO",
    content: "The Protein Power cookies are my go-to after training. Clean ingredients, real taste. And I like knowing my purchase supports something meaningful.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BlurFade>
          <div className="text-center mb-16">
            <p className="text-[var(--golden-honey)] font-medium tracking-wide uppercase text-sm mb-3">
              Reviews
            </p>
            <h2 className="font-[var(--font-rubik)] text-3xl md:text-4xl font-bold text-[var(--deep-chocolate)] mb-4">
              What people are saying
            </h2>
          </div>
        </BlurFade>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <BlurFade key={testimonial.id} delay={0.1 * index}>
              <div className="bg-[var(--cream)] rounded-2xl p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[var(--golden-honey)]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-[var(--deep-chocolate)] leading-relaxed mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--deep-chocolate)] text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-[var(--maple-brown)] text-xs">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
