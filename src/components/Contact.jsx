import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { name, email, social } = portfolioData.personal;
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = `Hello ${name} - Portfolio Contact`;
    const body = `${senderName ? `From: ${senderName}

` : ''}${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-12">
      <div className="max-w-3xl mx-auto px-5 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Contact</h2>
          <p className="text-sm text-slate-600">
            Feel free to reach out for entry-level developer roles, internships, or project collaborations.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href={social.email}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-colors"
          >
            <Mail className="w-4 h-4 text-blue-600" />
            {email}
          </a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
        >
          <div>
            <label htmlFor="senderName" className="block text-xs font-medium text-slate-700 mb-1">
              Your Name
            </label>
            <input
              id="senderName"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-medium text-slate-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a short message..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Send className="w-4 h-4" />
            Send Email
          </button>
        </form>

        <footer className="pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {name} · Built with React &amp; Tailwind CSS
        </footer>
      </div>
    </section>
  );
}
