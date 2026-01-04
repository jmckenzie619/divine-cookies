"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--cream)] border-t border-[var(--soft-gold)]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="font-[var(--font-rubik)] font-bold text-xl text-[var(--deep-chocolate)]">
              Divine Cookies
            </Link>
            <p className="text-[var(--maple-brown)] mt-4 max-w-sm text-sm leading-relaxed">
              Wellness cookies made with zero refined sugars and ancestral ingredients. A Bible verse in every box.
            </p>
          </div>

          <div>
            <p className="font-medium text-[var(--deep-chocolate)] text-sm mb-4">Shop</p>
            <ul className="space-y-2 text-sm">
              {["Classic Wellness", "Protein Power", "Energy Boost", "Gift Cards"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[var(--maple-brown)] hover:text-[var(--deep-chocolate)] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-medium text-[var(--deep-chocolate)] text-sm mb-4">Company</p>
            <ul className="space-y-2 text-sm">
              {["Our Story", "Ingredients", "FAQ", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[var(--maple-brown)] hover:text-[var(--deep-chocolate)] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--soft-gold)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--maple-brown)] text-xs">
            {currentYear} Divine Cookies. Made in California.
          </p>
          <p className="text-[var(--maple-brown)] text-xs italic">
            &ldquo;Do you not know that your bodies are temples of the Holy Spirit?&rdquo; — 1 Cor 6:19
          </p>
        </div>
      </div>
    </footer>
  );
}
