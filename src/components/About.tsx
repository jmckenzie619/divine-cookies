"use client";

import { BlurFade } from "./magicui/blur-fade";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <BlurFade className="w-full">
            <img
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80"
              alt="Baking with intention"
              className="w-full h-[500px] lg:h-[600px] object-cover rounded-2xl"
            />
          </BlurFade>

          <div>
            <BlurFade delay={0.1}>
              <p className="text-[var(--golden-honey)] font-medium tracking-wide uppercase text-sm mb-3">
                Our Story
              </p>
            </BlurFade>

            <BlurFade delay={0.2}>
              <h2 className="font-[var(--font-rubik)] text-3xl md:text-4xl font-bold text-[var(--deep-chocolate)] mb-6">
                We couldn&apos;t find the cookies we wanted. So we made them.
              </h2>
            </BlurFade>

            <BlurFade delay={0.3}>
              <div className="space-y-4 text-[var(--maple-brown)] leading-relaxed">
                <p>
                  Every &ldquo;healthy&rdquo; cookie we tried tasted like cardboard. Every delicious cookie was loaded with refined sugar. We wanted both - real taste and real ingredients.
                </p>
                <p>
                  We started with a simple belief: your body is a temple. What you put in it matters. So we sourced grass-fed butter from local farms. Found organic maple syrup from Vermont. Tested recipes until they were right.
                </p>
                <p>
                  Then we added something different. A Bible verse in every box. Because food is more than fuel - it&apos;s nourishment for body and soul.
                </p>
              </div>
            </BlurFade>

            <BlurFade delay={0.4}>
              <div className="mt-8 border-l-2 border-[var(--golden-honey)] pl-6">
                <p className="text-[var(--deep-chocolate)] italic text-lg">
                  &ldquo;So whether you eat or drink or whatever you do, do it all for the glory of God.&rdquo;
                </p>
                <p className="text-[var(--golden-honey)] font-medium text-sm mt-2">
                  1 Corinthians 10:31
                </p>
              </div>
            </BlurFade>

            <BlurFade delay={0.5}>
              <div className="mt-10 grid grid-cols-3 gap-6">
                <div>
                  <p className="font-[var(--font-rubik)] text-2xl font-bold text-[var(--deep-chocolate)]">0g</p>
                  <p className="text-sm text-[var(--maple-brown)]">Refined sugar</p>
                </div>
                <div>
                  <p className="font-[var(--font-rubik)] text-2xl font-bold text-[var(--deep-chocolate)]">100%</p>
                  <p className="text-sm text-[var(--maple-brown)]">Real ingredients</p>
                </div>
                <div>
                  <p className="font-[var(--font-rubik)] text-2xl font-bold text-[var(--deep-chocolate)]">Every</p>
                  <p className="text-sm text-[var(--maple-brown)]">Box blessed</p>
                </div>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
