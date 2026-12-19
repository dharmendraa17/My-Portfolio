import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const { name } = portfolioData.personal;

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
        <a href="#top" className="font-semibold text-slate-900 text-base">
          {name}
        </a>

        <nav className="flex items-center gap-5 text-sm text-slate-600">
          <a href="#about" className="hover:text-blue-600 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-blue-600 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-blue-600 transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-blue-600 transition-colors hidden sm:inline">
            Education
          </a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
