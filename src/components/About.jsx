import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { paragraphs } = portfolioData.about;

  return (
    <section id="about" className="py-12 border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-5 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">About Me</h2>
        <div className="space-y-3 text-slate-600 text-[15px] leading-relaxed">
          {paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
