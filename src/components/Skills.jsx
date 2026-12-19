import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-12 border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-5 space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Skills</h2>

        <div className="space-y-5">
          {skills.map((group) => (
            <div key={group.category} className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-700">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-md text-xs font-medium border ${
                      group.category === 'Currently Learning'
                        ? 'bg-blue-50/60 border-blue-200 text-blue-700'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
