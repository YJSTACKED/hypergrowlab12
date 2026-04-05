'use client';

import { useEffect, useState } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div
        className={`
          mx-auto flex max-w-5xl items-center justify-between
          rounded-2xl px-6 py-3.5
          transition-all duration-700 ease-out
          ${
            scrolled
              ? 'bg-[#0a0f0d]/85 border border-[#1f2d26]/80 shadow-[0_4px_40px_rgba(10,15,13,0.9),0_0_1px_rgba(110,231,160,0.05)] backdrop-blur-2xl'
              : 'bg-transparent border border-transparent'
          }
        `}
      >
        {/* Logo wordmark */}
        <span className="text-[#e8f0eb] text-sm tracking-[0.12em] font-light select-none">
          HYPERGROW
        </span>

        {/* Right side: nav links + CTA */}
        <div className="flex items-center gap-6">
          <a
            href="mailto:Yasas@hypergrowai.cc"
            className="hidden text-[13px] tracking-wide text-[#6b7c72] transition-colors duration-300 hover:text-[#6ee7a0] sm:block"
          >
            Contact
          </a>
          <a
            href="https://x.com/YJstacked"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-[13px] tracking-wide text-[#6b7c72] transition-colors duration-300 hover:text-[#6ee7a0] sm:block"
          >
            Twitter
          </a>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSca0girJXnzC7gTC74-stg_z8pNXljWD6Dt_Li-6BYTOox1Gw/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className={`
              rounded-full px-5 py-2 text-[13px] tracking-wide
              transition-all duration-500 ease-out
              ${
                scrolled
                  ? 'bg-[#111916]/90 border border-[#2a3d32]/80 text-[#c8d4cc] hover:border-[#6ee7a0]/25 hover:shadow-[0_0_24px_rgba(110,231,160,0.08)]'
                  : 'bg-[#111916]/40 border border-[#1f2d26]/50 text-[#6b7c72] hover:text-[#c8d4cc] hover:border-[#2a3d32]/70'
              }
            `}
          >
            Start a project
          </a>
        </div>
      </div>
    </nav>
  );
}
