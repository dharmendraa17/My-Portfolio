import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="py-12 border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-5 space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-600">{edu.institution}</p>
                </div>
                <div className="text-xs sm:text-right text-slate-500 shrink-0">
                  <p className="font-medium text-slate-700">{edu.year}</p>
                  {edu.score && <p>Score: {edu.score}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Certifications</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-1"
              >
                <h3 className="font-medium text-slate-900 text-sm">{cert.title}</h3>
                <p className="text-xs text-slate-500">{cert.issuer}</p>
                {cert.id && (
                  <p className="text-[11px] text-slate-400 break-all">ID: {cert.id}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
