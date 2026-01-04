"use client";

import { useState } from "react";
import { BlurFade } from "./magicui/blur-fade";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-24 md:py-32 bg-[var(--deep-chocolate)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <BlurFade>
          <p className="text-[var(--golden-honey)] font-medium tracking-wide uppercase text-sm mb-3">
            Newsletter
          </p>
        </BlurFade>

        <BlurFade delay={0.1}>
          <h2 className="font-[var(--font-rubik)] text-3xl md:text-4xl font-bold text-white mb-4">
            Scripture & Sustenance
          </h2>
        </BlurFade>

        <BlurFade delay={0.2}>
          <p className="text-[var(--soft-gold)] mb-10 max-w-lg mx-auto">
            Weekly devotionals, wellness tips, and early access to new recipes. Start your week with something good.
          </p>
        </BlurFade>

        <BlurFade delay={0.3}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-[var(--soft-gold)]/30 text-white placeholder:text-[var(--soft-gold)]/60 focus:outline-none focus:border-[var(--golden-honey)] transition-colors text-sm"
              />
              <button
                type="submit"
                className="bg-[var(--golden-honey)] hover:bg-[var(--soft-gold)] text-[var(--deep-chocolate)] px-6 py-3 rounded-full font-medium text-sm transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          ) : (
            <div className="bg-white/10 border border-[var(--soft-gold)]/30 rounded-2xl p-6 max-w-md mx-auto">
              <p className="text-white font-medium mb-1">Welcome to the family.</p>
              <p className="text-[var(--soft-gold)] text-sm">
                Check your inbox for a welcome note.
              </p>
            </div>
          )}
        </BlurFade>

        <BlurFade delay={0.4}>
          <p className="text-[var(--soft-gold)]/50 text-xs mt-6">
            No spam. Unsubscribe anytime.
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
