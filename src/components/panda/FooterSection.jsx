import React from 'react';
import { personalInfo } from '../../data/projectsData';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 bg-[#ECECEC] border-t-2 border-[#111111] py-6 graph-paper-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#444444]">
        
        {/* Left: Brand & Copyright */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1">
          <span className="font-extended font-black text-xs sm:text-sm text-[#111111] tracking-wide">
            AYUSH SHUKLA
          </span>
          <span className="text-[#999999]">/</span>
          <span>© 2026</span>
          <span className="hidden md:inline text-[#999999]">/</span>
          <span className="hidden md:inline text-[#666666]">UI/UX & Graphic Designer</span>
        </div>

        {/* Center: Clean Text Links */}
        <div className="flex items-center gap-4 sm:gap-6 font-bold text-[#111111]">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF1E27] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF1E27] transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF1E27] transition-colors"
          >
            Instagram
          </a>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF1E27] transition-colors"
          >
            Resume
          </a>
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          className="px-3 py-1 bg-white border-2 border-[#111111] text-[#111111] font-bold shadow-[2px_2px_0px_#111111] hover:bg-[#111111] hover:text-white transition-all"
        >
          TOP ↑
        </button>

      </div>
    </footer>
  );
}
