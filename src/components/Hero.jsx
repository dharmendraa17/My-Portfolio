import React from 'react';
import { Github, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { name, role, location, bio, status, social, resume } = portfolioData.personal;

  return (
    <section id="top" className="pt-14 pb-12 border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-5 space-y-5">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          {status}
        </span>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Hi, I&apos;m {name} 👋
          </h1>
          <p className="text-lg sm:text-xl font-medium text-blue-600">
            {role}
          </p>
        </div>

        <p className="text-slate-600 text-base leading-relaxed">
          {bio}
        </p>

        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="w-4 h-4 text-slate-400" />
          <span>{location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            View Projects
          </a>

          {resume.isAvailable && (
            <a
              href={resume.filePath}
              download
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 text-sm font-medium hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          )}

          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm hover:border-slate-300 hover:text-slate-900 transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>

          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm hover:border-slate-300 hover:text-slate-900 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>

          <a
            href={social.email}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm hover:border-slate-300 hover:text-slate-900 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
