
import React from 'react';
import { EmailLink } from './EmailLink';

export const Footer: React.FC = () => (
  <footer className="pt-24 md:pt-32 pb-10 px-6 bg-[#0A0A0A] text-white">
    <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
      {/* Group 1: Brand */}
      <div className="flex flex-col items-center">
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black uppercase tracking-tighter leading-none">
          youn_sic
        </h2>
        <p className="mt-4 md:mt-5 text-[11px] sm:text-xs md:text-sm font-mono uppercase tracking-[0.16em] text-white/55">
          3D ANIMATOR / 3D LAYOUT ARTIST
        </p>
      </div>

      {/* Divider */}
      <div className="w-10 h-px bg-white/20 my-12 md:my-14" aria-hidden="true" />

      {/* Group 2: Contact & SNS */}
      <div className="flex flex-col items-center gap-5">
        <EmailLink variant="dark" className="text-base md:text-lg pb-1.5" />
        <div className="flex items-center gap-5 text-[11px] font-mono uppercase tracking-[0.14em] text-white/50">
          <a
            href="https://www.instagram.com/youn_sic/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <span className="text-white/20 select-none" aria-hidden="true">·</span>
          <a
            href="https://www.youtube.com/@yeon.illust"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            YouTube
          </a>
        </div>
      </div>
    </div>

    {/* Group 3: Bottom Bar */}
    <div className="max-w-7xl mx-auto pt-8 mt-20 md:mt-24 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] font-mono text-white/30 tracking-[0.12em] uppercase">
      <span>©2024 BY YOUN_SIC. ALL RIGHTS RESERVED.</span>
      <span>KOR / ENG / JP</span>
    </div>
  </footer>
);
