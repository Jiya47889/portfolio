import React from 'react';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <footer className="bg-[#0F172A] text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <a
            href="#hero"
            className="font-display text-2xl font-semibold tracking-tight text-white"
          >
            {personal.name}
          </a>
          <p className="mt-1 text-xs text-slate-400">
            {personal.headline}
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-6"
          aria-label="Footer Navigation"
        >
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 hover:text-[#C4B5FD] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/10 text-slate-200 hover:bg-[#7C3AED] hover:text-white transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/10 text-slate-200 hover:bg-[#7C3AED] hover:text-white transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="p-2.5 rounded-full bg-white/10 text-slate-200 hover:bg-[#7C3AED] hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-slate-800/80 text-center text-xs text-slate-400">
        © 2026 Jiya James. All Rights Reserved.
      </div>
    </footer>
  );
};
